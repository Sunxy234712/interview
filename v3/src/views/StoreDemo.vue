<template>
  <div class="page">
    <h1>Pinia 示例</h1>
    <p class="desc">使用 defineStore 管理计数器状态。</p>

    <el-card>
      <div class="count">{{ counter.count }}</div>
      <p>当前是{{ counter.isEven ? '偶数' : '奇数' }}</p>
      <el-button-group>
        <el-button type="primary" @click="counter.increment">+1</el-button>
        <el-button @click="counter.decrement">-1</el-button>
        <el-button :loading="loading" @click="handleAsync">异步 +1</el-button>
        <el-button type="danger" plain @click="counter.reset">重置</el-button>
      </el-button-group>
    </el-card>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useCounterStore } from '@/stores/counter'

const counter = useCounterStore()
const loading = ref(false)

async function handleAsync() {
  loading.value = true
  try {
    await counter.incrementAsync()
  } finally {
    loading.value = false
  }
}
</script>

<style scoped lang="scss">
.desc {
  color: #606266;
  margin-bottom: 16px;
}

.count {
  font-size: 48px;
  font-weight: 700;
  color: #42b883;
  line-height: 1.2;
  margin-bottom: 8px;
}
</style>
