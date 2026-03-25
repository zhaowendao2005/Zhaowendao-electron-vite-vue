import { contextBridge } from 'electron'
import { appBridge } from './ipc/app'
import { loggerBridge } from './ipc/logger'

// 预加载层只暴露按业务域整理过的 API，渲染进程不直接拿裸 ipcRenderer。
contextBridge.exposeInMainWorld('app', appBridge)
contextBridge.exposeInMainWorld('logger', loggerBridge)
