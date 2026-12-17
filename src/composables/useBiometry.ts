import { ref, onMounted } from 'vue'
import { biometry } from '@tma.js/sdk-vue'

type BiometryState = {
  available?: boolean
  type?: 'finger' | 'face' | 'unknown'
  accessRequested?: boolean
  accessGranted?: boolean
  tokenSaved?: boolean
  deviceId?: string
}

type BiometryApi = {
  isMounted?: () => boolean
  mount?: () => Promise<void> | void
  state?: () => BiometryState
  requestAccess?: (params?: { reason?: string }) => Promise<boolean>
  authenticate?: (params?: { reason?: string }) => Promise<{
    status: 'authorized' | 'failed'
    token?: string
  }>
  updateToken?: (params: { token?: string }) => Promise<string | boolean>
  openSettings?: () => void
}

const tgBiometry = biometry as unknown as BiometryApi

export function useBiometry() {
  const isAvailable = ref(false)
  const biometryType = ref<string>('unknown')
  const isAccessGranted = ref(false)
  const isBusy = ref(false)
  const statusMessage = ref<string | null>(null)
  const errorMessage = ref<string | null>(null)
  const authToken = ref<string | null>(null)

  const syncState = () => {
    try {
      const current = tgBiometry.state?.()
      if (current) {
        isAvailable.value = Boolean(current.available)
        biometryType.value = current.type ?? 'unknown'
        isAccessGranted.value = Boolean(current.accessGranted)
      }
    } catch {
      isAvailable.value = false
    }
  }

  const initBiometry = async () => {
    errorMessage.value = null
    try {
      if (!tgBiometry.isMounted?.() && typeof tgBiometry.mount === 'function') {
        await tgBiometry.mount()
      }
      syncState()
    } catch (err) {
      isAvailable.value = false
      errorMessage.value =
        err instanceof Error ? err.message : 'Biometry is unavailable on this client.'
    }
  }

  const requestAccess = async (reason = 'Enable biometric login for quick access') => {
    if (!isAvailable.value || typeof tgBiometry.requestAccess !== 'function') {
      errorMessage.value = 'Biometry access request is not supported on this device.'
      return false
    }

    isBusy.value = true
    errorMessage.value = null
    try {
      const granted = await tgBiometry.requestAccess({ reason })
      isAccessGranted.value = Boolean(granted)
      statusMessage.value = granted ? 'Biometric access granted.' : 'Biometric access was denied.'
      syncState()
      return Boolean(granted)
    } catch (err) {
      errorMessage.value =
        err instanceof Error ? err.message : 'Failed to request biometric access.'
      return false
    } finally {
      isBusy.value = false
    }
  }

  const authenticate = async (reason = 'Authenticate to continue') => {
    if (!isAvailable.value || typeof tgBiometry.authenticate !== 'function') {
      errorMessage.value = 'Biometric authentication is unavailable.'
      return null
    }

    isBusy.value = true
    errorMessage.value = null
    statusMessage.value = null

    try {
      if (!isAccessGranted.value) {
        const granted = await requestAccess(reason)
        if (!granted) return null
      }

      const result = await tgBiometry.authenticate({ reason })
      if (result?.status === 'authorized') {
        authToken.value = result.token ?? null
        statusMessage.value = 'Biometric authentication succeeded.'
        return result
      }

      errorMessage.value = 'Biometric authentication failed or was cancelled.'
      return null
    } catch (err) {
      errorMessage.value = err instanceof Error ? err.message : 'Biometric authentication error.'
      return null
    } finally {
      isBusy.value = false
    }
  }

  const openBiometrySettings = () => {
    try {
      tgBiometry.openSettings?.()
    } catch {
      errorMessage.value = 'Unable to open biometric settings.'
    }
  }

  onMounted(() => {
    void initBiometry()
  })

  return {
    isAvailable,
    biometryType,
    isAccessGranted,
    isBusy,
    statusMessage,
    errorMessage,
    authToken,
    initBiometry,
    requestAccess,
    authenticate,
    openBiometrySettings,
  }
}
