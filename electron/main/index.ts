import { app, BrowserWindow, shell } from 'electron'
import { fileURLToPath } from 'node:url'
import path from 'node:path'
import os from 'node:os'
import { disposeAppService, registerAppIpcHandlers } from './services/app'
import { disposeLoggerIpcHandlers, getLogger, registerLoggerIpcHandlers } from './services/logger'

const __dirname = path.dirname(fileURLToPath(import.meta.url))

process.env.APP_ROOT = path.join(__dirname, '../..')

export const RENDERER_DIST = path.join(process.env.APP_ROOT, 'dist')
export const VITE_DEV_SERVER_URL = process.env.VITE_DEV_SERVER_URL

if (os.release().startsWith('6.1')) app.disableHardwareAcceleration()
if (process.platform === 'win32') app.setAppUserModelId(app.getName())

if (!app.requestSingleInstanceLock()) {
  app.quit()
  process.exit(0)
}

let win: BrowserWindow | null = null
const preload = path.join(__dirname, '../preload/index.mjs')
const indexHtml = path.join(RENDERER_DIST, 'index.html')

function registerDevtoolsShortcuts(targetWindow: BrowserWindow) {
  targetWindow.webContents.on('before-input-event', (_event, input) => {
    const isF12 = input.type === 'keyDown' && input.key === 'F12'
    const isCtrlShiftI = input.type === 'keyDown'
      && input.control
      && input.shift
      && input.key.toLowerCase() === 'i'

    if (!isF12 && !isCtrlShiftI) {
      return
    }

    // 提供标准开发者工具快捷键，方便像浏览器一样用 F12 直接开关。
    if (targetWindow.webContents.isDevToolsOpened()) {
      targetWindow.webContents.closeDevTools()
    } else {
      targetWindow.webContents.openDevTools({ mode: 'detach' })
    }
  })
}

async function createWindow() {
  win = new BrowserWindow({
    title: 'Zhaowendao Electron Template',
    width: 1440,
    height: 920,
    minWidth: 1200,
    minHeight: 760,
    backgroundColor: '#020617',
    webPreferences: {
      preload,
    },
  })

  registerDevtoolsShortcuts(win)

  if (VITE_DEV_SERVER_URL) {
    win.loadURL(VITE_DEV_SERVER_URL)
    // 开发时把 DevTools 弹成独立窗口，避免挤占应用自己的布局区域。
    win.webContents.openDevTools({ mode: 'detach' })
    getLogger().info('main.window', '开发窗口已加载到 Vite 开发服务器')
  } else {
    win.loadFile(indexHtml)
    getLogger().info('main.window', '生产窗口已加载本地 index.html')
  }

  win.webContents.setWindowOpenHandler(({ url }) => {
    if (url.startsWith('https:')) shell.openExternal(url)
    return { action: 'deny' }
  })
}

app.whenReady().then(() => {
  registerLoggerIpcHandlers()
  // 主进程服务要先注册，再创建窗口，避免渲染进程首屏调用时没有 handler。
  registerAppIpcHandlers()
  getLogger().info('main.lifecycle', '应用启动完成，开始创建主窗口')
  createWindow()
})

app.on('window-all-closed', () => {
  getLogger().info('main.lifecycle', '所有窗口已关闭')
  win = null
  if (process.platform !== 'darwin') app.quit()
})

app.on('second-instance', () => {
  if (win) {
    if (win.isMinimized()) win.restore()
    win.focus()
  }
})

app.on('activate', () => {
  const allWindows = BrowserWindow.getAllWindows()
  if (allWindows.length) {
    allWindows[0].focus()
  } else {
    createWindow()
  }
})

app.on('will-quit', () => {
  getLogger().info('main.lifecycle', '应用准备退出，开始释放服务')
  disposeAppService()
  disposeLoggerIpcHandlers()
})
