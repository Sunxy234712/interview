const state = {
  count: 0
}

const getters = {
  count: (state) => state.count,
  isEven: (state) => state.count % 2 === 0
}

const mutations = {
  INCREMENT(state) {
    state.count += 1
  },
  DECREMENT(state) {
    state.count -= 1
  },
  RESET(state) {
    state.count = 0
  },
  SET_COUNT(state, value) {
    state.count = value
  }
}

const actions = {
  increment({ commit }) {
    commit('INCREMENT')
  },
  decrement({ commit }) {
    commit('DECREMENT')
  },
  reset({ commit }) {
    commit('RESET')
  },
  incrementAsync({ commit }) {
    return new Promise((resolve) => {
      setTimeout(() => {
        commit('INCREMENT')
        resolve()
      }, 500)
    })
  }
}

export default {
  namespaced: true,
  state,
  getters,
  mutations,
  actions
}
