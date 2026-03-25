import { ipcMain } from 'electron'
import log from 'electron-log/main'
import type { LoggerMessageEnvelope, LoggerMessagePayload, LoggerLevel } from '@shared-types/logger'

const LOG_LEVELS: LoggerLevel[] = ['error', 'warn', 'info', 'verbose', 'debug', 'silly']
const DEFAULT_LOG_LEVEL: LoggerLevel = process.env.VITE_DEV_SERVER_URL ? 'debug' : 'info'

function resolveLogLevel(level?: string): LoggerLevel {
  if (level && LOG_LEVELS.includes(level as LoggerLevel)) {
    return level as LoggerLevel
  }

  return DEFAULT_LOG_LEVEL
}

const activeLogLevel = resolveLogLevel(process.env.APP_LOG_LEVEL)

log.initialize()
log.transports.console.level = activeLogLevel
log.transports.file.level = activeLogLevel
log.transports.console.format = '[{level}] [{scope}] {text}'
log.transports.file.format = '[{y}-{m}-{d} {h}:{i}:{s}.{ms}] [{level}] [{scope}] {text}'

export function writeMainLog(payload: LoggerMessagePayload) {
  const scopedLogger = log.scope(payload.scope)
  const logText = `[${payload.source}] ${payload.message}`
  const write = scopedLogger[payload.level].bind(scopedLogger) as (...args: unknown[]) => void

  if (typeof payload.detail === 'undefined') {
    write(logText)
    return
  }

  write(logText, payload.detail)
}

function isLoggerMessageEnvelope(rawMessage: unknown): rawMessage is LoggerMessageEnvelope {
  if (!rawMessage || typeof rawMessage !== 'object') {
    return false
  }

  return 'type' in rawMessage && rawMessage.type === 'logger:write' && 'payload' in rawMessage
}

export function forwardUtilityProcessLog(rawMessage: unknown) {
  if (!isLoggerMessageEnvelope(rawMessage)) {
    return false
  }

  // 子进程日志统一从 logger 服务进入主进程，避免每个业务服务自己重复处理日志协议。
  writeMainLog(rawMessage.payload)
  return true
}

export function getLogger() {
  return {
    error(scope: string, message: string, detail?: unknown) {
      writeMainLog({ level: 'error', scope, message, detail, source: 'main' })
    },
    warn(scope: string, message: string, detail?: unknown) {
      writeMainLog({ level: 'warn', scope, message, detail, source: 'main' })
    },
    info(scope: string, message: string, detail?: unknown) {
      writeMainLog({ level: 'info', scope, message, detail, source: 'main' })
    },
    verbose(scope: string, message: string, detail?: unknown) {
      writeMainLog({ level: 'verbose', scope, message, detail, source: 'main' })
    },
    debug(scope: string, message: string, detail?: unknown) {
      writeMainLog({ level: 'debug', scope, message, detail, source: 'main' })
    },
  }
}

export function registerLoggerIpcHandlers() {
  writeMainLog({
    level: 'info',
    scope: 'logger.lifecycle',
    message: `logger 服务已启动，当前日志级别为 ${activeLogLevel}`,
    source: 'main',
  })

  ipcMain.handle('logger:write', async (_event, payload: LoggerMessagePayload) => {
    writeMainLog(payload)
  })
}

export function disposeLoggerIpcHandlers() {
  ipcMain.removeHandler('logger:write')
}
