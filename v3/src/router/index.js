import { createRouter, createWebHistory } from 'vue-router'

const routes = [
  {
    path: '/',
    name: 'Home',
    component: () => import('@/views/Home.vue'),
    meta: { title: '首页' }
  },
  {
    path: '/store',
    name: 'StoreDemo',
    component: () => import('@/views/StoreDemo.vue'),
    meta: { title: 'Pinia 示例' }
  },
  {
    path: '/request',
    name: 'RequestDemo',
    component: () => import('@/views/RequestDemo.vue'),
    meta: { title: 'Axios 示例' }
  },
  {
    path: '/practice',
    name: 'Practice',
    component: () => import('@/views/Practice.vue'),
    meta: { title: '练习场地' }
  },
  {
    path: '/about',
    name: 'About',
    component: () => import('@/views/About.vue'),
    meta: { title: '关于' }
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

router.afterEach((to) => {
  const title = to.meta.title
  document.title = title ? `${title} - Vue 3 全家桶` : 'Vue 3 全家桶'
})

export default router
