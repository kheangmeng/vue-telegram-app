<template>
  <Toaster position="top-center" theme="system" richColors />
  <AppLoadingScreen :visible="!isAppReady" />

  <div class="relative min-h-dvh overflow-x-hidden bg-light-surface">
    <RouterView v-slot="{ Component, route }">
      <Transition :name="transitionName" @before-enter="handlePageBeforeEnter">
        <component :is="Component" :key="route.fullPath" />
      </Transition>
    </RouterView>
  </div>
</template>

<script setup lang="ts">
import { useRouter } from 'vue-router'
import { Toaster } from 'vue-sonner'
import 'vue-sonner/style.css'
import AppLoadingScreen from './components/AppLoadingScreen.vue'
import { useAppReady } from './composables/useAppReady'
import { useNavigationDirection } from './composables/useNavigationDirection'

const router = useRouter()
const { isAppReady } = useAppReady(router)
const { transitionName } = useNavigationDirection(router)

const handlePageBeforeEnter = () => {
  if (typeof window !== 'undefined') {
    window.scrollTo({ top: 0, left: 0 })
  }
}
</script>

<style>
.page-forward-enter-active,
.page-forward-leave-active,
.page-back-enter-active,
.page-back-leave-active {
  transition:
    transform 300ms cubic-bezier(0.2, 0, 0, 1),
    opacity 300ms cubic-bezier(0.2, 0, 0, 1);
  will-change: transform, opacity;
}

.page-forward-enter-active {
  position: relative;
  z-index: 20;
  min-height: 100dvh;
  background-color: var(--tg-theme-bg-color, #fff9ef);
  box-shadow: -8px 0 24px rgba(29, 27, 22, 0.12);
}

.page-forward-leave-active {
  position: fixed;
  inset: 0;
  width: 100%;
  z-index: 10;
  pointer-events: none;
  overflow: hidden;
}

.page-forward-enter-from {
  transform: translateX(100%);
}

.page-forward-leave-to {
  transform: translateX(-24%);
  opacity: 0.85;
}

.page-back-enter-active {
  position: relative;
  z-index: 10;
  min-height: 100dvh;
  background-color: var(--tg-theme-bg-color, #fff9ef);
}

.page-back-leave-active {
  position: fixed;
  inset: 0;
  width: 100%;
  z-index: 20;
  pointer-events: none;
  overflow: hidden;
  background-color: var(--tg-theme-bg-color, #fff9ef);
  box-shadow: -8px 0 24px rgba(29, 27, 22, 0.12);
}

.page-back-enter-from {
  transform: translateX(-24%);
  opacity: 0.85;
}

.page-back-leave-to {
  transform: translateX(100%);
}

@media (prefers-reduced-motion: reduce) {
  .page-forward-enter-active,
  .page-forward-leave-active,
  .page-back-enter-active,
  .page-back-leave-active {
    transition-duration: 0.01ms;
  }

  .page-forward-enter-from,
  .page-forward-leave-to,
  .page-back-enter-from,
  .page-back-leave-to {
    transform: none;
  }
}
</style>
