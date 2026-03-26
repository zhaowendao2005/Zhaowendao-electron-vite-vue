import { ipcMain, utilityProcess, type UtilityProcess } from 'electron'
import path from 'node:path'
import type {
  AppShellSnapshot,
  AppWorkerErrorEnvelope,
  AppWorkerRequest,
  AppWorkerRequestEnvelope,
  AppWorkerResponse,
  AppWorkerResponseEnvelope,
} from '@shared-types/app'
import { forwardUtilityProcessLog, writeMainLog } from '../logger'

let appWorker: UtilityProcess | null = null
let nextRequestId = 0

const pendingRequests = new Map<
  number,
  {
    resolve: (payload: AppWorkerResponse) => void
    reject: (reason?: unknown) => void
  }
>()

function getWorkerEntryPath() {
  if (!process.env.APP_ROOT) {
    throw new Error('APP_ROOT 尚未初始化，无法定位 utility process 入口')
  }

  return path.join(process.env.APP_ROOT, 'dist-electron/utilityprocess/app-worker/entry.cjs')
}

function createShellSnapshot(): AppShellSnapshot {
  return {
    title: 'Zhaowendao Electron Template',
    subtitle: '主进程服务、预加载桥接、Pinia store 与页面拆分已经统一到一套范式里',
    sections: [
      'main/index.ts 只负责装配，具体业务下沉到 services 目录',
      'utility process 必须通过 main/services 对外沟通',
      'preload 暴露业务域 API，而不是裸 ipcRenderer',
      '共享类型统一放到 public/sharedTypes，避免各进程各写一份',
    ],
  }
}

function handleWorkerMessage(rawMessage: unknown) {
  if (forwardUtilityProcessLog(rawMessage)) {
    return
  }

  if (!rawMessage || typeof rawMessage !== 'object' || !('type' in rawMessage)) {
    return
  }

  if (rawMessage.type === 'echo:result') {
    const message = rawMessage as AppWorkerResponseEnvelope
    const pendingRequest = pendingRequests.get(message.requestId)

    if (!pendingRequest) return

    pendingRequest.resolve(message.payload)
    pendingRequests.delete(message.requestId)
  }

  if (rawMessage.type === 'echo:error') {
    const message = rawMessage as AppWorkerErrorEnvelope
    const pendingRequest = pendingRequests.get(message.requestId)

    if (!pendingRequest) return

    pendingRequest.reject(new Error(message.error))
    pendingRequests.delete(message.requestId)
  }
}

function rejectAllPendingRequests(reason: string) {
  for (const pendingRequest of pendingRequests.values()) {
    pendingRequest.reject(new Error(reason))
  }

  pendingRequests.clear()
}

function ensureAppWorker() {
  if (appWorker && appWorker.pid) {
    return appWorker
  }

  // 这里让主进程成为 utility process 的唯一入口，渲染进程永远只认识业务服务。
  appWorker = utilityProcess.fork(getWorkerEntryPath())
  writeMainLog({
    level: 'info',
    scope: 'app.worker',
    message: 'utility process 已启动',
    source: 'main',
  })

  appWorker.on('message', handleWorkerMessage)
  appWorker.on('exit', (code) => {
    appWorker = null
    rejectAllPendingRequests(`utility process 已退出，退出码：${code}`)
  })

  return appWorker
}

async function runWorkerEcho(payload: AppWorkerRequest) {
  const worker = ensureAppWorker()
  const requestId = ++nextRequestId
  writeMainLog({
    level: 'debug',
    scope: 'app.worker',
    message: '主进程准备把回显请求发给 utility process',
    detail: payload,
    source: 'main',
  })

  return await new Promise<AppWorkerResponse>((resolve, reject) => {
    pendingRequests.set(requestId, { resolve, reject })

    const message: AppWorkerRequestEnvelope = {
      type: 'echo',
      requestId,
      payload,
    }

    worker.postMessage(message)
  })
}

export function registerAppIpcHandlers() {
  ipcMain.handle('app:get-shell-snapshot', async () => createShellSnapshot())
  ipcMain.handle('app:run-worker-echo', async (_event, payload: AppWorkerRequest) =>
    runWorkerEcho(payload),
  )
}

export function disposeAppService() {
  ipcMain.removeHandler('app:get-shell-snapshot')
  ipcMain.removeHandler('app:run-worker-echo')

  if (appWorker) {
    appWorker.kill()
    appWorker = null
  }

  rejectAllPendingRequests('主进程正在退出，已主动终止 utility process')
}
