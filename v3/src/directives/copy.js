import { ElMessage } from 'element-plus'
import 'element-plus/es/components/message/style/css'

function resolveConfig(el, value) {
  if (value && typeof value === 'object' && !Array.isArray(value)) {
    return {
      text: value.text != null ? String(value.text) : '',
      success: value.success,
      error: value.error,
      silent: Boolean(value.silent),
      successMessage: value.successMessage || '复制成功',
      errorMessage: value.errorMessage || '复制失败'
    }
  }

  if (value != null && value !== '') {
    return {
      text: String(value),
      silent: false,
      successMessage: '复制成功',
      errorMessage: '复制失败'
    }
  }

  const fallback =
    el instanceof HTMLInputElement || el instanceof HTMLTextAreaElement
      ? el.value
      : el.innerText

  return {
    text: (fallback || '').trim(),
    silent: false,
    successMessage: '复制成功',
    errorMessage: '复制失败'
  }
}

function copyByExecCommand(text) {
  const textarea = document.createElement('textarea')
  textarea.value = text
  textarea.setAttribute('readonly', '')
  textarea.style.cssText = 'position:fixed;top:0;left:-9999px;opacity:0;'
  document.body.appendChild(textarea)
  textarea.focus()
  textarea.select()
  textarea.setSelectionRange(0, text.length)

  let ok = false
  try {
    ok = document.execCommand('copy')
  } finally {
    document.body.removeChild(textarea)
  }

  if (!ok) {
    throw new Error('execCommand copy failed')
  }
}

export async function copyToClipboard(text) {
  const content = String(text ?? '')

  if (navigator.clipboard?.writeText && window.isSecureContext) {
    try {
      await navigator.clipboard.writeText(content)
      return
    } catch {
      // 权限被拒或 API 异常时走降级方案
    }
  }

  copyByExecCommand(content)
}

function bindCopy(el, binding) {
  unbindCopy(el)

  const eventName = binding.modifiers.dblclick ? 'dblclick' : 'click'

  const handler = async () => {
    const config = resolveConfig(el, el.__copyValue)
    const text = config.text

    if (!text) {
      ElMessage.warning('没有可复制的内容')
      return
    }

    try {
      await copyToClipboard(text)
      if (!config.silent) {
        ElMessage.success(config.successMessage)
      }
      config.success?.(text)
      el.dispatchEvent(new CustomEvent('copy-success', { detail: text, bubbles: true }))
    } catch (error) {
      if (!config.silent) {
        ElMessage.error(config.errorMessage)
      }
      config.error?.(error)
      el.dispatchEvent(new CustomEvent('copy-error', { detail: error, bubbles: true }))
    }
  }

  el.__copyValue = binding.value
  el.__copyEvent = eventName
  el.__copyHandler = handler
  el.addEventListener(eventName, handler)
}

function unbindCopy(el) {
  if (el.__copyEvent && el.__copyHandler) {
    el.removeEventListener(el.__copyEvent, el.__copyHandler)
  }
  delete el.__copyEvent
  delete el.__copyHandler
  delete el.__copyValue
}

const copy = {
  mounted(el, binding) {
    bindCopy(el, binding)
  },
  updated(el, binding) {
    el.__copyValue = binding.value
    const nextEvent = binding.modifiers.dblclick ? 'dblclick' : 'click'
    if (el.__copyEvent !== nextEvent) {
      bindCopy(el, binding)
    }
  },
  unmounted(el) {
    unbindCopy(el)
  }
}

export default copy
