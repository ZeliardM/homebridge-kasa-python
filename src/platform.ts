import type {
  API,
  Characteristic,
  DynamicPlatformPlugin,
  Logging,
  PlatformAccessory,
  PlatformConfig,
  Service,
  WithUUID,
} from 'homebridge';

import path from 'node:path';
import { ChildProcessWithoutNullStreams } from 'node:child_process';
import { randomBytes } from 'node:crypto';
import { fileURLToPath } from 'node:url';

import HomeKitDevice from './devices/baseDevice.js';
import create from './devices/create.js';
import DeviceManager, { API_TOKEN_HEADER, deviceEventEmitter } from './devices/deviceManager.js';
import PythonChecker from './python/pythonChecker.js';
import { parseConfig } from './config.js';
import { PLATFORM_NAME, PLUGIN_NAME } from './settings.js';
import { TaskQueue } from './taskQueue.js';
import {
  deferAndCombine,
  getAvailablePort,
  isObjectLike,
  loadPackageConfig,
  lookup,
  lookupCharacteristicNameByUUID,
  runCommand,
  satisfiesVersion,
  settlesWithin,
  waitForServer,
} from './utils.js';
import { createEnergyCharacteristics } from './devices/energyCharacteristics.js';
import type { KasaPythonConfig } from './config.js';
import type { KasaDevice } from './devices/deviceTypes.js';
import type { PackageConfig } from './utils.js';
import type { EnergyCharacteristics } from './devices/energyCharacteristics.js';

export type KasaPythonAccessoryContext = {
  deviceId?: string;
  lastSeen?: Date;
  // Set by discovery only: completed discovery runs have not found the device
  offline?: boolean;
  // How long (ms) completed discovery runs have kept missing it, counting only time Homebridge was running
  missingFor?: number;
};

let packageConfig: PackageConfig;
const __dirname = path.dirname(fileURLToPath(import.meta.url));

// A Python service that exits is started again after 5 s, and after twice as long each time it exits again soon after,
// up to 5 minutes. One that ran for 10 minutes starts over at 5 s.
const KASA_API_RESTART_MIN_MS = 5000;
const KASA_API_RESTART_MAX_MS = 300000;
const KASA_API_STABLE_MS = 600000;
// Lines of the service's stderr logged when it exits
const KASA_API_STDERR_LINES = 20;
// Uvicorn waits for open connections, such as a discovery stream, before it exits on SIGTERM
const KASA_API_KILL_AFTER_MS = 3000;
// Homebridge exits 5 s after the signal without waiting for the shutdown listener; the Kasa API is killed after 3 s
const SHUTDOWN_WAIT_MS = 4000;
// Waits before discovery runs again while no discovery has completed since startup, or while devices known from the
// accessory cache have not been found, instead of the discovery interval. The last wait repeats while no discovery
// has completed; devices that are not found are looked for only this many times. Each wait is at most the discovery
// interval.
const DISCOVERY_RETRY_DELAYS_MS = [60 * 1000, 5 * 60 * 1000, 15 * 60 * 1000, 60 * 60 * 1000];
// Retries of the Python environment check (creating the venv and installing requirements), which fails while
// PyPI or DNS cannot be reached: from 2 s, doubling up to this
const PYTHON_CHECK_RETRY_MAX_MS = 5 * 60 * 1000;

function formatDays(ms: number): string {
  const days = ms / (24 * 60 * 60 * 1000);
  return `${days.toFixed(days < 10 ? 1 : 0)} days`;
}

export default class KasaPythonPlatform implements DynamicPlatformPlugin {
  // Passed to the Python service in its environment, never on its command line, and sent with every request to it.
  public readonly apiToken: string = randomBytes(32).toString('hex');
  public readonly Characteristic: typeof Characteristic;
  public readonly configuredAccessories: Map<string, PlatformAccessory<KasaPythonAccessoryContext>> = new Map();
  public readonly offlineAccessories: Map<string, PlatformAccessory<KasaPythonAccessoryContext>> = new Map();
  public readonly Service: typeof Service;
  public readonly storagePath: string;
  public config: KasaPythonConfig;
  public deviceManager: DeviceManager | undefined;
  public energyCharacteristics: EnergyCharacteristics | undefined;
  public isShuttingDown: boolean = false;
  public periodicDeviceDiscovering: boolean = false;
  public port: number = 0;
  public taskQueue: TaskQueue;
  public venvPythonExecutable: string = '';
  private readonly homekitDevicesById: Map<string, HomeKitDevice> = new Map();
  private deviceDiscoveredHandler?: (device: KasaDevice) => Promise<void>;
  private discoveryInterval?: NodeJS.Timeout;
  private hideHomeKitMatter: boolean = true;
  private configInvalid = false;
  private deferredDiscoveryTask?: () => Promise<void>;
  private kasaApiAvailable = false;
  private kasaApiRestartDelayMs = KASA_API_RESTART_MIN_MS;
  private kasaApiRestartTimer?: NodeJS.Timeout;
  private kasaApiStartedAt = 0;
  private kasaApiStderrTail: string[] = [];
  private kasaProcess: ChildProcessWithoutNullStreams | null = null;
  private lastReconciledAt?: number;
  // A discovery has completed since startup (it reported every device it found)
  private discoveryCompleted = false;
  private discoveryRetryAttempt = 0;
  // Retries made only to look for cached devices that a completed discovery did not find
  private missingDeviceRetries = 0;
  private discoveryRetryTimer?: NodeJS.Timeout;
  private discoveryRetryTask?: () => Promise<void>;
  // The wait between Python environment checks; shutdown wakes it
  private startupRetry?: { timer: NodeJS.Timeout; wake: () => void };
  private platformInitialization: Promise<void>;

  // Whether the Python service is running and answered /health; HomeKit reads get No Response while it is not
  public get isKasaApiAvailable(): boolean {
    return this.kasaApiAvailable;
  }

  constructor(public readonly log: Logging, config: PlatformConfig, public readonly api: API) {
    this.Service = this.api.hap.Service;
    this.Characteristic = this.api.hap.Characteristic;
    this.storagePath = this.api.user.storagePath();
    // Homebridge does not catch errors thrown here, so a bad config would stop the whole bridge.
    // Log it and stay idle instead; cached accessories stay registered.
    try {
      this.config = parseConfig(config, message => this.log.warn(message));
    } catch (error) {
      this.log.error(
        `Invalid configuration, so ${PLATFORM_NAME} will not start. Fix the plugin settings and restart Homebridge. ` +
        (error instanceof Error ? error.message : String(error)),
      );
      this.config = parseConfig({});
      this.configInvalid = true;
    }
    if (!this.configInvalid && this.config.enableCredentials) {
      const missing = [['username', this.config.username], ['password', this.config.password]]
        .filter(([, value]) => !String(value ?? '').trim())
        .map(([name]) => name);
      if (missing.length > 0) {
        this.log.warn(`Enable Credentials is on, but the ${missing.join(' and ')} ${missing.length > 1 ? 'are' : 'is'} empty, ` +
          'so no TP-Link account is sent to your devices. Devices that need it will fail to authenticate.');
      }
    }
    if (!this.configInvalid && !this.config.enableCredentials && (this.config.username || this.config.password)) {
      this.log.warn('A username or password is set, but Enable Credentials is off, so they are not used. ' +
        'Turn on Enable Credentials if your devices need your TP-Link account.');
    }
    if (!this.configInvalid && this.config.discoveryOptions.disableBroadcast && this.config.discoveryOptions.manualDevices.length === 0) {
      this.log.warn('Broadcast discovery is disabled and no Manual Devices are configured, so no devices will be discovered.');
    }
    this.energyCharacteristics = this.config.energyOptions.enableEnergyMonitoring
      ? createEnergyCharacteristics(this.api.hap)
      : undefined;
    this.taskQueue = new TaskQueue(this.log, () => this.isShuttingDown);

    this.setupDeviceEventEmitter('firstDiscovery');

    this.platformInitialization = this.initializePlatform();
    // Handled in the didFinishLaunching listener; without this, a failure before that listener runs is an
    // unhandled rejection, which stops Homebridge
    this.platformInitialization.catch(() => undefined);

    this.api.on('didFinishLaunching', async () => {
      this.log.debug('KasaPython Platform finished launching');
      try {
        await this.platformInitialization;
      } catch (error) {
        this.log.error(
          `Platform initialization failed, so ${PLATFORM_NAME} will not start: ` +
          (error instanceof Error ? error.message : String(error)),
        );
        return;
      }
      if (this.configInvalid) {
        return;
      }
      // Before startup, which can take minutes: if the initial discovery finds one of these devices again, it
      // registers a new accessory with the same UUID, which Homebridge refuses while the old one is still there
      if (this.offlineAccessories.size > 0) {
        for (const accessory of this.offlineAccessories.values()) {
          this.log.warn(
            `Removing [${accessory.displayName}] from HomeKit: discovery has not found it for ` +
            `${formatDays(accessory.context.missingFor ?? 0)} while Homebridge was running.`,
          );
        }
        this.api.unregisterPlatformAccessories(PLUGIN_NAME, PLATFORM_NAME, Array.from(this.offlineAccessories.values()));
        this.offlineAccessories.clear();
      }
      await this.didFinishLaunching();
    });

    this.api.on('shutdown', async () => {
      this.log.debug('KasaPython shutting down');
      this.isShuttingDown = true;
      this.startupRetry?.wake();
      if (this.discoveryRetryTimer) {
        clearTimeout(this.discoveryRetryTimer);
        this.discoveryRetryTimer = undefined;
      }
      if (this.discoveryInterval) {
        clearInterval(this.discoveryInterval);
        this.log.debug('Cleared periodic device discovery interval');
      }
      // First: Homebridge exits 5 s after the signal without waiting for this listener, and a service left running
      // then keeps running on its own. Polls, writes and discovery still talking to it fail at once.
      const kasaApiStopped = this.stopKasaApi();
      this.log.debug('Stopping all polling tasks');
      for (const device of this.homekitDevicesById.values()) {
        void device.stopPolling();
      }
      this.log.debug('Waiting for tasks to complete and the Kasa API to stop');
      if (await settlesWithin(Promise.all([this.taskQueue.waitForEmptyQueue(), kasaApiStopped]), SHUTDOWN_WAIT_MS)) {
        this.log.debug('KasaPython shutdown complete');
      } else {
        this.log.debug(`Tasks or the Kasa API were still running ${SHUTDOWN_WAIT_MS / 1000} s after shutdown started`);
      }
    });
  }

  private setupDeviceEventEmitter(mode: string, discoveredDeviceIds?: Set<string>): void {
    if (this.deviceDiscoveredHandler) {
      deviceEventEmitter.off('deviceDiscovered', this.deviceDiscoveredHandler);
    }
    this.log.debug(`Setting up device event emitter: ${mode}`);
    if (mode === 'periodicDiscovery' && discoveredDeviceIds) {
      this.deviceDiscoveredHandler = async (device: KasaDevice) => {
        this.log.debug(`Device discovered during periodic discovery: ${device.sys_info.device_id}`);
        discoveredDeviceIds.add(device.sys_info.device_id);
        this.log.debug(`Added device ID to discoveredDeviceIds: ${device.sys_info.device_id}`);
        await this.processDevice(device);
      };
    } else {
      this.deviceDiscoveredHandler = async (device: KasaDevice) => {
        this.log.debug(`Device discovered during initial discovery: ${device.sys_info.device_id}`);
        await this.processDevice(device);
      };
    }
    deviceEventEmitter.on('deviceDiscovered', this.deviceDiscoveredHandler);
  }

  async initializePlatform(): Promise<void> {
    packageConfig = await loadPackageConfig(this.log);
    this.logInitializationDetails();
    await this.verifyEnvironment();
  }

  private logInitializationDetails(): void {
    this.log.info(
      `${packageConfig.name} v${packageConfig.version}, node ${process.version}, ` +
      `homebridge v${this.api.serverVersion}, api v${this.api.version} Initializing...`,
    );
  }

  private async verifyEnvironment(): Promise<void> {
    this.log.debug('Verifying environment');

    try {
      this.log.debug('Checking Node.js version');
      if (!satisfiesVersion(process.version, packageConfig.engines.node)) {
        this.log.error(`Node.js ${process.version} is not a supported version; this plugin supports ${packageConfig.engines.node}`);
      } else {
        this.log.debug(`Node.js version ${process.version} satisfies the requirement ${packageConfig.engines.node}`);
      }

      this.log.debug('Checking Homebridge version');
      if (!satisfiesVersion(this.api.serverVersion, packageConfig.engines.homebridge)) {
        throw new Error(
          `homebridge-kasa-python requires Homebridge ${packageConfig.engines.homebridge}. ` +
          `Currently running: ${this.api.serverVersion}`,
        );
      } else {
        this.log.debug(
          `Homebridge version ${this.api.serverVersion} satisfies the requirement ${packageConfig.engines.homebridge}`,
        );
      }
    } catch (error) {
      this.log.error('Error verifying environment:', error);
      throw error;
    }
  }

  private async didFinishLaunching(): Promise<void> {
    this.log.debug('Finished launching');

    try {
      this.log.debug('Checking Python environment');
      // Creating the venv can take minutes; Homebridge may be stopping by then
      if (!await this.checkPythonWithRetry() || this.isShuttingDown) {
        return;
      }

      this.log.debug('Initializing DeviceManager');
      this.deviceManager = new DeviceManager(this);
      this.log.debug('DeviceManager initialized');

      try {
        await this.startKasaApi();
      } catch (error) {
        // Periodic discovery is still set up; it waits for the service, which is started again
        if (!this.isShuttingDown) {
          this.log.error(`The Kasa API did not start: ${error instanceof Error ? error.message : String(error)}`);
        }
        void this.stopKasaApi();
        this.scheduleKasaApiRestart();
      }
      if (this.isShuttingDown) {
        // The shutdown listener ran while the service was starting
        void this.stopKasaApi();
        return;
      }

      if (this.kasaApiAvailable) {
        await this.discoverDevices();
      }
      if (this.isShuttingDown) {
        return;
      }

      const discoveredDeviceIds = new Set<string>();
      this.setupPeriodicDiscovery(discoveredDeviceIds);
      this.scheduleDiscoveryRetry();
    } catch (error) {
      this.log.error('An error occurred during startup:', error);
    }
  }

  private setupPeriodicDiscovery(discoveredDeviceIds: Set<string>): void {
    this.log.debug('Setting up periodic device discovery');
    this.setupDeviceEventEmitter('periodicDiscovery', discoveredDeviceIds);

    const discoveryTask = async () => {
      await this.periodicDeviceDiscovery(discoveredDeviceIds);
    };
    this.discoveryRetryTask = async () => {
      await discoveryTask();
      this.scheduleDiscoveryRetry();
    };

    const deferredDiscoveryTask = deferAndCombine(discoveryTask, this.config.advancedOptions.waitTimeUpdate);
    this.deferredDiscoveryTask = deferredDiscoveryTask;

    this.discoveryInterval = setInterval(() => {
      try {
        this.taskQueue.addTask(deferredDiscoveryTask);
      } catch (err) {
        this.log.error('Error scheduling periodic device discovery:', err);
      }
    }, this.config.discoveryOptions.discoveryPollingInterval);

    this.log.debug('Periodic device discovery setup completed');
  }

  // A cached device that discovery has not found has no connection in the Kasa API, so HomeKit gets No Response for
  // it. Until a discovery has completed and found every cached device, run it again soon rather than after the
  // discovery interval. A device that is gone for good is never found, so missing devices are looked for only a few
  // times; the regular discovery keeps looking for them after that.
  private scheduleDiscoveryRetry(): void {
    if (this.isShuttingDown || this.discoveryRetryTimer || !this.discoveryRetryTask || !this.discoveryRetryNeeded()) {
      return;
    }
    const notFound = this.getDevicesNotFound();
    if (this.discoveryCompleted) {
      if (this.missingDeviceRetries >= DISCOVERY_RETRY_DELAYS_MS.length) {
        this.log.info(
          `Discovery has not found ${notFound.length} device(s) known from the accessory cache (${notFound.join(', ')}); ` +
          'the regular discovery keeps looking for them',
        );
        return;
      }
      this.missingDeviceRetries++;
    }
    const lastDelayMs = DISCOVERY_RETRY_DELAYS_MS[DISCOVERY_RETRY_DELAYS_MS.length - 1] ?? 0;
    const delayMs = Math.min(
      DISCOVERY_RETRY_DELAYS_MS[this.discoveryRetryAttempt] ?? lastDelayMs,
      this.config.discoveryOptions.discoveryPollingInterval,
    );
    this.discoveryRetryAttempt++;
    const delay = delayMs >= 60 * 1000 ? `${Math.round(delayMs / 60000)} min` : `${Math.round(delayMs / 1000)} s`;
    this.log.info(
      (this.discoveryCompleted
        ? `Discovery did not find ${notFound.length} device(s) known from the accessory cache (${notFound.join(', ')})`
        : 'Device discovery did not complete') +
      `; trying again in ${delay}`,
    );
    const retryTask = this.discoveryRetryTask;
    this.discoveryRetryTimer = setTimeout(() => {
      this.discoveryRetryTimer = undefined;
      // The regular discovery may have done it meanwhile
      if (this.discoveryRetryNeeded()) {
        this.taskQueue.addTask(retryTask);
      }
    }, delayMs);
  }

  private discoveryRetryNeeded(): boolean {
    return !this.discoveryCompleted || this.getDevicesNotFound().length > 0;
  }

  // Cached devices without a HomeKit device: discovery has not found them since Homebridge started
  private getDevicesNotFound(): string[] {
    const notFound: string[] = [];
    for (const accessory of this.configuredAccessories.values()) {
      const deviceId = accessory.context.deviceId;
      if (deviceId && !this.homekitDevicesById.has(deviceId)) {
        notFound.push(accessory.displayName);
      }
    }
    return notFound;
  }

  private async discoverDevices() {
    try {
      if (this.deviceManager) {
        await this.deviceManager.discoverDevices();
        this.discoveryCompleted = true;
        this.log.debug('Device discovery completed');
      }
    } catch (error) {
      const message = error instanceof Error ? error.message : String(error);
      if (this.isShuttingDown) {
        this.log.debug(`Device discovery stopped by shutdown: ${message}`);
      } else {
        this.log.error(`Device discovery did not complete: ${message}`);
      }
    }
  }

  private async periodicDeviceDiscovery(discoveredDeviceIds: Set<string>): Promise<void> {
    this.log.debug('Starting periodic device discovery');
    if (this.periodicDeviceDiscovering) {
      this.log.debug('Periodic device discovery already in progress');
      return;
    }
    if (this.isShuttingDown) {
      this.log.debug('Platform is shutting down, skipping periodic device discovery');
      return;
    }
    if (!this.kasaApiAvailable) {
      // Nothing is found while it is down, and that must not count against any device
      this.log.debug('The Kasa API is not running, skipping periodic device discovery');
      return;
    }
    this.periodicDeviceDiscovering = true;
    let discoveryCompleted = false;
    discoveredDeviceIds.clear();
    this.log.debug('Cleared discoveredDeviceIds set before discovery.');
    try {
      if (this.deviceManager) {
        // Only a run that reported every device it found tells which devices are gone
        await this.deviceManager.discoverDevices();
        discoveryCompleted = true;
        this.discoveryCompleted = true;
      }
    } catch (error) {
      const message = error instanceof Error ? error.message : String(error);
      if (this.isShuttingDown) {
        this.log.debug(`Periodic device discovery stopped by shutdown: ${message}`);
      } else {
        this.log.warn(`Periodic device discovery did not complete, so offline accessories were not reconciled: ${message}`);
      }
    } finally {
      if (this.isShuttingDown) {
        // Shutdown stops the service, and the devices it had not reported yet would all look gone
        this.log.debug('Skipping offline accessory reconciliation because Homebridge is shutting down');
      } else if (discoveryCompleted) {
        this.handleOfflineDevices(discoveredDeviceIds);
      }
      this.periodicDeviceDiscovering = false;
      this.log.debug('Finished periodic device discovery');
    }
  }

  private async processDevice(device: KasaDevice): Promise<void> {
    this.log.debug(`Processing device: ${device.sys_info.device_id}`);
    try {
      const now = new Date();
      device.last_seen = now;
      device.offline = false;
      const accessory = this.findPlatformAccessory(device.sys_info.device_id);
      if (accessory) {
        await this.updateExistingDevice(accessory, device, now);
      } else {
        await this.addNewDevice(device);
      }
    } catch (error) {
      this.log.error(`Error processing device [${device.sys_info.device_id}]:`, error);
    }
  }

  // After a completed discovery run. An accessory it did not find, whose device has not answered a poll within the
  // last discovery interval either, is flagged offline in the accessory cache, and it is removed once completed runs
  // have missed it for the offline interval. Only time Homebridge was running counts, so downtime removes nothing.
  private handleOfflineDevices(discoveredDeviceIds: Set<string>): void {
    const now = new Date();
    const reconciledAt = performance.now();
    const discoveryInterval = this.config.discoveryOptions.discoveryPollingInterval;
    // Since the previous completed run, at most two discovery intervals: a failed run in between still counts, an
    // outage of the service does not
    const elapsed = this.lastReconciledAt === undefined ? 0 : Math.min(reconciledAt - this.lastReconciledAt, 2 * discoveryInterval);
    this.lastReconciledAt = reconciledAt;
    this.configuredAccessories.forEach((accessory, uuid) => {
      const deviceId = accessory.context.deviceId;
      if (!deviceId) {
        this.log.warn(`Accessory [${accessory.displayName}] is missing a deviceId.`);
        return;
      }
      if (discoveredDeviceIds.has(deviceId)) {
        this.log.debug(`Accessory [${accessory.displayName}] was discovered and is online.`);
        this.updateAccessoryStatus(accessory, now, false);
        return;
      }
      const answeredAt = this.homekitDevicesById.get(deviceId)?.lastAnsweredAt;
      if (answeredAt !== undefined && reconciledAt - answeredAt <= discoveryInterval) {
        // Discovery does not reach every device that answers at its address (a device on another subnet)
        this.log.debug(`Accessory [${accessory.displayName}] was not discovered but answers polls.`);
        this.updateAccessoryStatus(accessory, accessory.context.lastSeen ?? now, false);
        return;
      }
      this.handleOfflineAccessory(accessory, uuid, elapsed, now);
    });
  }

  private handleOfflineAccessory(
    accessory: PlatformAccessory<KasaPythonAccessoryContext>,
    uuid: string,
    elapsed: number,
    now: Date,
  ): void {
    const missingFor = accessory.context.offline ? (accessory.context.missingFor ?? 0) + elapsed : 0;
    accessory.context.missingFor = missingFor;
    const offlineInterval = this.config.discoveryOptions.offlineInterval;
    if (missingFor >= offlineInterval) {
      this.log.warn(
        `Removing [${accessory.displayName}] from HomeKit: discovery has not found it for ` +
        `${formatDays(missingFor)} while Homebridge was running.`,
      );
      this.removeTrackedDevice(accessory.context.deviceId, accessory.UUID);
      this.api.unregisterPlatformAccessories(PLUGIN_NAME, PLATFORM_NAME, [accessory]);
      this.configuredAccessories.delete(uuid);
    } else if (!accessory.context.offline) {
      this.log.debug(`Accessory [${accessory.displayName}] was not discovered; flagging it offline.`);
      this.updateAccessoryStatus(accessory, accessory.context.lastSeen || now, true);
    } else {
      this.log.debug(`Accessory [${accessory.displayName}] has not been discovered for ${formatDays(missingFor)}.`);
    }
  }

  private findPlatformAccessory(deviceId: string): PlatformAccessory<KasaPythonAccessoryContext> | undefined {
    for (const accessory of this.configuredAccessories.values()) {
      if (accessory.context.deviceId === deviceId) {
        return accessory;
      }
    }
    return undefined;
  }

  private async updateExistingDevice(
    accessory: PlatformAccessory<KasaPythonAccessoryContext>,
    device: KasaDevice,
    now: Date,
  ): Promise<void> {
    this.updateAccessoryStatus(accessory, now, false);
    const existingDevice = this.homekitDevicesById.get(device.sys_info.device_id);
    if (existingDevice) {
      this.log.debug(`Device [${device.sys_info.device_id}] is already set up, updating it from discovery.`);
      // Discovery only refreshes identity, so it applies even while a poll or write is in flight.
      // Otherwise a slow, failing read of an old address keeps every later report from landing.
      const comingOnline = existingDevice.kasaDevice.offline && !device.offline;
      const moved = existingDevice.kasaDevice.sys_info.host !== device.sys_info.host;
      existingDevice.updateFromDiscovery(device);
      existingDevice.markDeviceReachable(device.last_seen);
      if (comingOnline || moved) {
        this.log.debug(`Device [${device.sys_info.device_id}] is back online or at a new address. Updating and restarting polling.`);
        existingDevice.updateAfterPeriodicDiscovery();
        existingDevice.startPolling();
      } else {
        // Its own polling keeps the state current; discovery only refreshed its identity.
        this.log.debug(`Updated existing HomeKit device [${device.sys_info.device_id}] from discovery.`);
      }
    } else {
      // The accessory was restored from Homebridge's cache; discovery has found its device for the first time since
      // Homebridge started
      this.log.debug(`Device [${device.sys_info.device_id}] found for its cached accessory, setting it up.`);
      await this.foundDevice(device);
    }
  }

  private async addNewDevice(device: KasaDevice): Promise<void> {
    this.log.debug(`New device [${device.sys_info.device_id}] found, adding to HomeKit.`);
    await this.foundDevice(device);
  }

  private updateAccessoryStatus(
    accessory: PlatformAccessory<KasaPythonAccessoryContext>,
    lastSeen: Date,
    offline: boolean,
  ): void {
    const offlineStatusChanged = accessory.context.offline !== offline;

    accessory.context.lastSeen = lastSeen;
    accessory.context.offline = offline;
    if (!offline) {
      delete accessory.context.missingFor;
    }

    if (offlineStatusChanged) {
      this.api.updatePlatformAccessories([accessory]);
    }
  }

  private async checkPython(): Promise<void> {
    this.log.debug('Running PythonChecker');
    await new PythonChecker(this, packageConfig.engines.python).allInOne();
  }

  // True once the Python environment is ready; false when Homebridge is shutting down. A failed check (often PyPI
  // or DNS not reachable while the requirements install) is retried, so the plugin starts without a restart.
  private async checkPythonWithRetry(): Promise<boolean> {
    let attempt = 0;
    while (!this.isShuttingDown) {
      try {
        await this.checkPython();
        if (attempt > 0) {
          this.log.info('The Python environment is ready after retries');
        }
        return true;
      } catch (error) {
        if (this.isShuttingDown) {
          return false;
        }
        attempt++;
        const delayMs = Math.min(PYTHON_CHECK_RETRY_MAX_MS, Math.pow(2, Math.min(attempt, 8)) * 1000);
        this.log.error(
          `Python environment check attempt ${attempt} failed; retrying in ${Math.floor(delayMs / 1000)} s: ` +
          (error instanceof Error ? error.message : String(error)),
        );
        await this.sleepUnlessShuttingDown(delayMs);
      }
    }
    return false;
  }

  private sleepUnlessShuttingDown(ms: number): Promise<void> {
    return new Promise(resolve => {
      const wake = () => {
        clearTimeout(timer);
        this.startupRetry = undefined;
        resolve();
      };
      const timer = setTimeout(wake, ms);
      this.startupRetry = { timer, wake };
    });
  }

  // Starts the service on a free port and waits until it answers /health; throws if it does not.
  private async startKasaApi(): Promise<void> {
    const scriptPath = path.join(__dirname, 'python', 'startKasaApi.py');
    this.hideHomeKitMatter = this.config.homekitOptions.hideHomeKitMatter;
    this.port = await getAvailablePort();
    this.log.debug(`Starting Kasa API with script: ${scriptPath} on port ${this.port}`);

    let kasaProcess: ChildProcessWithoutNullStreams;
    try {
      const [, , , kasaProcessInstance] = await runCommand(
        this.log,
        this.venvPythonExecutable,
        [scriptPath, this.port.toString(), this.hideHomeKitMatter.toString()],
        { env: { KASA_API_TOKEN: this.apiToken } },
        this.config.advancedOptions.advancedPythonLogging ? false : true,
        this.config.advancedOptions.advancedPythonLogging ? false : true,
        true,
      );
      kasaProcess = kasaProcessInstance!;
    } catch (error) {
      throw new Error(`Error starting kasaApi.py process: ${error instanceof Error ? error.message : 'Unknown error'}`, { cause: error });
    }

    this.kasaProcess = kasaProcess;
    this.kasaApiStartedAt = performance.now();
    this.kasaApiStderrTail = [];
    // runCommand returns as soon as the process is running, before it has written anything
    kasaProcess.stderr.on('data', (data: string) => this.recordKasaApiStderr(data));
    // An exit before /health answers fails this start, and the caller handles it; a later one is handled by
    // onKasaApiExit
    const healthCheck = new AbortController();
    const exited = new Promise<never>((_, reject) => {
      kasaProcess.once('close', (code, signal) => {
        healthCheck.abort();
        const output = this.kasaApiStderrTail.join('\n');
        reject(new Error(`kasaApi.py exited (${code ?? signal}) before it answered${output ? `. Its last output:\n${output}` : ''}`));
        this.onKasaApiExit(kasaProcess, code, signal);
      });
    });
    exited.catch(() => undefined);
    this.log.debug('Kasa API process started successfully');

    try {
      await Promise.race([
        waitForServer(`http://127.0.0.1:${this.port}/health`, this.log, {
          headers: { [API_TOKEN_HEADER]: this.apiToken },
          signal: healthCheck.signal,
        }),
        exited,
      ]);
    } finally {
      healthCheck.abort();
    }
    if (this.kasaProcess === kasaProcess) {
      this.kasaApiAvailable = true;
    }
  }

  private recordKasaApiStderr(data: string): void {
    const lines = data.split('\n').map(line => line.trimEnd()).filter(line => line.length > 0);
    this.kasaApiStderrTail.push(...lines);
    this.kasaApiStderrTail.splice(0, Math.max(0, this.kasaApiStderrTail.length - KASA_API_STDERR_LINES));
  }

  // Nothing else notices when the service dies: every poll and write fails, and discovery finds nothing.
  private onKasaApiExit(kasaProcess: ChildProcessWithoutNullStreams, code: number | null, signal: NodeJS.Signals | null): void {
    if (kasaProcess !== this.kasaProcess) {
      // Stopped on purpose (stopKasaApi clears kasaProcess first)
      return;
    }
    const wasAvailable = this.kasaApiAvailable;
    this.kasaProcess = null;
    this.kasaApiAvailable = false;
    if (this.isShuttingDown || !wasAvailable) {
      // Still starting: startKasaApi fails, and its caller logs it and starts it again
      return;
    }
    const output = this.kasaApiStderrTail.join('\n');
    this.log.error(
      `The Kasa API (kasaApi.py) exited unexpectedly (${code !== null ? `exit code ${code}` : `signal ${signal}`}). ` +
      (output ? `Its last output:\n${output}` : 'It wrote nothing to stderr.'),
    );
    if (performance.now() - this.kasaApiStartedAt >= KASA_API_STABLE_MS) {
      this.kasaApiRestartDelayMs = KASA_API_RESTART_MIN_MS;
    }
    this.scheduleKasaApiRestart();
  }

  private scheduleKasaApiRestart(): void {
    if (this.isShuttingDown || this.kasaApiRestartTimer) {
      return;
    }
    const delay = this.kasaApiRestartDelayMs;
    this.kasaApiRestartDelayMs = Math.min(delay * 2, KASA_API_RESTART_MAX_MS);
    this.log.warn(`Starting the Kasa API again in ${delay / 1000} s. Until then devices show No Response.`);
    this.kasaApiRestartTimer = setTimeout(() => {
      this.kasaApiRestartTimer = undefined;
      void this.restartKasaApi();
    }, delay);
  }

  private async restartKasaApi(): Promise<void> {
    if (this.isShuttingDown) {
      return;
    }
    try {
      await this.startKasaApi();
    } catch (error) {
      if (this.isShuttingDown) {
        return;
      }
      this.log.error(`The Kasa API did not start: ${error instanceof Error ? error.message : String(error)}`);
      void this.stopKasaApi();
      this.scheduleKasaApiRestart();
      return;
    }
    if (this.isShuttingDown) {
      void this.stopKasaApi();
      return;
    }
    this.log.info('The Kasa API is running again. Discovering devices to connect to them again.');
    // The new service has no device connections until discovery makes them; polls fail until then
    if (this.deferredDiscoveryTask) {
      this.taskQueue.addTask(this.deferredDiscoveryTask);
    }
  }

  // Resolves once the process has exited
  private stopKasaApi(): Promise<void> {
    this.log.debug('Stopping Kasa API');
    if (this.kasaApiRestartTimer) {
      clearTimeout(this.kasaApiRestartTimer);
      this.kasaApiRestartTimer = undefined;
    }
    const kasaProcess = this.kasaProcess;
    this.kasaProcess = null;
    this.kasaApiAvailable = false;

    if (!kasaProcess || kasaProcess.exitCode !== null || kasaProcess.signalCode !== null) {
      this.log.debug('No Kasa API process found to stop');
      return Promise.resolve();
    }
    this.log.debug(`Sending SIGTERM to the Kasa API process (pid ${kasaProcess.pid})`);
    kasaProcess.kill();
    // Not unref'd: during shutdown this keeps Homebridge up until the service is gone (it exits after 5 s anyway)
    const killTimer = setTimeout(() => {
      if (kasaProcess.exitCode === null && kasaProcess.signalCode === null) {
        this.log.debug(`Kasa API process still running ${KASA_API_KILL_AFTER_MS / 1000} s after SIGTERM, sending SIGKILL`);
        kasaProcess.kill('SIGKILL');
      }
    }, KASA_API_KILL_AFTER_MS);
    return new Promise<void>(resolve => {
      kasaProcess.once('exit', (code, signal) => {
        clearTimeout(killTimer);
        this.log.debug(`Kasa API process stopped (${code !== null ? `exit code ${code}` : `signal ${signal}`})`);
        resolve();
      });
    });
  }

  public lsc(
    serviceOrCharacteristic: Service | Characteristic | { UUID: string },
    characteristic?: Characteristic | { UUID: string },
  ): string {
    const serviceName = serviceOrCharacteristic instanceof this.api.hap.Service
      ? this.getServiceName(serviceOrCharacteristic)
      : undefined;

    const characteristicName = characteristic instanceof this.api.hap.Characteristic
      ? this.getCharacteristicName(characteristic)
      : serviceOrCharacteristic instanceof this.api.hap.Characteristic || 'UUID' in serviceOrCharacteristic
        ? this.getCharacteristicName(serviceOrCharacteristic)
        : undefined;

    const result = `[${serviceName ? serviceName : ''}` +
                   `${serviceName && characteristicName ? '.' : ''}` +
                   `${characteristicName ? characteristicName : ''}]`;
    return result;
  }

  getServiceName(service: { UUID: string }): string | undefined {
    const serviceName = lookup(this.api.hap.Service, (objectProp, value) =>
      isObjectLike(objectProp) && 'UUID' in objectProp && objectProp.UUID === value, service.UUID);
    return serviceName;
  }

  getCharacteristicName(characteristic: WithUUID<{ name?: string | null; displayName?: string | null }>): string | undefined {
    const name = characteristic.name;
    const displayName = characteristic.displayName;
    const lookupName = lookupCharacteristicNameByUUID(this.api.hap.Characteristic, characteristic.UUID);
    return name ?? displayName ?? lookupName;
  }

  registerPlatformAccessory(accessory: PlatformAccessory<KasaPythonAccessoryContext>): void {
    this.log.debug('Registering platform accessory:', accessory.displayName);

    if (!this.configuredAccessories.has(accessory.UUID)) {
      this.log.debug(`Platform Accessory ${accessory.displayName} is not in configuredAccessories, adding it.`);
      this.configuredAccessories.set(accessory.UUID, accessory);
      this.api.registerPlatformAccessories(PLUGIN_NAME, PLATFORM_NAME, [accessory]);
      this.log.debug(`Platform Accessory ${accessory.displayName} registered with Homebridge.`);
    } else {
      this.log.debug(`Platform Accessory ${accessory.displayName} is already in configuredAccessories, skipping registration.`);
    }
  }

  configureAccessory(accessory: PlatformAccessory<KasaPythonAccessoryContext>): void {
    this.log.debug(`Configuring Platform Accessory: [${accessory.displayName}] UUID: ${accessory.UUID}`);

    if (!accessory.context.lastSeen && !accessory.context.offline) {
      this.log.debug(`Setting initial lastSeen and offline status for Platform Accessory: [${accessory.displayName}]`);
      accessory.context.lastSeen = new Date();
      accessory.context.offline = false;
    }

    // Also for an accessory moved to offlineAccessories below: it stays in HomeKit until it is unregistered, and
    // for good when the config is invalid or initialization fails
    this.refuseWritesUntilFound(accessory);

    // Only completed discovery runs that missed the device count, and only while Homebridge was running: a long
    // downtime removes nothing. This catches an offline interval lowered since then. With an invalid config the
    // offline interval is not known, so nothing is removed.
    const missingFor = accessory.context.missingFor ?? 0;
    if (!this.configInvalid && accessory.context.offline === true && missingFor >= this.config.discoveryOptions.offlineInterval) {
      this.log.debug(`Platform Accessory [${accessory.displayName}] has been missing too long, moving to offlineAccessories`);
      this.configuredAccessories.delete(accessory.UUID);
      this.offlineAccessories.set(accessory.UUID, accessory);
      return;
    }

    if (!this.configuredAccessories.has(accessory.UUID)) {
      this.log.debug(
        `Platform Accessory [${accessory.displayName}] with UUID [${accessory.UUID}] ` +
        'is not in configuredAccessories, adding it.',
      );
      this.configuredAccessories.set(accessory.UUID, accessory);
    } else {
      this.log.debug(
        `Platform Accessory [${accessory.displayName}] with UUID ` +
        `[${accessory.UUID}] is already in configuredAccessories.`,
      );
    }
  }

  // A cached accessory has no handlers until discovery finds its device and the device class sets
  // its own. Until then HomeKit would accept a write and drop it, so it answers No Response instead.
  private refuseWritesUntilFound(accessory: PlatformAccessory<KasaPythonAccessoryContext>): void {
    const { Characteristic: C, HapStatusError, HAPStatus } = this.api.hap;
    const writable = [C.On, C.Brightness, C.ColorTemperature, C.Hue, C.Saturation, C.Active, C.RotationSpeed];
    for (const service of accessory.services) {
      for (const type of writable) {
        if (service.testCharacteristic(type)) {
          service.getCharacteristic(type).onSet(() => {
            this.log.warn(`[${accessory.displayName}] has not been found since Homebridge started, so the write was not sent.`);
            throw new HapStatusError(HAPStatus.SERVICE_COMMUNICATION_FAILURE);
          });
        }
      }
    }
  }

  private async foundDevice(device: KasaDevice): Promise<void> {
    const { sys_info: { alias: deviceAlias, device_id: deviceId, device_type: deviceType, host: deviceHost } } = device;

    if (!deviceId) {
      this.log.error('Missing deviceId:', deviceHost);
      return;
    }

    const existingDevice = this.homekitDevicesById.get(deviceId);
    if (existingDevice) {
      if (!this.configuredAccessories.has(existingDevice.homebridgeAccessory.UUID)) {
        this.log.warn(
          `HomeKit device [${deviceAlias}] ${deviceType} [${deviceId}] is missing its accessory. Recreating it.`,
        );
        this.removeTrackedDevice(deviceId, existingDevice.homebridgeAccessory.UUID);
      } else {
        this.log.debug(`HomeKit device already added: [${deviceAlias}] ${deviceType} [${deviceId}]`);
        return;
      }
    }

    const addingMessage = `Adding HomeKit device: [${deviceAlias}] ${deviceType} [${deviceId}] at host [${deviceHost}]`;
    if (this.config.advancedOptions.reduceDeviceLogging) {
      this.log.debug(addingMessage);
    } else {
      this.log.info(addingMessage);
    }
    const homekitDevice = await this.createHomeKitDevice(device) as HomeKitDevice | undefined;
    if (homekitDevice) {
      this.homekitDevicesById.set(deviceId, homekitDevice);
      this.log.debug(`HomeKit device [${deviceAlias}] ${deviceType} [${deviceId}] successfully added`);
    } else {
      this.log.error(`Failed to add HomeKit device for: [${deviceAlias}] ${deviceType} [${deviceId}]`);
    }
  }

  private async createHomeKitDevice(kasaDevice: KasaDevice): Promise<HomeKitDevice | undefined> {
    this.log.debug('Creating HomeKit device for:', kasaDevice.sys_info);
    return await create(this, kasaDevice);
  }

  private removeTrackedDevice(deviceId: string | undefined, accessoryUuid: string): void {
    if (!deviceId) {
      return;
    }

    const trackedDevice = this.homekitDevicesById.get(deviceId);
    if (!trackedDevice) {
      return;
    }

    if (trackedDevice.homebridgeAccessory.UUID !== accessoryUuid) {
      this.log.debug(
        `Skipping tracked device cleanup for [${deviceId}] because UUIDs do not match ` +
        `(${trackedDevice.homebridgeAccessory.UUID} !== ${accessoryUuid}).`,
      );
      return;
    }

    this.homekitDevicesById.delete(deviceId);
    trackedDevice.removeFromPlatform();
    this.log.debug(`Removed tracked HomeKit device for [${deviceId}].`);
  }
}
