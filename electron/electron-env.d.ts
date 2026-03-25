/// <reference types="vite-plugin-electron/electron-env" />

declare namespace NodeJS {
  interface ProcessEnv {
    VSCODE_DEBUG?: 'true'
    APP_ROOT: string
    APP_LOG_LEVEL?: import('../public/sharedTypes/logger').LoggerLevel
  }
}
