<template>
  <div class="page">
    <h1>DIFF 算法</h1>
    <p class="desc">
      本页对应知识点：Vue 3 Virtual DOM DIFF。访问路径
      <code>/demo/diff</code>。
    </p>

    <el-alert
      class="lead"
      type="success"
      :closable="false"
      title="核心就一句：对比新旧两棵虚拟 DOM，算出最小改动，再打到真实 DOM 上。Vue 不会每次都拆掉整棵树重建。"
    />

    <el-row :gutter="16">
      <el-col :span="24">
        <el-card shadow="hover" class="demo-card">
          <template #header>五条核心原则</template>
          <ol class="steps">
            <li>
              <strong>只比同一层。</strong>
              父节点对父节点、兄弟对兄弟，不会跑到另一棵子树里找「长得像」的节点。
              所以模板结构尽量稳定，乱改层级会直接拆掉重建。
            </li>
            <li>
              <strong>类型不同就整段替换。</strong>
              <code>div</code> 换成 <code>p</code>、普通标签换成组件，旧节点
              <code>unmount</code>，新节点 <code>mount</code>。不会在不同类型上硬 patch。
            </li>
            <li>
              <strong>类型相同就复用 DOM。</strong>
              标签 / 组件一样，真实 DOM 留下，只更新变了的 props、class、文本和子节点。
              这是性能的主要来源。
            </li>
            <li>
              <strong>列表靠 key 认人。</strong>
              key 是节点身份证。相同 key + 相同类型，才认为是同一个节点，才能移动复用。
              用 <code>index</code> 当 key，插入 / 删除时身份会错位。
            </li>
            <li>
              <strong>能不动就不动。</strong>
              Vue 3 列表不是老式双端全比。先对齐头尾相同的节点，剩下的用 key 建映射；
              中间乱序再算最长递增子序列（LIS），已经相对有序的节点不搬，只 move 真正乱了的。
            </li>
          </ol>
        </el-card>
      </el-col>

      <el-col :xs="24" :md="12">
        <el-card shadow="hover" class="demo-card">
          <template #header>Vue 3 列表 DIFF 流程</template>
          <ol class="steps">
            <li>从头开始，能复用就一直往下走。</li>
            <li>从尾开始，能复用就一直往前走。</li>
            <li>旧的走完了 → 剩下的全是新增，mount。</li>
            <li>新的走完了 → 剩下的全是删除，unmount。</li>
            <li>
              两边都剩 → 用 key 建映射，能复用就 patch；再算 LIS，不在序列里的节点才 move。
            </li>
          </ol>
        </el-card>
      </el-col>

      <el-col :xs="24" :md="12">
        <el-card shadow="hover" class="demo-card">
          <template #header>走一遍：A B C D → A D B C</template>
          <ol class="steps">
            <li>头：<code>A</code> 一样，复用，指针后移。</li>
            <li>尾：旧是 <code>D</code>、新是 <code>C</code>，对不上，停止。</li>
            <li>中间剩下旧 <code>B C D</code>、新 <code>D B C</code>。</li>
            <li>用 key 找到它们都还在，内容能 patch 就 patch，不卸载重建。</li>
            <li>LIS 认为 <code>B C</code> 相对顺序没变，只把 <code>D</code> 挪到 <code>B</code> 前面。</li>
          </ol>
        </el-card>
      </el-col>

      <el-col :span="24">
        <el-card shadow="hover" class="demo-card">
          <template #header>编译期还会少比很多节点</template>
          <p class="hint">
            Vue 3 不是每个 vnode 都全量比。编译器会给动态点打
            <code>PatchFlag</code>：静态节点提升、静态属性跳过、只更新绑定过的 class / 文本。
            DIFF 时没打标的部分直接略过。
          </p>
        </el-card>
      </el-col>

      <el-col :span="24">
        <el-card shadow="hover" class="demo-card">
          <template #header>例子：看 key 如何影响复用</template>
          <p class="hint">
            每个色块颜色在组件创建时定死。复用实例则颜色不变；拆掉重建则颜色会变。
            用 <code>id</code> 当 key 时，前面插入只新建一项；用 <code>index</code> 当 key 时，后面几项会被误认成「同一个位置的更新」，颜色跟着下标走。
          </p>
          <el-space wrap class="ops">
            <el-radio-group v-model="keyMode">
              <el-radio-button value="id">key = id</el-radio-button>
              <el-radio-button value="index">key = index</el-radio-button>
            </el-radio-group>
            <el-button type="primary" @click="prepend">前面插入</el-button>
            <el-button @click="append">后面追加</el-button>
            <el-button @click="shuffle">打乱</el-button>
            <el-button @click="removeFirst">删第一项</el-button>
            <el-button @click="reset">重置</el-button>
          </el-space>
          <div class="list">
            <ListItem
              v-for="(item, index) in list"
              :key="keyMode === 'id' ? item.id : index"
              :item="item"
            />
          </div>
        </el-card>
      </el-col>
    </el-row>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import ListItem from './diff/ListItem.vue'

const names = ['甲', '乙', '丙', '丁', '戊', '己']
let seed = 3

function createList() {
  return [
    { id: 1, name: '甲' },
    { id: 2, name: '乙' },
    { id: 3, name: '丙' }
  ]
}

const keyMode = ref('id')
const list = ref(createList())

function prepend() {
  seed += 1
  list.value.unshift({ id: seed, name: names[seed % names.length] })
}

function append() {
  seed += 1
  list.value.push({ id: seed, name: names[seed % names.length] })
}

function shuffle() {
  const next = [...list.value]
  for (let i = next.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[next[i], next[j]] = [next[j], next[i]]
  }
  list.value = next
}

function removeFirst() {
  list.value.shift()
}

function reset() {
  seed = 3
  list.value = createList()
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

.ops {
  margin-bottom: 12px;
}

.list {
  max-width: 520px;
}
</style>
