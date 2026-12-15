import logging
import os
import signal
import stat
import sys
import threading
import time
import uvicorn

def log(message: str, level: str = "INFO"):
    print(f"[Kasa API] {level}: {message}", file=sys.stdout if level != "ERROR" else sys.stderr)

class _BelowWarning(logging.Filter):
    def filter(self, record: logging.LogRecord) -> bool:
        return record.levelno < logging.WARNING

# Uvicorn's default logging, except that its information lines ("Started server process", "Shutting down") go to
# stdout instead of stderr. The plugin logs the service's stderr as errors, so stderr is kept for warnings, errors
# and tracebacks.
LOG_CONFIG = {
    "version": 1,
    "disable_existing_loggers": False,
    "filters": {
        "below_warning": {"()": _BelowWarning},
    },
    "formatters": {
        "default": {"()": "uvicorn.logging.DefaultFormatter", "fmt": "%(levelprefix)s %(message)s", "use_colors": None},
        "access": {
            "()": "uvicorn.logging.AccessFormatter",
            "fmt": '%(levelprefix)s %(client_addr)s - "%(request_line)s" %(status_code)s',
        },
    },
    "handlers": {
        "info": {
            "formatter": "default",
            "class": "logging.StreamHandler",
            "stream": "ext://sys.stdout",
            "filters": ["below_warning"],
        },
        "problems": {
            "formatter": "default",
            "class": "logging.StreamHandler",
            "stream": "ext://sys.stderr",
            "level": "WARNING",
        },
        "access": {"formatter": "access", "class": "logging.StreamHandler", "stream": "ext://sys.stdout"},
    },
    "loggers": {
        "uvicorn": {"handlers": ["info", "problems"], "level": "INFO", "propagate": False},
        "uvicorn.error": {"level": "INFO"},
        "uvicorn.access": {"handlers": ["access"], "level": "INFO", "propagate": False},
    },
}

def exit_with_parent():
    """Stop when the plugin's process is gone, however it ended, so the service never runs on its own."""
    parent = os.getppid()
    try:
        mode = os.fstat(sys.stdin.fileno()).st_mode
        stdin_is_pipe = stat.S_ISFIFO(mode) or stat.S_ISSOCK(mode)
    except (OSError, ValueError):
        stdin_is_pipe = False

    def watch():
        if stdin_is_pipe:
            # The plugin holds the other end of stdin and never writes to it; it closes when its process ends.
            try:
                while sys.stdin.buffer.read(65536):
                    pass
            except (OSError, ValueError):
                pass
        else:
            while os.getppid() == parent:
                time.sleep(5)
        # Uvicorn shuts down on SIGTERM; if that hangs, leave anyway.
        os.kill(os.getpid(), signal.SIGTERM)
        time.sleep(5)
        os._exit(1)

    threading.Thread(target=watch, name="exit-with-parent", daemon=True).start()

def start_api(port: int, hideHomeKitMatter: bool):
    try:
        log("Starting Kasa API...")

        os.environ["HIDE_HOMEKIT_MATTER"] = "true" if hideHomeKitMatter else "false"

        # Only the plugin talks to the service, always over 127.0.0.1 and with its token.
        uvicorn.run(
            "kasaApi:app",
            host="127.0.0.1",
            port=port,
            loop="asyncio",
            workers=1,
            timeout_keep_alive=120,
            limit_concurrency=1000,
            log_config=LOG_CONFIG,
        )
    except Exception as e:
        log(f"Failed to start Kasa API: {e}", level="ERROR")
        sys.exit(1)

if __name__ == '__main__':
    # stdout is a pipe to the plugin, which Python fills in blocks of several KB: lines then reached the Homebridge
    # log seconds late, after newer stderr lines, and were lost if the process was killed. Send each line as it is
    # written. stderr is line-buffered already.
    sys.stdout.reconfigure(line_buffering=True)
    try:
        port = int(sys.argv[1])
        hideHomeKitMatter = sys.argv[2].lower() == "true"
        if not os.environ.get("KASA_API_TOKEN"):
            log("KASA_API_TOKEN is not set; the plugin starts this service with it", level="ERROR")
            sys.exit(1)
        exit_with_parent()
        start_api(port, hideHomeKitMatter)
    except IndexError:
        log("Missing arguments: python startKasaApi.py <port> <hideHomeKitMatter>", level="ERROR")
        sys.exit(1)