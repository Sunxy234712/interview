# v-copy 复制文本指令

点击（或双击）元素，把指定文本写入剪贴板。默认用 Element Plus 的 `ElMessage` 提示结果。

已在 `main.js` 中全局注册，任意组件可直接使用，无需再 import。

## 基础用法

绑定字符串或变量，点击后复制该内容：

```vue
<template>
  <el-button v-copy="'Vue 3 全家桶'">复制固定文案</el-button>
  <el-button v-copy="inviteCode">复制邀请码</el-button>
</template>

<script setup>
import { ref } from 'vue'

const inviteCode = ref('VIP-2026')
</script>
```

## 复制元素自身内容

不传值时，会复制元素的文本（`input` / `textarea` 则复制 `value`）：

```vue
<span v-copy>这段文字点击即可复制</span>
<el-input v-copy v-model="keyword" />
```

## 对象配置

需要自定义回调或关闭默认提示时，传入对象：

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `text` | `string` | 要复制的内容 |
| `success` | `(text: string) => void` | 复制成功回调 |
| `error` | `(error: Error) => void` | 复制失败回调 |
| `silent` | `boolean` | 为 `true` 时不弹出 Message |
| `successMessage` | `string` | 成功提示文案，默认「复制成功」 |
| `errorMessage` | `string` | 失败提示文案，默认「复制失败」 |

```vue
<template>
  <el-button v-copy="copyOptions">自定义回调</el-button>
</template>

<script setup>
import { ElMessageBox } from 'element-plus'

const copyOptions = {
  text: 'https://example.com',
  successMessage: '链接已复制',
  success(text) {
    ElMessageBox.alert(`已复制：${text}`, '提示')
  },
  error() {
    console.error('复制失败')
  }
}
</script>
```

## 修饰符

| 修饰符 | 说明 |
| --- | --- |
| 无（默认） | 单击复制 |
| `.dblclick` | 双击复制 |

```vue
<p v-copy.dblclick="secret">双击这段文字复制口令</p>
```

## 原生事件

复制完成后会在当前元素上派发自定义事件，可直接监听：

```vue
<el-button
  v-copy="inviteCode"
  @copy-success="onCopied"
  @copy-error="onFailed"
>
  复制
</el-button>
```

`copy-success` 的 `event.detail` 是复制的文本；`copy-error` 的 `event.detail` 是错误对象。

## 空内容

若最终得到的文本为空，不会写入剪贴板，并提示「没有可复制的内容」。

## 兼容说明

1. 优先使用 `navigator.clipboard.writeText`（需 HTTPS 或 localhost）。
2. 不可用时降级为 `document.execCommand('copy')`。
3. 指令卸载时会移除事件监听，避免内存泄漏。
