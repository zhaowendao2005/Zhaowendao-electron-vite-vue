import { createRouter, createWebHashHistory } from 'vue-router'

// 先落一个最小路由骨架，后续新增页面时继续往 views 目录里递归扩展即可。
const router = createRouter({
  history: createWebHashHistory(),
  routes: [
    {
      path: '/',
      name: 'home',
      component: () => import('@views/home/index.vue'),
    },
  ],
})

export default router
