<script setup lang="ts">
import { onMounted } from 'vue'
import { hydrateShellStore } from '@stores/app'
import HomeHeader from './header.vue'
import HomeMainpage from './mainpage/index.vue'

onMounted(() => {
  void hydrateShellStore()
})
</script>

<template>
  <section class="dom-app-home-index flex min-h-screen flex-col px-6 py-6 text-slate-100">
    <HomeHeader />
    <HomeMainpage />
  </section>
</template>
