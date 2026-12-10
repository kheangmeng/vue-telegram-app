import { computed, onMounted, onUnmounted } from 'vue'
import {
  init,
  retrieveLaunchParams,
  useSignal,
  miniApp,
  viewport,
  themeParams,
  mainButton,
  hapticFeedback,
  popup,
  retrieveRawInitData,
  // mockTelegramEnv,
} from '@tma.js/sdk-vue'

let isInitialized = false

export function useTelegram() {
  if (!isInitialized) {
    // mockTelegramEnv({
    //   launchParams: {
    //     tgWebAppVersion: '8.0',
    //     tgWebAppPlatform: 'tdesktop',
    //     tgWebAppThemeParams: {
    //       bg_color: '#ffffff',
    //       text_color: '#000000',
    //       button_color: '#2481cc',
    //       button_text_color: '#ffffff',
    //     },
    //     tgWebAppData: new URLSearchParams([
    //       ['user', JSON.stringify({ id: 12345678, first_name: 'TestUser' })],
    //       ['hash', 'mock-hash'],
    //       ['auth_date', '1700000000'],
    //     ]),
    //   },
    // })
    init()
    isInitialized = true
  }

  const launchParams = retrieveLaunchParams()
  const user = computed(() => launchParams.tgWebAppData?.user ?? null)

  const isDark = useSignal(themeParams.isDark)
  const colorScheme = computed(() => (isDark.value ? 'dark' : 'light'))

  const mountModules = async () => {
    if (miniApp.mount.isAvailable() && !miniApp.isMounted()) {
      miniApp.mount()
    }
    if (miniApp.ready.isAvailable()) {
      miniApp.ready()
    }

    if (themeParams.mount.isAvailable() && !themeParams.isMounted()) {
      themeParams.mount()
    }
    if (themeParams.bindCssVars.isAvailable()) {
      themeParams.bindCssVars()
    }

    if (viewport.mount.isAvailable() && !viewport.isMounted()) {
      await viewport.mount()
    }
    if (viewport.expand.isAvailable()) {
      viewport.expand()
    }
    if (viewport.bindCssVars.isAvailable()) {
      viewport.bindCssVars()
    }

    if (mainButton.mount.isAvailable() && !mainButton.isMounted()) {
      mainButton.mount()
    }
  }

  const showMainButton = (text: string, onClick: () => void) => {
    if (!mainButton.isMounted() && mainButton.mount.isAvailable()) {
      mainButton.mount()
    }
    mainButton.setParams({
      text,
      isVisible: true,
      isEnabled: true,
    })
    mainButton.onClick(onClick)
  }

  const hideMainButton = (onClick?: () => void) => {
    if (onClick) {
      mainButton.offClick(onClick)
    }
    mainButton.setParams({ isVisible: false })
  }

  const triggerHaptic = (style: 'light' | 'medium' | 'heavy' = 'medium') => {
    if (hapticFeedback.impactOccurred.isAvailable()) {
      hapticFeedback.impactOccurred(style)
    }
  }

  const showAlert = async (message: string) => {
    if (popup.show.isAvailable()) {
      await popup.show({
        title: 'Notification',
        message,
        buttons: [{ id: 'ok', type: 'ok' }],
      })
    } else {
      window.alert(message)
    }
  }

  onMounted(() => {
    void mountModules()
  })

  onUnmounted(() => {
    mainButton.setParams({ isVisible: false })
  })

  return {
    launchParams,
    user,
    colorScheme,
    initDataRaw: retrieveRawInitData(),
    showMainButton,
    hideMainButton,
    triggerHaptic,
    showAlert,
  }
}
