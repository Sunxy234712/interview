import { defineStore } from 'pinia'

export const useCounterStore = defineStore('counter', {
  state: () => ({
    count: 0
  }),
  getters: {
    isEven: (state) => state.count % 2 === 0
  },
  actions: {
    increment() {
      this.count += 1
    },
    decrement() {
      this.count -= 1
    },
    reset() {
      this.count = 0
    },
    incrementAsync() {
      return new Promise((resolve) => {
        setTimeout(() => {
          this.count += 1
          resolve()
        }, 500)
      })
    }
  }
})
