<template>
  <el-space wrap>
    <el-button type="primary" @click="emitMulti">一次传多个参数</el-button>
    <el-button @click="emitPayload">打包成一个对象</el-button>
  </el-space>
</template>

<script setup>
const props = defineProps({
  user: {
    type: Object,
    required: true
  }
})

const emit = defineEmits(['save', 'save-payload'])

function emitMulti() {
  emit('save', props.user.id, props.user.name, props.user.age)
}

function emitPayload() {
  emit('save-payload', {
    id: props.user.id,
    name: props.user.name,
    age: props.user.age
  })
}
</script>
