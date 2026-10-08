<template>
  <div class="page">
    <h1>监听 Vuex / Pinia 数据变化</h1>
    <p class="desc">
      本页对应知识点：监听全局状态。访问路径
      <code>/demo/vuex-watch</code>。 本项目用的是 Pinia，没有装
      Vuex；两种写法几乎一一对应。
    </p>

    <el-alert
      class="lead"
      type="success"
      :closable="false"
      title="组件里用 watch 监听 state；需要跟 mutation / action 时，用 store.watch 或 subscribe。"
    />

    <el-row :gutter="16">
      <el-col :xs="24" :md="12">
        <el-card shadow="hover" class="demo-card">
          <template #header>Vuex 三种常见写法</template>
          <p class="hint">1. 组件里 watch 计算属性（最常用）</p>
          <pre class="code">
computed: {
  ...mapState(['count'])
},
watch: {
  count(val, oldVal) {
    console.log(val, oldVal)
  }
}</pre
          >
          <p class="hint">2. store.watch（组件外也能用，记得卸载时取消）</p>
          <pre class="code">
const unwatch = store.watch(
  (state) => state.count,
  (val) => console.log(val)
)
// unwatch()</pre
          >
          <p class="hint">
            3. subscribe / subscribeAction（跟 mutation、action）
          </p>
          <pre class="code">
store.subscribe((mutation, state) => {
  console.log(mutation.type, state)
})
store.subscribeAction((action) => {
  console.log(action.type)
})</pre
          >
        </el-card>
      </el-col>

      <el-col :xs="24" :md="12">
        <el-card shadow="hover" class="demo-card">
          <template #header>Pinia 对应写法（本项目）</template>
          <p class="hint">
            watch 必须写成函数，直接 watch(counter.count) 会丢失响应式。
          </p>
          <pre class="code">
const counter = useCounterStore()

watch(
  () => counter.count,
  (val, oldVal) => {
    console.log(val, oldVal)
  }
)

const stop = counter.$subscribe((mutation, state) => {
  console.log(mutation.type, state.count)
})
// onUnmounted(() => stop())</pre
          >
        </el-card>
      </el-col>

      <el-col :span="24">
        <el-card shadow="hover" class="demo-card">
          <template #header>例子：改 count，看 watch 和 $subscribe</template>
          <p class="hint">左边点按钮改仓库；右边是监听到的日志。</p>
          <el-row :gutter="16">
            <el-col :xs="24" :md="12">
              <div class="count">{{ counter.count }}</div>
              <p>getter isEven：{{ counter.isEven ? "偶数" : "奇数" }}</p>
              <el-button-group>
                <el-button type="primary" @click="counter.increment"
                  >+1</el-button
                >
                <el-button @click="counter.decrement">-1</el-button>
                <el-button type="danger" plain @click="counter.reset"
                  >重置 count</el-button
                >
              </el-button-group>
              <el-button class="mt" @click="clearLogs">清空日志</el-button>
            </el-col>
            <el-col :xs="24" :md="12">
              <p class="result">watch count：{{ watchLog || "还没变化" }}</p>
              <p class="result">watch isEven：{{ getterLog || "还没变化" }}</p>
              <p class="result">$subscribe：{{ subscribeLog || "还没变化" }}</p>
            </el-col>
          </el-row>
        </el-card>
      </el-col>
    </el-row>
  </div>
</template>

<script setup>
import { onUnmounted, ref, watch } from "vue";
import { useCounterStore } from "@/stores/counter";

const counter = useCounterStore();
const watchLog = ref("");
const getterLog = ref("");
const subscribeLog = ref("");

watch(
  () => counter.count,
  (val, oldVal) => {
    watchLog.value = `${oldVal} → ${val}`;
  }
);

watch(
  () => counter.isEven,
  (val) => {
    getterLog.value = val ? "变成偶数" : "变成奇数";
  }
);

const stopSubscribe = counter.$subscribe((mutation, state) => {
  subscribeLog.value = `${mutation.type}，当前 count=${state.count}`;
});

onUnmounted(() => {
  stopSubscribe();
});

function clearLogs() {
  watchLog.value = "";
  getterLog.value = "";
  subscribeLog.value = "";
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

.hint {
  margin: 12px 0 8px;
  color: #909399;
  font-size: 13px;
  line-height: 1.6;
}

.code {
  margin: 0;
  padding: 12px;
  background: #f5f7fa;
  border-radius: 6px;
  font-size: 13px;
  line-height: 1.6;
  overflow-x: auto;
  color: #303133;
}

.count {
  font-size: 40px;
  font-weight: 700;
  color: #42b883;
  line-height: 1.2;
  margin-bottom: 8px;
}

.result {
  margin: 0 0 8px;
  color: #303133;
}

.mt {
  margin-top: 12px;
}
</style>
