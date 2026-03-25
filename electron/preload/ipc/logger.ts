import { ipcRenderer } from 'electron'
import type { LoggerBridge } from '../types/logger'

export const loggerBridge: LoggerBridge = {
  async write(payload) {
    await ipcRenderer.invoke('logger:write', {
      ...payload,
      source: 'renderer',
    })
  },
}
