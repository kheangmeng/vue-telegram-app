import './assets/main.css'

import { init, mockTelegramEnv } from '@tma.js/sdk-vue'
import { createApp } from 'vue'
import { createPinia } from 'pinia'

import App from './App.vue'
import router from './router'

if (import.meta.env.NODE_ENV !== 'production') {
  mockTelegramEnv({
    launchParams: {
      tgWebAppVersion: '8.0',
      tgWebAppPlatform: 'tdesktop',
      tgWebAppThemeParams: {
        bg_color: '#ffffff',
        text_color: '#000000',
        button_color: '#2481cc',
        button_text_color: '#ffffff',
      },
      tgWebAppData: new URLSearchParams([
        ['user', JSON.stringify({ id: 12345678, first_name: 'TestUser' })],
        ['hash', 'mock-hash'],
        ['signature', 'mock-signature'],
        ['auth_date', '1700000000'],
      ]),
    },
  })
}

init()

const app = createApp(App)

app.use(createPinia())
app.use(router)

app.mount('#app')
