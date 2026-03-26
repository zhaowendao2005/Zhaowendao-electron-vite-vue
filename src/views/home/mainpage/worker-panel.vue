<script setup lang="ts">
import { storeToRefs } from 'pinia'
import { runWorkerEcho, useAppWorkerStore } from '@stores/app'

const workerStore = useAppWorkerStore()
const { requestText, isRunning, response, lastError } = storeToRefs(workerStore)
</script>

<template>
  <article
    class="dom-app-home-mainpage-worker-panel rounded-3xl border border-sky-400/20 bg-sky-950/30 p-6 shadow-[0_24px_90px_rgba(12,74,110,0.28)]"
  >
    <div
      class="dom-app-home-mainpage-worker-panel-label text-xs font-semibold uppercase tracking-[0.24em] text-sky-300/80"
    >
      Utility Process
    </div>
    <h2 class="dom-app-home-mainpage-worker-panel-title mt-3 text-2xl font-semibold text-white">
      datasource 通过 preload + main service 间接调用子进程
    </h2>
    <p class="dom-app-home-mainpage-worker-panel-description mt-3 text-sm leading-7 text-slate-300">
      这里故意不让页面直接碰 IPC。页面只更新 store，datasource 决定最终走 mock 还是走主进程桥接。
    </p>

    <label class="dom-app-home-mainpage-worker-panel-input-wrap mt-6 flex flex-col gap-3">
      <span
        class="dom-app-home-mainpage-worker-panel-input-label text-sm font-medium text-slate-200"
      >
        发送给 utility process 的文本
      </span>
      <textarea
        v-model="requestText"
        class="dom-app-home-mainpage-worker-panel-input min-h-40 rounded-2xl border border-white/10 bg-slate-950/70 px-4 py-4 text-sm leading-7 text-slate-100 outline-none transition focus:border-sky-300/60"
      />
    </label>

    <button
      class="dom-app-home-mainpage-worker-panel-button mt-5 inline-flex items-center justify-center rounded-2xl bg-sky-400 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-sky-300 disabled:cursor-not-allowed disabled:bg-slate-600 disabled:text-slate-300"
      :disabled="isRunning"
      @click="runWorkerEcho"
    >
      {{ isRunning ? '正在等待子进程回包...' : '执行 utility process 回显' }}
    </button>

    <p
      v-if="lastError"
      class="dom-app-home-mainpage-worker-panel-error mt-4 rounded-2xl border border-rose-400/20 bg-rose-500/10 px-4 py-3 text-sm leading-7 text-rose-200"
    >
      {{ lastError }}
    </p>

    <section
      v-if="response"
      class="dom-app-home-mainpage-worker-panel-response mt-6 rounded-2xl border border-white/10 bg-white/5 p-4"
    >
      <div
        class="dom-app-home-mainpage-worker-panel-response-source text-xs font-semibold uppercase tracking-[0.2em] text-slate-400"
      >
        {{ response.source }}
      </div>
      <p
        class="dom-app-home-mainpage-worker-panel-response-content mt-3 text-sm leading-7 text-slate-100"
      >
        {{ response.echoedContent }}
      </p>
      <p class="dom-app-home-mainpage-worker-panel-response-time mt-3 text-xs text-slate-400">
        {{ response.processedAt }}
      </p>
    </section>
  </article>
</template>
