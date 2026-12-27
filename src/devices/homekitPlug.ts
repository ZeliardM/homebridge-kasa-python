import { Categories } from 'homebridge';

import HomeKitDevice from './baseDevice.js';
import {
  buildBrightnessDescriptor,
  buildEnergyDescriptors,
  buildOnDescriptor,
  buildOutletInUseDescriptor,
} from './descriptorHelpers.js';
import type KasaPythonPlatform from '../platform.js';
import type { CharacteristicDescriptor, Plug } from './deviceTypes.js';

export default class HomeKitDevicePlug extends HomeKitDevice {
  private hasBrightness: boolean;

  constructor(
    platform: KasaPythonPlatform,
    public kasaDevice: Plug,
  ) {
    super(platform, kasaDevice, Categories.OUTLET, 'OUTLET');
    this.hasBrightness = !!kasaDevice.feature_info.brightness;
    this.setupPrimaryService();
  }

  public async initialize(): Promise<void> {
    await this.startPolling();
  }

  protected getPrimaryServiceType() {
    const { Lightbulb, Outlet } = this.platform.Service;
    return this.hasBrightness ? Lightbulb : Outlet;
  }

  protected buildPrimaryDescriptors(): CharacteristicDescriptor[] {
    return this.hasBrightness ? this.buildDimmerDescriptors() : this.buildOutletDescriptors();
  }

  private buildDimmerDescriptors(): CharacteristicDescriptor[] {
    const C = this.platform.Characteristic;

    return [
      buildOnDescriptor(
        C,
        async (value, context) => {
          if (this.shouldSkipTurnOn('', value)) {
            return;
          }
          await this.deviceManager!.controlDevice(context.device.host, 'state', value);
        },
        { debouncePolls: 2 },
      ),
      buildBrightnessDescriptor(
        C,
        async (value, context) => {
          await this.deviceManager!.controlDevice(context.device.host, 'brightness', value);
          if (value > 0) {
            this.noteTurnedOnByBrightness('');
          }
        },
        this.platform.config.homekitOptions.brightnessStep,
      ),
    ];
  }

  private buildOutletDescriptors(): CharacteristicDescriptor[] {
    const C = this.platform.Characteristic;
    const energyChars = this.platform.energyCharacteristics;
    const syncGroup = 'outletState';
    const supportsEnergy = !!(this.kasaDevice.feature_info.energy || this.kasaDevice.sys_info.energy);
    const includeEnergyCharacteristics = !!(
      this.platform.config.energyOptions.enableEnergyMonitoring &&
      energyChars &&
      supportsEnergy
    );

    const onDescriptor = buildOnDescriptor(
      C,
      async (value, context) => {
        await this.deviceManager!.controlDevice(context.device.host, 'state', value);
      },
      { syncGroup: supportsEnergy ? undefined : syncGroup },
    );

    const list: CharacteristicDescriptor[] = [
      onDescriptor,
      buildOutletInUseDescriptor(C, supportsEnergy, syncGroup),
    ];

    if (includeEnergyCharacteristics) {
      list.push(...buildEnergyDescriptors(energyChars));
    }

    return list;
  }

  public identify(): void {
    this.log.info('identify');
  }
}
