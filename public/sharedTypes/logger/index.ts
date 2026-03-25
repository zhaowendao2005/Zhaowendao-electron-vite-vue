export type LoggerLevel = 'error' | 'warn' | 'info' | 'verbose' | 'debug' | 'silly'

export interface LoggerMessagePayload {
  level: LoggerLevel
  scope: string
  message: string
  detail?: unknown
  source: 'main' | 'renderer' | 'utility-process'
}

export interface LoggerMessageEnvelope {
  // utility process 通过 parentPort.postMessage 发送这个消息，由主进程 logger 服务统一转发到 electron-log。
  type: 'logger:write'
  payload: LoggerMessagePayload
}
