<template>
  <div class="page">
    <section class="hero">
      <h1>{{ title }}</h1>
      <p>Vue 3 + Vue Router + Pinia + Axios + Element Plus</p>
    </section>

    <el-row :gutter="16">
      <el-col v-for="item in features" :key="item.name" :xs="24" :sm="12" :md="8">
        <el-card shadow="hover" class="feature-card">
          <div class="feature-name">{{ item.name }}</div>
          <p>{{ item.desc }}</p>
        </el-card>
      </el-col>
    </el-row>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useAppStore } from '@/stores/app'

const appStore = useAppStore()
const title = computed(() => appStore.appTitle)

const features = [
  { name: 'Vue 3', desc: 'Composition API + script setup，官方推荐写法' },
  { name: 'Vue Router 4', desc: 'history 模式、懒加载路由、页面标题' },
  { name: 'Pinia', desc: 'Vue 3 官方状态管理，替代 Vuex' },
  { name: 'Axios', desc: '统一请求封装，拦截器处理 token 与错误' },
  { name: 'Element Plus', desc: '按需自动引入组件，适配 Vue 3' },
  { name: 'Vite', desc: '开发服务器与构建工具' }
]
</script>

<style scoped lang="scss">
.hero {
  margin-bottom: 24px;

  h1 {
    margin: 0 0 8px;
    font-size: 32px;
    color: #35495e;
  }

  p {
    margin: 0;
    color: #606266;
  }
}

.feature-card {
  margin-bottom: 16px;
  min-height: 120px;
}

.feature-name {
  font-size: 18px;
  font-weight: 600;
  color: #42b883;
  margin-bottom: 8px;
}
</style>
