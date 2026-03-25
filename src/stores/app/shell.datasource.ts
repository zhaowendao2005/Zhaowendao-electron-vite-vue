import { createShellMockSnapshot } from './shell.mock'
import { useAppShellStore } from './shell.store'

export async function hydrateShellStore() {
  const shellStore = useAppShellStore()

  // 当前模板先用 mock 演示“可插拔数据源”的默认形态。
  // 未来如果要切到 IPC，只需要改 datasource，而不是回头全局排查页面逻辑。
  const snapshot = createShellMockSnapshot()

  shellStore.syncSnapshot(snapshot)
  await window.logger.write({
    level: 'info',
    scope: 'renderer.shell',
    message: 'shell datasource 已完成 mock 注入',
    detail: snapshot,
  })
}
