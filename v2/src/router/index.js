import Vue from 'vue'
import VueRouter from 'vue-router'

Vue.use(VueRouter)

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
    meta: { title: 'Vuex 示例' }
  },
  {
    path: '/request',
    name: 'RequestDemo',
    component: () => import('@/views/RequestDemo.vue'),
    meta: { title: 'Axios 示例' }
  },
  {
    path: '/about',
    name: 'About',
    component: () => import('@/views/About.vue'),
    meta: { title: '关于' }
  }
]

const router = new VueRouter({
  mode: 'history',
  routes
})

router.afterEach((to) => {
  const title = to.meta.title
  document.title = title ? `${title} - Vue 2 全家桶` : 'Vue 2 全家桶'
})

export default router
