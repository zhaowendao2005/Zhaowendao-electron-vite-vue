import type { AppShellSnapshot } from '@shared-types/app'

export function createShellMockSnapshot(): AppShellSnapshot {
  return {
    title: 'Zhaowendao Electron Template',
    subtitle: 'store / mock / datasource 三层分工已经就位',
    sections: [
      'views 负责页面骨架和递归拆分',
      'stores 统一承接业务状态，避免业务型 ref 到处散落',
      'datasource 负责把 mock 或 IPC 的结果映射进 store',
      'utility process 通过 main service 间接接入渲染进程',
    ],
  }
}
