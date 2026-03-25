/// <reference types="vite/client" />

declare module '*.vue' {
  import type { DefineComponent } from 'vue'
  const component: DefineComponent<{}, {}, any>
  export default component
}

interface Window {
  // 这里暴露的是按业务域收口后的桥接 API，而不是裸 IPC。
  app: import('../electron/preload/types/app').AppBridge
  logger: import('../electron/preload/types/logger').LoggerBridge
}
