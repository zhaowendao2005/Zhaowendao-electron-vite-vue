import type { AppShellSnapshot, AppWorkerRequest, AppWorkerResponse } from '@shared-types/app'

export interface AppBridge {
  getShellSnapshot: () => Promise<AppShellSnapshot>
  runWorkerEcho: (payload: AppWorkerRequest) => Promise<AppWorkerResponse>
}
