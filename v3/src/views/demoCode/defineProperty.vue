<template>
  <div class="page">
    <h1>Object.defineProperty 的缺点</h1>
    <p class="desc">
      本页对应知识点：Vue 2 用 <code>Object.defineProperty</code> 做数据劫持，Vue 3 改成
      <code>Proxy</code>。访问路径 <code>/demo/defineProperty</code>。
    </p>

    <el-alert
      class="lead"
      type="warning"
      :closable="false"
      title="核心缺点：它只能给「已经存在的属性」装 getter/setter，不能拦截对象本身。新增、删除、数组下标、length 都监听不到。"
    />

    <el-row :gutter="16">
      <el-col :span="24">
        <el-card shadow="hover" class="demo-card">
          <template #header>主要缺点</template>
          <ol class="steps">
            <li>
              <strong>检测不到新增属性。</strong>
              初始化时对已有 key 逐个
              <code>defineProperty</code>。后来写 <code>obj.age = 18</code> 不会走 setter。
              Vue 2 只能 <code>Vue.set</code> / <code>this.$set</code>。
            </li>
            <li>
              <strong>检测不到删除属性。</strong>
              <code>delete obj.name</code> 没有对应拦截。Vue 2 要用
              <code>Vue.delete</code> / <code>this.$delete</code>。
            </li>
            <li>
              <strong>数组下标和 length 监听不到。</strong>
              <code>arr[0] = x</code>、<code>arr.length = 0</code> 不会触发更新。
              Vue 2 只能靠重写 <code>push/pop/shift/unshift/splice/sort/reverse</code> 七个方法。
            </li>
            <li>
              <strong>必须初始化时递归 walk 整棵对象树。</strong>
              深对象一上来全劫持，开销大；中途新挂上去的嵌套对象也不会自动变成响应式。
            </li>
            <li>
              <strong>劫持不到 Map / Set 等。</strong>
              只能处理普通对象和数组，集合类型、Class 实例不好用。
            </li>
            <li>
              <strong>一个属性一套 getter/setter，拦不住「对象整体」操作。</strong>
              无法统一拦截 <code>in</code>、<code>Object.keys</code>、自身的增删。
              <code>Proxy</code> 是代理整个对象，所以这些都能抓到。
            </li>
          </ol>
        </el-card>
      </el-col>

      <el-col :xs="24" :md="12">
        <el-card shadow="hover" class="demo-card">
          <template #header>对照实验：defineProperty vs Proxy</template>
          <p class="hint">两边初始数据都是 <code>{ name: '小明' }</code>。点按钮看谁能捕获到变化。</p>
          <el-space wrap>
            <el-button type="primary" @click="changeExist">改已有属性 name</el-button>
            <el-button @click="addProp">新增属性 age</el-button>
            <el-button @click="deleteProp">删除属性 name</el-button>
            <el-button @click="setIndex">数组下标赋值</el-button>
            <el-button @click="reset">重置日志</el-button>
          </el-space>
          <p class="result">defineProperty：{{ dpLog || '还没操作' }}</p>
          <p class="result">Proxy：{{ proxyLog || '还没操作' }}</p>
        </el-card>
      </el-col>

      <el-col :xs="24" :md="12">
        <el-card shadow="hover" class="demo-card">
          <template #header>Vue 3 为什么换成 Proxy</template>
          <ol class="steps">
            <li>拦截的是整个对象，新增、删除、下标、length 都能捕获。</li>
            <li>嵌套对象可以懒代理：get 到那一层再包 Proxy，不必一上来递归全树。</li>
            <li>对 Map / Set 也能做响应式（Vue 3 有专门处理）。</li>
            <li>缺点是不兼容 IE，这也是 Vue 3 放弃 IE 的原因之一。</li>
          </ol>
        </el-card>
      </el-col>
    </el-row>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { observeByDefineProperty, observeByProxy } from './defineProperty/observe.js'

const dpLog = ref('')
const proxyLog = ref('')

let dpState = observeByDefineProperty({ name: '小明' }, (msg) => {
  dpLog.value = msg
})
let proxyState = observeByProxy({ name: '小明' }, (msg) => {
  proxyLog.value = msg
})

function changeExist() {
  dpLog.value = '没有捕获到（如果下面没刷新这句话）'
  proxyLog.value = '没有捕获到'
  dpState.name = '小红'
  proxyState.name = '小红'
}

function addProp() {
  dpLog.value = '没有捕获到新增'
  proxyLog.value = '没有捕获到新增'
  dpState.age = 18
  proxyState.age = 18
}

function deleteProp() {
  dpLog.value = '没有捕获到删除'
  proxyLog.value = '没有捕获到删除'
  delete dpState.name
  delete proxyState.name
}

function setIndex() {
  dpState.list = ['甲', '乙']
  proxyState.list = ['甲', '乙']
  dpLog.value = '没有捕获到下标赋值'
  proxyLog.value = '没有捕获到下标赋值'
  dpState.list[0] = '丙'
  proxyState.list[0] = '丙'
}

function reset() {
  dpLog.value = ''
  proxyLog.value = ''
  dpState = observeByDefineProperty({ name: '小明' }, (msg) => {
    dpLog.value = msg
  })
  proxyState = observeByProxy({ name: '小明' }, (msg) => {
    proxyLog.value = msg
  })
}
</script>

<style scoped lang="scss">
.desc {
  color: #606266;
  margin-bottom: 16px;
  line-height: 1.6;
}

.lead {
  margin-bottom: 16px;
}

.demo-card {
  margin-bottom: 16px;
}

.steps {
  margin: 0;
  padding-left: 20px;
  color: #303133;
  line-height: 1.8;
}

.hint {
  margin: 0 0 12px;
  color: #909399;
  font-size: 13px;
  line-height: 1.6;
}

.result {
  margin: 12px 0 0;
  color: #303133;
}
</style>
