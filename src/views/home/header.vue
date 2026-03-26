<script setup lang="ts">
import { storeToRefs } from 'pinia'
import { useAppShellStore } from '@stores/app'

const shellStore = useAppShellStore()
const { title, subtitle } = storeToRefs(shellStore)
</script>

<template>
  <header
    class="dom-app-home-header mb-6 rounded-3xl border border-white/10 bg-white/6 px-6 py-5 shadow-[0_20px_80px_rgba(15,23,42,0.45)] backdrop-blur"
  >
    <div
      class="dom-app-home-header-kicker mb-3 text-xs font-semibold uppercase tracking-[0.3em] text-sky-300/80"
    >
      Preferred Template Pattern
    </div>
    <h1 class="dom-app-home-header-title text-3xl font-semibold text-white">
      {{ title }}
    </h1>
    <p class="dom-app-home-header-subtitle mt-2 max-w-3xl text-sm leading-7 text-slate-300">
      {{ subtitle }}
    </p>
  </header>
</template>
