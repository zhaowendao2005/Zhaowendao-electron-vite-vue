import type { LoggerMessagePayload } from '@shared-types/logger'

export interface LoggerBridge {
  write: (payload: Omit<LoggerMessagePayload, 'source'>) => Promise<void>
}
