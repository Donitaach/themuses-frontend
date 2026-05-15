import { createApp } from 'vue'
import { createPinia } from 'pinia'

import App from './App.vue'
import './assets/main.css'
import router from './router'

/**
 * auth store
 */
import { useAuthStore } from '@/stores/auth'

/**
 * create app
 */
const app = createApp(App)

/**
 * pinia
 */
const pinia = createPinia()

/**
 * use pinia
 */
app.use(pinia)

/**
 * router
 */
app.use(router)

/**
 * auth store
 */
const auth = useAuthStore()

/**
 * kalau token ada
 * ambil profile user
 */
if (auth.token) {

  auth.getProfile()
}

/**
 * mount app
 */
app.mount('#app')

