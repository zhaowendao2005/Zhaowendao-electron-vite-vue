import { parentPort } from 'electron'
import type {
  AppWorkerErrorEnvelope,
  AppWorkerRequestEnvelope,
  AppWorkerResponseEnvelope,
} from '@shared-types/app'
import { createUtilityLogger } from '../logger'

if (!parentPort) {
  throw new Error('utility process 没有拿到 parentPort，无法继续通信')
}

const logger = createUtilityLogger('app-worker')

logger.info('utility process 已启动并完成 parentPort 绑定')

parentPort.on('message', (event) => {
  const message = event.data as AppWorkerRequestEnvelope

  if (message.type !== 'echo') {
    return
  }

  try {
    logger.debug('utility process 收到回显请求', message.payload)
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
    logger.info('utility process 已完成一次回显请求', response.payload)
  } catch (error) {
    const fallbackMessage: AppWorkerErrorEnvelope = {
      type: 'echo:error',
      requestId: message.requestId,
      error: error instanceof Error ? error.message : 'utility process 处理失败',
    }

    parentPort.postMessage(fallbackMessage)
    logger.error('utility process 处理回显请求失败', fallbackMessage)
  }
})
