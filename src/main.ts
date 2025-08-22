import { createApp } from 'vue'
import { createPinia } from 'pinia'
import './style.css'
import App from './App.vue'
import router from '@/router/router.ts'
import i18n from '@/i18n.ts'

const pinia = createPinia()

const app = createApp(App)

app.use(pinia)
    .use(i18n)
    .use(router)
app.mount('#app')
