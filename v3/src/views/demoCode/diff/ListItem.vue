<template>
  <div class="item" :style="{ background: color }">
    <span class="name">{{ item.name }}</span>
    <span class="meta">id={{ item.id }} · 色块随组件实例走</span>
  </div>
</template>

<script setup>
import { ref } from 'vue'

defineProps({
  item: {
    type: Object,
    required: true
  }
})

const hues = ['#67c23a', '#409eff', '#e6a23c', '#f56c6c', '#909399', '#9b59b6']
const color = ref(hues[Math.floor(Math.random() * hues.length)])
</script>

<style scoped>
.item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 10px 12px;
  margin-bottom: 8px;
  border-radius: 6px;
  color: #fff;
}
.name {
  font-weight: 600;
}
.meta {
  font-size: 12px;
  opacity: 0.9;
}
</style>
