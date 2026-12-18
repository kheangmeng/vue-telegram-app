<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted } from 'vue'
import { useTelegram, useFullscreenToggle } from '../composables/useTelegram'
import { useNativeQrScanner } from '../composables/useNativeQrScanner'
import { publicAssetUrl } from '../utils/assets'

const {
  user,
  isVerticalSwipeEnabled,
  confirmAndCloseWebApp,
  enableVerticalSwipes,
  disableVerticalSwipes,
  colorScheme,
  showSettingsButton,
  hideSettingsButton,
  triggerHaptic,
  triggerHapticNotify,
  triggerHapticSelect,
  showAlert,
  enableFullScreen,
  exitFullScreen,
} = useTelegram()
const { isSupported, isScanning, scannedValue, errorMessage, scanQrCode, clearResult } =
  useNativeQrScanner()
const { isFullscreen, canToggleFullscreen, isToggling, toggleFullScreen } = useFullscreenToggle()

const isSettingsOpen = ref(false)

const handleSettingsClick = () => {
  triggerHaptic('light')
  isSettingsOpen.value = true
}

onMounted(() => {
  showSettingsButton(handleSettingsClick)
})

onUnmounted(() => {
  hideSettingsButton(handleSettingsClick)
})
const handleScanQrCode = async () => {
  triggerHaptic('medium')
  try {
    const result = await scanQrCode()
    if (result) {
      showAlert(`Scanned QR Code: ${result}`)
    } else {
      showAlert('No QR code detected.')
    }
  } catch (error) {
    showAlert(`Error scanning QR code: ${error}`)
  }
}

const toggleSwipe = () => {
  triggerHaptic('light')
  if (isVerticalSwipeEnabled) {
    disableVerticalSwipes()
  } else {
    enableVerticalSwipes()
  }
}

const handleClose = async () => {
  triggerHaptic('medium')
  await confirmAndCloseWebApp({
    title: 'Leave Mini App?',
    message: 'Are you sure you want to close this Mini App?',
    confirmText: 'Yes, Close',
    cancelText: 'Cancel',
  })
}
</script>

<template>
  <main>
    <body class="bg-light-surface text-light-on-surface font-body antialiased">
      <div
        class="min-h-[884px] w-full max-w-md mx-auto bg-light-surface flex flex-col gap-5 pb-28"
        data-stitch-vh="min-h-[884px]===min-h-screen"
      >
        <header
          class="sticky top-0 z-20 bg-light-surface border-b border-light-outline-variant px-page-margin py-gutter-md flex items-center justify-between gap-gutter-md"
        >
          <div class="flex items-center gap-gutter-md min-w-0">
            <img
              :src="publicAssetUrl('Honey Oat Latte.jpg')"
              alt="laCaafee emblem"
              class="w-10 h-10 rounded-full object-cover border border-light-outline-variant shrink-0"
            />
            <div class="flex flex-col min-w-0">
              <span
                data-design-text-token="title-lg"
                class="font-title text-title-lg text-light-on-surface leading-tight"
                >laCaafee</span
              >
              <span
                id="table-status-text"
                data-design-text-token="body-sm"
                class="font-body text-body-sm text-light-on-surface-variant"
                >Roastery &amp; Bakehouse</span
              >
            </div>
          </div>
          <router-link to="/profile" class="flex items-center justify-center shrink-0">
            <img
              v-if="user?.photo_url"
              :src="user?.photo_url"
              :alt="user?.username"
              class="flex items-center justify-center text-light-on-surface-variant text-3xl w-10 h-10 rounded-full object-cover border border-light-outline-variant"
            />
            <div
              v-else
              alt="user profile"
              class="flex items-center justify-center text-light-on-surface-variant text-3xl w-10 h-10 rounded-full object-cover border border-light-outline-variant"
            >
              {{ user?.first_name?.[0] }} {{ user?.last_name?.[0] }}
            </div>
          </router-link>
          <!-- <button
            id="header-scan-btn"
            data-component-id="chip-with-icon"
            data-component-type="chip"
            data-component-variant="with-icon"
            type="button"
            :disabled="!isSupported"
            class="inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-sm rounded-full disabled:bg-slate-200 bg-light-surface-container-lowest border disabled:border-slate-300 border-light-outline-variant disabled:text-slate-500 text-light-primary hover:bg-light-surface-variant font-label transition-colors duration-state-change ease-state-change shrink-0"
            @click="handleScanQrCode"
          >
            <span class="material-symbols-outlined text-title-md" aria-hidden="true"
              >qr_code_scanner</span
            >
            <span
              id="header-scan-label"
              data-design-text-token="label-md"
              class="text-label-md font-label"
              >Scan Table</span
            >
          </button> -->
        </header>

        <div
          class="flex flex-col items-center justify-center gap-gutter-md px-page-margin py-gutter-lg"
        >
          <header>
            <h1 class="text-light-on-surface">Welcome, {{ user?.last_name || 'Guest' }}!</h1>
            <p class="text-light-on-surface">You can order from here</p>
            <h3 class="text-light-on-surface">
              Table: <span class="font-bold">{{ scannedValue || 'None' }}</span>
            </h3>
          </header>
          <router-link to="/list" @click="triggerHaptic('light')">
            <button
              type="button"
              class="inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-sm rounded-full bg-light-surface-container-lowest border border-light-outline-variant text-light-primary hover:bg-light-surface-variant font-label transition-colors duration-state-change ease-state-change shrink-0"
            >
              <span class="material-symbols-outlined text-title-md" aria-hidden="true">list</span>
              <span
                id="header-scan-label"
                data-design-text-token="label-md"
                class="text-label-md font-label"
                >Menu List</span
              >
            </button>
          </router-link>
          <!-- <button
            type="button"
            class="inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-sm rounded-full bg-light-surface-container-lowest border border-light-outline-variant text-light-primary hover:bg-light-surface-variant font-label transition-colors duration-state-change ease-state-change shrink-0"
            @click="triggerHaptic('rigid')"
          >
            rigid
          </button>
          <button
            type="button"
            class="inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-sm rounded-full bg-light-surface-container-lowest border border-light-outline-variant text-light-primary hover:bg-light-surface-variant font-label transition-colors duration-state-change ease-state-change shrink-0"
            @click="triggerHaptic('soft')"
          >
            soft
          </button>
          <button
            type="button"
            class="inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-sm rounded-full bg-light-surface-container-lowest border border-light-outline-variant text-light-primary hover:bg-light-surface-variant font-label transition-colors duration-state-change ease-state-change shrink-0"
            @click="triggerHapticNotify('error')"
          >
            error
          </button>
          <button
            type="button"
            class="inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-sm rounded-full bg-light-surface-container-lowest border border-light-outline-variant text-light-primary hover:bg-light-surface-variant font-label transition-colors duration-state-change ease-state-change shrink-0"
            @click="triggerHapticNotify('success')"
          >
            success
          </button>
          <button
            type="button"
            class="inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-sm rounded-full bg-light-surface-container-lowest border border-light-outline-variant text-light-primary hover:bg-light-surface-variant font-label transition-colors duration-state-change ease-state-change shrink-0"
            @click="triggerHapticNotify('warning')"
          >
            warning
          </button>
          <button
            type="button"
            class="inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-sm rounded-full bg-light-surface-container-lowest border border-light-outline-variant text-light-primary hover:bg-light-surface-variant font-label transition-colors duration-state-change ease-state-change shrink-0"
            @click="triggerHapticSelect()"
          >
            triggerHapticSelect
          </button> -->
          <!-- <button
            type="button"
            class="inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-sm rounded-full bg-light-surface-container-lowest border border-light-outline-variant text-light-primary hover:bg-light-surface-variant font-label transition-colors duration-state-change ease-state-change shrink-0"
            @click="handleClose"
          >
            <span class="material-symbols-outlined text-title-md" aria-hidden="true">list</span>
            <span
              id="header-scan-label"
              data-design-text-token="label-md"
              class="text-label-md font-label"
              >Close Mini App</span
            >
          </button>
          <button
            type="button"
            class="inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-sm rounded-full bg-light-surface-container-lowest border border-light-outline-variant text-light-primary hover:bg-light-surface-variant font-label transition-colors duration-state-change ease-state-change shrink-0"
            @click="toggleSwipe"
          >
            <span class="material-symbols-outlined text-title-md" aria-hidden="true">list</span>
            <span
              id="header-scan-label"
              data-design-text-token="label-md"
              class="text-label-md font-label"
            >
              {{ isVerticalSwipeEnabled ? 'Allow Vertical Swipe' : 'Lock Vertical Swipe' }}
            </span>
          </button>
          <button
            type="button"
            class="inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-sm rounded-full bg-light-surface-container-lowest border border-light-outline-variant text-light-primary hover:bg-light-surface-variant font-label transition-colors duration-state-change ease-state-change shrink-0"
            @click="enableFullScreen"
          >
            <span class="material-symbols-outlined text-title-md" aria-hidden="true">list</span>
            <span
              id="header-scan-label"
              data-design-text-token="label-md"
              class="text-label-md font-label"
              >Enable Full screen</span
            >
          </button>

          <button
            type="button"
            class="inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-sm rounded-full bg-light-surface-container-lowest border border-light-outline-variant text-light-primary hover:bg-light-surface-variant font-label transition-colors duration-state-change ease-state-change shrink-0"
            @click="exitFullScreen"
          >
            <span class="material-symbols-outlined text-title-md" aria-hidden="true">list</span>
            <span
              id="header-scan-label"
              data-design-text-token="label-md"
              class="text-label-md font-label"
              >Exit Full screen</span
            >
          </button>
          <button
            type="button"
            class="fullscreen-btn"
            :aria-pressed="Boolean(isFullscreen)"
            :disabled="isToggling || !canToggleFullscreen"
            @click="toggleFullScreen"
          >
            {{ isToggling ? 'Updating...' : isFullscreen ? 'Exit Fullscreen' : 'Enter Fullscreen' }}
          </button> -->
        </div>
      </div>
      <div class="flex items-center gap-2 fixed bottom-gutter-lg right-gutter-lg z-30">
        <button
          v-if="isFullscreen"
          data-component-id="button-with-icon"
          data-component-type="button"
          data-component-variant="with-icon"
          type="button"
          class="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-gutter-md rounded-full bg-light-primary text-light-on-primary font-label shadow-lg hover:bg-light-primary-container active:scale-95 transition-colors duration-state-change ease-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
          @click="toggleFullScreen"
        >
          <span class="material-symbols-outlined text-title-lg" aria-hidden="true">
            fullscreen_exit
          </span>
          <span data-design-text-token="label-lg" class="text-label-lg font-label">
            Exit Fullscreen
          </span>
        </button>
        <button
          data-component-id="button-with-icon"
          data-component-type="button"
          data-component-variant="with-icon"
          type="button"
          class="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-gutter-md rounded-full bg-light-primary text-light-on-primary font-label shadow-lg hover:bg-light-primary-container active:scale-95 transition-colors duration-state-change ease-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
          @click="handleScanQrCode"
        >
          <span class="material-symbols-outlined text-title-lg" aria-hidden="true">
            qr_code_scanner
          </span>
          <span data-design-text-token="label-lg" class="text-label-lg font-label"
            >Scan table QR</span
          >
        </button>
      </div>
    </body>
  </main>
</template>
