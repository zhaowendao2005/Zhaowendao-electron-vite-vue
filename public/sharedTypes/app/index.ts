export interface AppShellSnapshot {
  title: string
  subtitle: string
  sections: string[]
}

export interface AppWorkerRequest {
  content: string
  issuedAt: string
}

export interface AppWorkerResponse {
  echoedContent: string
  processedAt: string
  source: 'mock' | 'utility-process'
}

export interface AppWorkerRequestEnvelope {
  type: 'echo'
  requestId: number
  payload: AppWorkerRequest
}

export interface AppWorkerResponseEnvelope {
  type: 'echo:result'
  requestId: number
  payload: AppWorkerResponse
}

export interface AppWorkerErrorEnvelope {
  type: 'echo:error'
  requestId: number
  error: string
}
