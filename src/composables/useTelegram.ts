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
  closingBehavior,
  swipeBehavior,
} from '@tma.js/sdk-vue'

let isInitialized = false

export function useTelegram() {
  if (!isInitialized) {
    init()
    isInitialized = true
  }

  const launchParams = retrieveLaunchParams()
  const user = computed(() => launchParams.tgWebAppData?.user ?? null)

  const isDark = useSignal(themeParams.isDark)
  const colorScheme = computed(() => (isDark.value ? 'dark' : 'light'))
  const isClosingConfirmationEnabled = useSignal(closingBehavior.isConfirmationEnabled)
  const isVerticalSwipeEnabled = useSignal(swipeBehavior.isVerticalEnabled)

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

    if (closingBehavior.mount.isAvailable() && !closingBehavior.isMounted()) {
      closingBehavior.mount()
    }

    if (swipeBehavior.mount.isAvailable() && !swipeBehavior.isMounted()) {
      swipeBehavior.mount()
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

  const enableClosingConfirmation = () => {
    if (!closingBehavior.enableConfirmation.isAvailable()) return false
    closingBehavior.enableConfirmation()
    return true
  }

  const disableClosingConfirmation = () => {
    if (!closingBehavior.disableConfirmation.isAvailable()) return false
    closingBehavior.disableConfirmation()
    return true
  }

  const enableVerticalSwipes = () => {
    if (!swipeBehavior.enableVertical.isAvailable()) return false
    swipeBehavior.enableVertical()
    return true
  }

  const disableVerticalSwipes = () => {
    if (!swipeBehavior.disableVertical.isAvailable()) return false
    swipeBehavior.disableVertical()
    return true
  }

  const closeWebApp = () => {
    if (!miniApp.close.isAvailable()) return false
    miniApp.close()
    return true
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
    isClosingConfirmationEnabled,
    isVerticalSwipeEnabled,
    initDataRaw: retrieveRawInitData(),
    showMainButton,
    hideMainButton,
    triggerHaptic,
    showAlert,
    enableClosingConfirmation,
    disableClosingConfirmation,
    enableVerticalSwipes,
    disableVerticalSwipes,
    closeWebApp,
  }
}
