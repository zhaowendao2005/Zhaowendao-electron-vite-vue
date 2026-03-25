<script setup lang="ts">
import ShellPanel from './shell-panel.vue'
import WorkerPanel from './worker-panel.vue'
</script>

<template>
  <section class="dom-app-home-mainpage grid flex-1 grid-cols-1 gap-6 xl:grid-cols-[1.1fr_0.9fr]">
    <ShellPanel />
    <WorkerPanel />
  </section>
</template>
