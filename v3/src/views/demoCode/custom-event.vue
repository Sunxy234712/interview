<template>
  <div class="page">
    <h1>自定义事件传多个参数</h1>
    <p class="desc">
      本页对应知识点：Vue 3 自定义事件 <code>emit</code>。访问路径
      <code>/demo/custom-event</code>。
      子组件 <code>emit('事件名', a, b, c)</code> 可以跟多个参数，父组件监听函数会按顺序收到。
    </p>

    <el-row :gutter="16">
      <el-col :xs="24" :md="12">
        <el-card shadow="hover" class="demo-card">
          <template #header>1. 一次 emit 多个参数</template>
          <p class="hint">子组件：<code>emit('save', id, name, age)</code></p>
          <p class="hint">父组件：<code>@save="onSave"</code>，函数参数一一对应</p>
          <UserCard :user="user" @save="onSave" />
          <p class="result">结果：{{ saveLog || '还没点' }}</p>
        </el-card>
      </el-col>

      <el-col :xs="24" :md="12">
        <el-card shadow="hover" class="demo-card">
          <template #header>2. 父组件再夹带自己的参数</template>
          <p class="hint">用内联函数把子组件参数和父组件数据一起传进去：</p>
          <p class="hint"><code>@save="(id, name, age) => onSaveWithExtra(id, name, age, from)"</code></p>
          <UserCard :user="user" @save="(id, name, age) => onSaveWithExtra(id, name, age, from)" />
          <p class="result">结果：{{ extraLog || '还没点' }}</p>
        </el-card>
      </el-col>

      <el-col :xs="24" :md="12">
        <el-card shadow="hover" class="demo-card">
          <template #header>3. $event 只是第一个参数</template>
          <p class="hint">模板里的 <code>$event</code> 等于 emit 的<strong>第一个</strong>参数，后面的会丢。</p>
          <p class="hint"><code>@save="onSaveEvent($event, from)"</code> → 这里 $event 只有 id</p>
          <UserCard :user="user" @save="onSaveEvent($event, from)" />
          <p class="result">结果：{{ eventLog || '还没点' }}</p>
        </el-card>
      </el-col>

      <el-col :xs="24" :md="12">
        <el-card shadow="hover" class="demo-card">
          <template #header>4. 推荐：打成一个对象</template>
          <p class="hint">参数一多就用对象，父组件只收一个 payload，不容易漏、也好加字段。</p>
          <p class="hint">子组件：<code>emit('save-payload', { id, name, age })</code></p>
          <UserCard :user="user" @save-payload="onSavePayload" />
          <p class="result">结果：{{ payloadLog || '还没点' }}</p>
        </el-card>
      </el-col>
    </el-row>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import UserCard from './custom-event/UserCard.vue'

const user = {
  id: 7,
  name: '小明',
  age: 18
}

const from = '父组件备注'

const saveLog = ref('')
const extraLog = ref('')
const eventLog = ref('')
const payloadLog = ref('')

function onSave(id, name, age) {
  saveLog.value = `id=${id}，name=${name}，age=${age}`
}

function onSaveWithExtra(id, name, age, extra) {
  extraLog.value = `id=${id}，name=${name}，age=${age}，extra=${extra}`
}

function onSaveEvent(id, extra) {
  eventLog.value = `id=${id}（只有第一参），extra=${extra}；name / age 收不到`
}

function onSavePayload(payload) {
  payloadLog.value = JSON.stringify(payload)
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
  min-height: 180px;
}

.hint {
  margin: 0 0 8px;
  color: #909399;
  font-size: 13px;
  line-height: 1.6;
}

.result {
  margin: 12px 0 0;
  color: #303133;
}
</style>
