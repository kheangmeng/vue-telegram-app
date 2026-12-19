<script setup lang="ts">
import { publicAssetUrl } from '../utils/assets'

defineProps<{
  visible: boolean
}>()
</script>

<template>
  <Transition name="splash-fade">
    <div
      v-if="visible"
      role="status"
      aria-live="polite"
      aria-label="Loading laCaafee"
      class="fixed inset-0 z-50 flex flex-col items-center justify-center gap-gutter-lg bg-light-surface text-light-on-surface select-none"
    >
      <div class="relative flex items-center justify-center">
        <span
          aria-hidden="true"
          class="absolute inset-0 rounded-full border-2 border-light-primary/25 animate-ping"
        />
        <div
          class="relative w-[88px] h-[88px] rounded-full p-1 border-2 border-light-outline-variant bg-light-surface-container-lowest shadow-lg flex items-center justify-center"
        >
          <img
            :src="publicAssetUrl('Honey Oat Latte.jpg')"
            alt="laCaafee emblem"
            class="w-full h-full rounded-full object-cover"
          />
        </div>
      </div>

      <div class="flex flex-col items-center text-center gap-gutter-xs">
        <span class="font-title text-headline-md text-light-primary tracking-tight">laCaafee</span>
        <span class="font-body text-body-sm text-light-on-surface-variant"
          >Roastery &amp; Bakehouse</span
        >
      </div>
    </div>
  </Transition>
</template>

<style scoped>
.splash-fade-leave-active {
  transition: opacity 220ms cubic-bezier(0.2, 0, 0, 1);
}

.splash-fade-leave-to {
  opacity: 0;
}

@media (prefers-reduced-motion: reduce) {
  .splash-fade-leave-active {
    transition-duration: 0.01ms;
  }
}
</style>
