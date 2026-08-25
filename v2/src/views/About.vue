<template>
  <div class="page">
    <h1>关于本项目</h1>
    <el-descriptions :column="1" border>
      <el-descriptions-item label="Vue">2.7</el-descriptions-item>
      <el-descriptions-item label="路由">Vue Router 3</el-descriptions-item>
      <el-descriptions-item label="状态管理">Vuex 3</el-descriptions-item>
      <el-descriptions-item label="HTTP">Axios</el-descriptions-item>
      <el-descriptions-item label="UI">Element UI</el-descriptions-item>
      <el-descriptions-item label="构建">Vite 5</el-descriptions-item>
    </el-descriptions>
  </div>
</template>

<script>
export default {
  name: 'About'
}
</script>
