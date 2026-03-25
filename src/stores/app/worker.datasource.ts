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

  try {
    // 这里故意把“从哪里取数据”锁进 datasource，避免页面和 store 直接绑定到某个实现。
    const response = WORKER_SOURCE === 'mock' || !window.app
      ? createWorkerMockResponse(payload)
      : await window.app.runWorkerEcho(payload)

    workerStore.finishRequest(response)
  } catch (error) {
    const message = error instanceof Error ? error.message : 'utility process 调用失败'
    workerStore.failRequest(message)
  }
}
