<template>
  <div class="page">
    <section class="hero">
      <h1>{{ title }}</h1>
      <p>Vue 2 + Vue Router + Vuex + Axios + Element UI</p>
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

<script>
import { mapGetters } from 'vuex'

export default {
  name: 'Home',
  data() {
    return {
      features: [
        { name: 'Vue 2.7', desc: '兼容 Options API，同时支持 Composition API' },
        { name: 'Vue Router 3', desc: 'history 模式、懒加载路由、页面标题' },
        { name: 'Vuex 3', desc: '模块化状态管理，含同步 / 异步 Action' },
        { name: 'Axios', desc: '统一请求封装，拦截器处理 token 与错误' },
        { name: 'Element UI', desc: '经典 Vue 2 组件库，开箱即用' },
        { name: 'Vite', desc: '开发服务器与构建，替代传统 webpack' }
      ]
    }
  },
  computed: {
    ...mapGetters('app', ['appTitle']),
    title() {
      return this.appTitle
    }
  }
}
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
