<template>
  <!-- <main class="container">
    <header class="card">
      <h1>Welcome, {{ user?.first_name || 'Guest' }}!</h1>
      <p class="subtitle">Theme: <strong>{{ colorScheme }}</strong></p>
      <p v-if="user?.username" class="badge">@{{ user.username }}</p>
    </header>

    <section class="card">
      <h2>Counter Demo</h2>
      <p class="count">{{ count }}</p>
      <div class="actions">
        <button class="btn" @click="increment">+1 Increment</button>
        <button class="btn secondary" @click="reset">Reset</button>
      </div>
    </section>
  </main> -->
  <RouterView></RouterView>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'
// import { useTelegram } from './composables/useTelegram'

// const { user, colorScheme, showMainButton, hideMainButton, triggerHaptic, showAlert } =
//   useTelegram()

// const count = ref(0)

// const increment = () => {
//   count.value++
//   triggerHaptic('light')
// }

// const reset = () => {
//   count.value = 0
//   triggerHaptic('medium')
// }

// const handleMainButtonClick = () => {
//   triggerHaptic('heavy')
//   void showAlert(`Submitted count: ${count.value}`)
// }

// onMounted(() => {
//   showMainButton('Submit Count', handleMainButtonClick)
// })

// onUnmounted(() => {
//   hideMainButton(handleMainButtonClick)
// })
</script>

<style>
:root {
  --bg-color: var(--tg-theme-bg-color, #ffffff);
  --secondary-bg: var(--tg-theme-secondary-bg-color, #f4f4f5);
  --text-color: var(--tg-theme-text-color, #111827);
  --hint-color: var(--tg-theme-hint-color, #6b7280);
  --button-color: var(--tg-theme-button-color, #2481cc);
  --button-text: var(--tg-theme-button-text-color, #ffffff);
}

body {
  margin: 0;
  padding: 0;
  background-color: var(--bg-color);
  color: var(--text-color);
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
}

.container {
  padding: 16px;
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.card {
  background-color: var(--secondary-bg);
  border-radius: 12px;
  padding: 16px;
}

h1,
h2 {
  margin: 0 0 8px 0;
  font-size: 1.25rem;
}

.subtitle {
  margin: 0;
  color: var(--hint-color);
  font-size: 0.9rem;
}

.badge {
  display: inline-block;
  margin-top: 8px;
  padding: 4px 10px;
  border-radius: 999px;
  background-color: var(--button-color);
  color: var(--button-text);
  font-size: 0.8rem;
}

.count {
  font-size: 2.5rem;
  font-weight: 700;
  margin: 12px 0;
}

.actions {
  display: flex;
  gap: 10px;
}

.btn {
  flex: 1;
  padding: 10px 14px;
  border: none;
  border-radius: 8px;
  background-color: var(--button-color);
  color: var(--button-text);
  font-weight: 600;
  cursor: pointer;
}

.btn.secondary {
  opacity: 0.8;
}
</style>
