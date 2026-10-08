<template>
  <div>
    <h1>{{ title }}</h1>
    <p>{{ content }}</p>
  </div>
</template>

<script setup>
const props = defineProps({
  title: { type: String, required: true, default: '默认标题' },
  content: { type: String, required: true, default: '默认内容' },
})
</script>
