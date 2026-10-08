<template>
  <div class="page">
    <h1>自定义指令</h1>
    <p class="desc">
      本页对应知识点：Vue 3 Custom Directives。访问路径
      <code>/demo/directive</code>
      。全局指令完整说明见
      <code>src/directives/README.md</code>。
    </p>

    <el-row :gutter="16">
      <el-col :xs="24" :md="12">
        <el-card shadow="hover" class="demo-card">
          <template #header>v-copy：复制固定 / 动态文本</template>
          <el-space wrap>
            <el-button type="primary" v-copy="'Vue 3 全家桶'">复制固定文案</el-button>
            <el-button v-copy="inviteCode">复制邀请码 {{ inviteCode }}</el-button>
          </el-space>
        </el-card>
      </el-col>

      <el-col :xs="24" :md="12">
        <el-card shadow="hover" class="demo-card">
          <template #header>v-copy：复制输入框内容</template>
          <el-input v-model="customText" placeholder="输入后点按钮复制">
            <template #append>
              <el-button v-copy="customText">复制</el-button>
            </template>
          </el-input>
        </el-card>
      </el-col>

      <el-col :xs="24" :md="12">
        <el-card shadow="hover" class="demo-card">
          <template #header>v-copy：复制元素自身文字</template>
          <p class="copy-text" v-copy>点击这段文字即可复制</p>
        </el-card>
      </el-col>

      <el-col :xs="24" :md="12">
        <el-card shadow="hover" class="demo-card">
          <template #header>v-copy：双击复制 / 自定义回调</template>
          <p class="copy-text" v-copy.dblclick="'SECRET-TOKEN'">双击这里复制口令</p>
          <el-button class="mt" v-copy="copyOptions">静默复制并弹窗</el-button>
        </el-card>
      </el-col>

      <el-col :xs="24" :md="12">
        <el-card shadow="hover" class="demo-card">
          <template #header>局部指令 v-focus</template>
          <p class="hint">进入页面后自动聚焦；点按钮会再次聚焦输入框。</p>
          <el-input ref="keywordRef" v-focus v-model="keyword" placeholder="自动聚焦" />
          <el-button class="mt" @click="focusAgain">再次聚焦</el-button>
        </el-card>
      </el-col>
    </el-row>
  </div>
</template>

<script setup>
import { nextTick, reactive, ref } from 'vue'
import { ElMessageBox } from 'element-plus'
import 'element-plus/es/components/message-box/style/css'

const vFocus = {
  mounted(el) {
    const input = el.tagName === 'INPUT' ? el : el.querySelector('input')
    input?.focus()
  }
}

const inviteCode = ref('VIP-2026')
const customText = ref('https://vuejs.org')
const keyword = ref('')
const keywordRef = ref()

const copyOptions = reactive({
  text: 'https://vuejs.org',
  silent: true,
  success(text) {
    ElMessageBox.alert(`已复制：${text}`, '复制成功')
  }
})

function focusAgain() {
  const root = keywordRef.value?.$el ?? keywordRef.value
  const input = root?.tagName === 'INPUT' ? root : root?.querySelector?.('input')
  nextTick(() => input?.focus())
}
</script>

<style scoped lang="scss">
.desc {
  color: #606266;
  margin-bottom: 16px;
}

.demo-card {
  margin-bottom: 16px;
  min-height: 140px;
}

.copy-text {
  margin: 0;
  color: #409eff;
  cursor: pointer;
  user-select: none;
}

.hint {
  margin: 0 0 12px;
  color: #909399;
  font-size: 13px;
}

.mt {
  margin-top: 12px;
}
</style>
