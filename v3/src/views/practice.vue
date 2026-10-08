<template>
  <div class="page">
    <h1>练习场地</h1>
    <p class="desc">
      Vue 3 练习页放在 <code>src/views/demoCode</code>，文件名即知识点，访问路径为
      <code>/demo/文件名</code>。例如新建
      <code>lifecycle.vue</code> 后，打开 <code>/demo/lifecycle</code> 即可。
    </p>

    <el-empty v-if="demos.length === 0" description="还没有练习页，先在 demoCode 里加一个 .vue 文件" />

    <el-row v-else :gutter="16">
      <el-col v-for="item in demos" :key="item.path" :xs="24" :sm="12" :md="8">
        <el-card shadow="hover" class="demo-card" @click="go(item.path)">
          <div class="demo-name">{{ item.title }}</div>
          <p class="demo-path">{{ item.path }}</p>
        </el-card>
      </el-col>
    </el-row>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()

const demos = computed(() =>
  router
    .getRoutes()
    .filter((item) => item.path.startsWith('/demo/'))
    .map((item) => ({
      path: item.path,
      title: item.meta.title || item.path.replace('/demo/', '')
    }))
    .sort((a, b) => a.path.localeCompare(b.path))
)

function go(path) {
  router.push(path)
}
</script>

<style scoped lang="scss">
.desc {
  color: #606266;
  margin-bottom: 16px;
  line-height: 1.6;
}

.demo-card {
  margin-bottom: 16px;
  min-height: 108px;
  cursor: pointer;
}

.demo-name {
  font-size: 18px;
  font-weight: 600;
  color: #42b883;
  margin-bottom: 8px;
}

.demo-path {
  margin: 0;
  color: #909399;
  font-family: Consolas, 'Courier New', monospace;
}
</style>
