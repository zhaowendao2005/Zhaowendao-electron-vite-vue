import type { AppWorkerRequest } from '@shared-types/app'
import { createWorkerMockResponse } from './worker.mock'
import { useAppWorkerStore } from './worker.store'

const WORKER_SOURCE: 'ipc' | 'mock' = 'ipc'

export async function runWorkerEcho() {
  const workerStore = useAppWorkerStore()
  const normalizedText = workerStore.requestText.trim() || '空文本也要能走通完整链路'
  const payload: AppWorkerRequest = {
    content: normalizedText,
    issuedAt: new Date().toISOString(),
  }

  workerStore.startRequest(normalizedText)
  await window.logger.write({
    level: 'debug',
    scope: 'renderer.worker',
    message: 'renderer 准备发起 worker 回显请求',
    detail: payload,
  })

  try {
    // 这里故意把“从哪里取数据”锁进 datasource，避免页面和 store 直接绑定到某个实现。
    const response =
      WORKER_SOURCE === 'mock' || !window.app
        ? createWorkerMockResponse(payload)
        : await window.app.runWorkerEcho(payload)

    workerStore.finishRequest(response)
    await window.logger.write({
      level: 'info',
      scope: 'renderer.worker',
      message: 'renderer 已收到 worker 回显结果',
      detail: response,
    })
  } catch (error) {
    const message = error instanceof Error ? error.message : 'utility process 调用失败'
    workerStore.failRequest(message)
    await window.logger.write({
      level: 'error',
      scope: 'renderer.worker',
      message: 'renderer 调用 worker 失败',
      detail: message,
    })
  }
}
