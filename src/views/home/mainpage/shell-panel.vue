<script setup lang="ts">
import { storeToRefs } from 'pinia'
import { useAppShellStore } from '@stores/app'

const shellStore = useAppShellStore()
const { sections } = storeToRefs(shellStore)
</script>

<template>
  <article
    class="dom-app-home-mainpage-shell-panel rounded-3xl border border-white/10 bg-slate-900/70 p-6 shadow-[0_24px_90px_rgba(2,6,23,0.55)]"
  >
    <div
      class="dom-app-home-mainpage-shell-panel-label text-xs font-semibold uppercase tracking-[0.24em] text-emerald-300/80"
    >
      Shell Domain
    </div>
    <h2 class="dom-app-home-mainpage-shell-panel-title mt-3 text-2xl font-semibold text-white">
      页面骨架由 shell store 驱动
    </h2>
    <p class="dom-app-home-mainpage-shell-panel-description mt-3 text-sm leading-7 text-slate-300">
      这个区块演示的是 mock -> datasource -> store -> view 的最小闭环。后面真正接 IPC 时，只需要替换
      datasource。
    </p>

    <ul class="dom-app-home-mainpage-shell-panel-list mt-6 space-y-3">
      <li
        v-for="section in sections"
        :key="section"
        class="dom-app-home-mainpage-shell-panel-list-item rounded-2xl border border-white/8 bg-white/5 px-4 py-4 text-sm leading-7 text-slate-200"
      >
        {{ section }}
      </li>
    </ul>
  </article>
</template>
