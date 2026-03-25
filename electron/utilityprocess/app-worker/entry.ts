import { parentPort } from 'electron'
import type {
  AppWorkerErrorEnvelope,
  AppWorkerRequestEnvelope,
  AppWorkerResponseEnvelope,
} from '@shared-types/app'

if (!parentPort) {
  throw new Error('utility process 没有拿到 parentPort，无法继续通信')
}

parentPort.on('message', (event) => {
  const message = event.data as AppWorkerRequestEnvelope

  if (message.type !== 'echo') {
    return
  }

  try {
    const response: AppWorkerResponseEnvelope = {
      type: 'echo:result',
      requestId: message.requestId,
      payload: {
        echoedContent: `[utility] ${message.payload.content}`,
        processedAt: new Date().toISOString(),
        source: 'utility-process',
      },
    }

    parentPort.postMessage(response)
  } catch (error) {
    const fallbackMessage: AppWorkerErrorEnvelope = {
      type: 'echo:error',
      requestId: message.requestId,
      error: error instanceof Error ? error.message : 'utility process 处理失败',
    }

    parentPort.postMessage(fallbackMessage)
  }
})
