<template>
  <div class="page">
    <h1>Axios 示例</h1>
    <p class="desc">通过封装好的 request 请求 JSONPlaceholder 文章列表。</p>

    <el-button type="primary" :loading="loading" @click="fetchPosts">刷新列表</el-button>

    <el-table v-loading="loading" :data="posts" class="table">
      <el-table-column prop="id" label="ID" width="80" />
      <el-table-column prop="title" label="标题" />
      <el-table-column prop="body" label="摘要" show-overflow-tooltip />
    </el-table>
  </div>
</template>

<script setup>
import { onMounted, ref } from 'vue'
import { getPosts } from '@/api/post'

const loading = ref(false)
const posts = ref([])

async function fetchPosts() {
  loading.value = true
  try {
    posts.value = await getPosts()
  } finally {
    loading.value = false
  }
}

onMounted(fetchPosts)
</script>

<style scoped lang="scss">
.desc {
  color: #606266;
  margin-bottom: 16px;
}

.table {
  margin-top: 16px;
}
</style>
