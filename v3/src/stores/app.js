import { defineStore } from 'pinia'

export const useAppStore = defineStore('app', {
  state: () => ({
    title: import.meta.env.VITE_APP_TITLE || 'Vue 3 全家桶'
  }),
  getters: {
    appTitle: (state) => state.title
  },
  actions: {
    updateTitle(title) {
      this.title = title
    }
  }
})
