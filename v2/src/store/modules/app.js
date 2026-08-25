const state = {
  title: import.meta.env.VITE_APP_TITLE || 'Vue 2 全家桶'
}

const getters = {
  appTitle: (state) => state.title
}

const mutations = {
  SET_TITLE(state, title) {
    state.title = title
  }
}

const actions = {
  updateTitle({ commit }, title) {
    commit('SET_TITLE', title)
  }
}

export default {
  namespaced: true,
  state,
  getters,
  mutations,
  actions
}
