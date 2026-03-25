import type { AppWorkerRequest, AppWorkerResponse } from '@shared-types/app'

export function createWorkerMockResponse(payload: AppWorkerRequest): AppWorkerResponse {
  return {
    echoedContent: `[mock] ${payload.content}`,
    processedAt: new Date().toISOString(),
    source: 'mock',
  }
}
