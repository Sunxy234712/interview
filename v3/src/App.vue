<template>
  <el-container class="layout">
    <el-header class="layout-header">
      <div class="brand">
        <img src="/favicon.svg" alt="Vue" />
        <span>Vue 3 全家桶</span>
      </div>
      <el-menu
        :default-active="activeMenu"
        mode="horizontal"
        router
        background-color="transparent"
        text-color="#35495e"
        active-text-color="#42b883"
      >
        <el-menu-item index="/">首页</el-menu-item>
        <el-menu-item index="/store">Pinia 示例</el-menu-item>
        <el-menu-item index="/request">Axios 示例</el-menu-item>
        <el-menu-item index="/practice">练习场地</el-menu-item>
        <el-menu-item index="/about">关于</el-menu-item>
      </el-menu>
    </el-header>
    <el-main class="layout-main">
      <router-view />
    </el-main>
  </el-container>
</template>

<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'

const route = useRoute()
const activeMenu = computed(() => (route.path.startsWith('/demo/') ? '/practice' : route.path))
</script>
