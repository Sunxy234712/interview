<template>
  <div class="page">
    <h1>Vuex 示例</h1>
    <p class="desc">使用 namespaced 模块管理计数器状态。</p>

    <el-card>
      <div class="count">{{ count }}</div>
      <p>当前是{{ isEven ? '偶数' : '奇数' }}</p>
      <el-button-group>
        <el-button type="primary" @click="increment">+1</el-button>
        <el-button @click="decrement">-1</el-button>
        <el-button :loading="loading" @click="handleAsync">异步 +1</el-button>
        <el-button type="danger" plain @click="reset">重置</el-button>
      </el-button-group>
    </el-card>
  </div>
</template>

<script>
import { mapGetters, mapActions } from 'vuex'

export default {
  name: 'StoreDemo',
  data() {
    return {
      loading: false
    }
  },
  computed: {
    ...mapGetters('counter', ['count', 'isEven'])
  },
  methods: {
    ...mapActions('counter', ['increment', 'decrement', 'reset', 'incrementAsync']),
    async handleAsync() {
      this.loading = true
      try {
        await this.incrementAsync()
      } finally {
        this.loading = false
      }
    }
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
