import { ref } from 'vue'
import { defineStore } from 'pinia'
import type { AppShellSnapshot } from '@shared-types/app'

export const useAppShellStore = defineStore('app-shell', () => {
  const title = ref('模板正在初始化')
  const subtitle = ref('等待数据源注入页面骨架')
  const sections = ref<string[]>([])

  // 这里统一由 store 吃进最终状态，页面只消费 store，不直接知道数据来自 mock 还是 IPC。
  function syncSnapshot(snapshot: AppShellSnapshot) {
    title.value = snapshot.title
    subtitle.value = snapshot.subtitle
    sections.value = snapshot.sections
  }

  return {
    title,
    subtitle,
    sections,
    syncSnapshot,
  }
})
