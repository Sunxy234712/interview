function walk(obj, log) {
  Object.keys(obj).forEach((key) => {
    defineReactive(obj, key, obj[key], log)
  })
}

export function observeByDefineProperty(obj, log) {
  if (!obj || typeof obj !== 'object') return obj
  walk(obj, log)
  return obj
}

function defineReactive(obj, key, val, log) {
  if (val && typeof val === 'object') {
    walk(val, log)
  }

  Object.defineProperty(obj, key, {
    enumerable: true,
    configurable: true,
    get() {
      return val
    },
    set(next) {
      if (next === val) return
      val = next
      if (next && typeof next === 'object') {
        walk(next, log)
      }
      log(`defineProperty：改了已有属性 ${key}`)
    }
  })
}

export function observeByProxy(obj, log) {
  return new Proxy(obj, {
    get(target, key, receiver) {
      const value = Reflect.get(target, key, receiver)
      if (value && typeof value === 'object') {
        return observeByProxy(value, log)
      }
      return value
    },
    set(target, key, value, receiver) {
      const ok = Reflect.set(target, key, value, receiver)
      log(`Proxy：拦截到 set ${String(key)}`)
      return ok
    },
    deleteProperty(target, key) {
      const ok = Reflect.deleteProperty(target, key)
      log(`Proxy：拦截到 delete ${String(key)}`)
      return ok
    }
  })
}
