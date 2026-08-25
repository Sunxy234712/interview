import Vue from 'vue'
import Vuex from 'vuex'
import app from './modules/app'
import counter from './modules/counter'

Vue.use(Vuex)

export default new Vuex.Store({
  modules: {
    app,
    counter
  }
})
