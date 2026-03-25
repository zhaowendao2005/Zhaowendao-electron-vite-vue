import { ipcRenderer } from 'electron'
import type { AppBridge } from '../types/app'

export const appBridge: AppBridge = {
  getShellSnapshot() {
    return ipcRenderer.invoke('app:get-shell-snapshot')
  },
  runWorkerEcho(payload) {
    return ipcRenderer.invoke('app:run-worker-echo', payload)
  },
}
