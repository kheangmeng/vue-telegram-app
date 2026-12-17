import { ref, computed, onMounted, onUnmounted } from 'vue'
import {
  init,
  retrieveLaunchParams,
  useSignal,
  miniApp,
  viewport,
  themeParams,
  backButton,
  mainButton,
  secondaryButton,
  settingsButton,
  hapticFeedback,
  popup,
  retrieveRawInitData,
  closingBehavior,
  swipeBehavior,
} from '@tma.js/sdk-vue'

type ViewportFullscreenApi = {
  isMounted?: () => boolean
  mount?: () => Promise<void>
  expand?: { isAvailable?: () => boolean; (): void }
  bindCssVars?: { isAvailable?: () => boolean; (): void }
  requestFullscreen?: { isAvailable?: () => boolean; (): Promise<void> }
  exitFullscreen?: { isAvailable?: () => boolean; (): Promise<void> }
  isFullscreen?: unknown
}

let isInitialized = false

export function useTelegram() {
  if (!isInitialized) {
    init()
    isInitialized = true
  }

  const launchParams = retrieveLaunchParams()
  const user = computed(() => launchParams.tgWebAppData?.user ?? null)

  const vp = viewport as unknown as ViewportFullscreenApi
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

    if (backButton.mount.isAvailable() && !backButton.isMounted()) {
      backButton.mount()
    }

    if (settingsButton.mount.isAvailable() && !settingsButton.isMounted()) {
      settingsButton.mount()
    }

    if (mainButton.mount.isAvailable() && !mainButton.isMounted()) {
      mainButton.mount()
    }

    if (secondaryButton.mount.isAvailable() && !secondaryButton.isMounted()) {
      secondaryButton.mount()
    }

    if (closingBehavior.mount.isAvailable() && !closingBehavior.isMounted()) {
      closingBehavior.mount()
    }

    if (swipeBehavior.mount.isAvailable() && !swipeBehavior.isMounted()) {
      swipeBehavior.mount()
    }
  }

  const enableFullScreen = async () => {
    try {
      if (!vp.isMounted?.() && typeof vp.mount === 'function') {
        await vp.mount()
      }
      if (vp.bindCssVars?.isAvailable?.()) {
        vp.bindCssVars()
      }
      if (vp.expand?.isAvailable?.()) {
        vp.expand()
      }
      if (vp.requestFullscreen?.isAvailable?.()) {
        await vp.requestFullscreen()
      }
    } catch {
      // Fallback: expand() still stretches the Mini App sheet when true fullscreen is unsupported
    }
  }

  const exitFullScreen = async () => {
    try {
      if (vp.exitFullscreen?.isAvailable?.()) {
        await vp.exitFullscreen()
      }
    } catch {
      // Ignore if not in fullscreen mode
    }
  }

  const showBackButton = (text: string, onClick: () => void) => {
    if (!backButton.isMounted() && backButton.mount.isAvailable()) {
      backButton.mount()
    }
    backButton.show()
    backButton.isVisible()
    backButton.onClick(onClick)
  }

  const hideBackButton = (onClick?: () => void) => {
    if (onClick) {
      backButton.offClick(onClick)
    }
    backButton.hide()
    backButton.isVisible()
  }

  const showMainButton = (text: string, onClick: () => void) => {
    if (!mainButton.isMounted() && mainButton.mount.isAvailable()) {
      mainButton.mount()
    }
    mainButton.setParams({
      text,
      isVisible: true,
      isEnabled: true,
      bgColor: '#5c1126',
      textColor: '#d5d0d1',
    })
    mainButton.onClick(onClick)
  }

  const hideMainButton = (onClick?: () => void) => {
    if (onClick) {
      mainButton.offClick(onClick)
    }
    mainButton.setParams({ isVisible: false })
  }

  const showSecondaryButton = (text: string, onClick: () => void) => {
    if (!secondaryButton.isMounted() && secondaryButton.mount.isAvailable()) {
      secondaryButton.mount()
    }
    secondaryButton.setParams({
      text,
      isVisible: true,
      isEnabled: true,
      bgColor: '#c9c9c9',
      textColor: '#606060',
    })
    secondaryButton.onClick(onClick)
  }

  const hideSecondaryButton = (onClick?: () => void) => {
    if (onClick) {
      secondaryButton.offClick(onClick)
    }
    secondaryButton.setParams({ isVisible: false })
  }

  const showSettingsButton = (onClick: () => void) => {
    try {
      if (!settingsButton.isMounted?.() && typeof settingsButton.mount === 'function') {
        settingsButton.mount()
      }
      settingsButton.onClick?.(onClick)
      settingsButton.show?.()
    } catch {
      // Ignore when unavailable in current client or mock environment
    }
  }

  const hideSettingsButton = (onClick?: () => void) => {
    try {
      if (onClick) {
        settingsButton.offClick?.(onClick)
      }
      settingsButton.hide?.()
    } catch {
      // Ignore when unavailable in current client or mock environment
    }
  }

  const triggerHaptic = (style: 'light' | 'medium' | 'heavy' | 'rigid' | 'soft' = 'medium') => {
    if (hapticFeedback.impactOccurred.isAvailable()) {
      hapticFeedback.impactOccurred(style)
    }
  }

  const triggerHapticNotify = (style: 'error' | 'success' | 'warning' = 'success') => {
    if (hapticFeedback.notificationOccurred.isAvailable()) {
      hapticFeedback.notificationOccurred(style)
    }
  }

  const triggerHapticSelect = () => {
    if (hapticFeedback.selectionChanged.isAvailable()) {
      hapticFeedback.selectionChanged()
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

  const setMainButtonState = (params: {
    text?: string
    isEnabled?: boolean
    isLoaderVisible?: boolean
  }) => {
    if (!mainButton.isMounted() && mainButton.mount.isAvailable()) {
      mainButton.mount()
    }
    try {
      mainButton.setParams?.(params)
    } catch {
      // Ignore when unavailable in current runtime
    }
  }

  const confirmAndCloseWebApp = async (options?: {
    title?: string
    message?: string
    confirmText?: string
    cancelText?: string
  }) => {
    const title = options?.title ?? 'Close Mini App?'
    const message = options?.message ?? 'Any unsaved progress in this session may be lost.'
    const confirmText = options?.confirmText ?? 'Close'
    const cancelText = options?.cancelText ?? 'Stay'

    let confirmed = false

    if (popup.show.isAvailable()) {
      const result = await popup.show({
        title,
        message,
        buttons: [
          { id: 'cancel', type: 'cancel', text: cancelText },
          { id: 'confirm', type: 'destructive', text: confirmText },
        ],
      } as Parameters<typeof popup.show>[0])

      const buttonId =
        typeof result === 'string'
          ? result
          : ((result as unknown as { buttonId?: string; id?: string } | null)?.buttonId ??
            (result as unknown as { id?: string } | null | undefined)?.id)

      confirmed = buttonId === 'confirm'
    } else {
      confirmed = window.confirm(`${title}\n\n${message}`)
    }

    if (confirmed) {
      closeWebApp()
    }

    return confirmed
  }

  return {
    launchParams,
    user,
    colorScheme,
    isClosingConfirmationEnabled,
    isVerticalSwipeEnabled,
    initDataRaw: retrieveRawInitData(),
    showSettingsButton,
    hideSettingsButton,
    showBackButton,
    hideBackButton,
    showMainButton,
    hideMainButton,
    showSecondaryButton,
    hideSecondaryButton,
    setMainButtonState,
    triggerHaptic,
    triggerHapticNotify,
    triggerHapticSelect,
    showAlert,
    enableClosingConfirmation,
    disableClosingConfirmation,
    enableVerticalSwipes,
    disableVerticalSwipes,
    closeWebApp,
    confirmAndCloseWebApp,
    enableFullScreen,
    exitFullScreen,
  }
}

type ViewportFullscreenControl = {
  isMounted?: () => boolean
  mount?: () => Promise<void>
  bindCssVars?: { isAvailable?: () => boolean; (): void }
  expand?: { isAvailable?: () => boolean; (): void }
  requestFullscreen?: { isAvailable?: () => boolean; (): Promise<void> }
  exitFullscreen?: { isAvailable?: () => boolean; (): Promise<void> }
  isFullscreen?: unknown
}

const vp = viewport as unknown as ViewportFullscreenControl

export function useFullscreenToggle() {
  const isToggling = ref(false)
  const errorMessage = ref<string | null>(null)

  // Convert SDK signal into a reactive Vue ref
  const isFullscreen = vp.isFullscreen
    ? useSignal(vp.isFullscreen as Parameters<typeof useSignal>[0])
    : ref(false)

  const canToggleFullscreen = Boolean(
    vp.requestFullscreen?.isAvailable?.() || vp.exitFullscreen?.isAvailable?.(),
  )

  const ensureViewportReady = async () => {
    if (!vp.isMounted?.() && typeof vp.mount === 'function') {
      await vp.mount()
    }
    if (vp.bindCssVars?.isAvailable?.()) {
      vp.bindCssVars()
    }
  }

  const setFullScreen = async (enable: boolean) => {
    if (isToggling.value) return
    isToggling.value = true
    errorMessage.value = null

    try {
      await ensureViewportReady()

      if (enable) {
        if (vp.expand?.isAvailable?.()) {
          vp.expand()
        }
        if (vp.requestFullscreen?.isAvailable?.()) {
          await vp.requestFullscreen()
        } else {
          errorMessage.value = 'Fullscreen mode is not supported on this client.'
        }
      } else {
        if (vp.exitFullscreen?.isAvailable?.()) {
          await vp.exitFullscreen()
        } else {
          errorMessage.value = 'Exiting fullscreen is not supported on this client.'
        }
      }
    } catch (err) {
      errorMessage.value = err instanceof Error ? err.message : 'Unable to change fullscreen mode.'
    } finally {
      isToggling.value = false
    }
  }

  const toggleFullScreen = async () => {
    await setFullScreen(!isFullscreen.value)
  }

  return {
    isFullscreen,
    canToggleFullscreen,
    isToggling,
    errorMessage,
    setFullScreen,
    toggleFullScreen,
  }
}
