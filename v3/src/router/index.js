import { createRouter, createWebHistory } from 'vue-router'

const demoTitles = {
  directive: '自定义指令',
  'custom-event': '自定义事件',
  diff: 'DIFF 算法',
  defineProperty: 'defineProperty 缺点',
  'vuex-watch': '监听 Vuex / Pinia'
}

const demoModules = import.meta.glob('../views/demoCode/*.vue')

const demoRoutes = Object.keys(demoModules).map((filePath) => {
  const name = filePath.split('/').pop().replace('.vue', '')
  return {
    path: `/demo/${name}`,
    name: `Demo-${name}`,
    component: demoModules[filePath],
    meta: { title: demoTitles[name] || name }
  }
})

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
  ...demoRoutes,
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
