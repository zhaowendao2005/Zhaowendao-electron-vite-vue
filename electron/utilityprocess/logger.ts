import { parentPort } from 'electron'
import type { LoggerLevel, LoggerMessageEnvelope } from '@shared-types/logger'

export function createUtilityLogger(scope: string) {
  function write(level: LoggerLevel, message: string, detail?: unknown) {
    if (!parentPort) {
      throw new Error('utility process 没有拿到 parentPort，无法转发日志到主进程')
    }

    const payload: LoggerMessageEnvelope = {
      type: 'logger:write',
      payload: {
        level,
        scope,
        message,
        detail,
        source: 'utility-process',
      },
    }

    parentPort.postMessage(payload)
  }

  return {
    error(message: string, detail?: unknown) {
      write('error', message, detail)
    },
    warn(message: string, detail?: unknown) {
      write('warn', message, detail)
    },
    info(message: string, detail?: unknown) {
      write('info', message, detail)
    },
    verbose(message: string, detail?: unknown) {
      write('verbose', message, detail)
    },
    debug(message: string, detail?: unknown) {
      write('debug', message, detail)
    },
    silly(message: string, detail?: unknown) {
      write('silly', message, detail)
    },
  }
}
