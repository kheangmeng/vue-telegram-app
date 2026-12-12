import { ref, onMounted, onUnmounted } from 'vue'
import { qrScanner } from '@tma.js/sdk-vue'

type QrScannerApi = {
  isAvailable?: () => boolean
  open?: (params?: { text?: string }) => Promise<string | null | undefined>
  close?: () => void
}

const scanner = qrScanner as unknown as QrScannerApi

export function useNativeQrScanner() {
  const isSupported = ref(false)
  const isScanning = ref(false)
  const scannedValue = ref<string | null>(null)
  const errorMessage = ref<string | null>(null)

  const refreshAvailability = () => {
    try {
      isSupported.value = Boolean(scanner.isAvailable?.() && typeof scanner.open === 'function')
    } catch {
      isSupported.value = false
    }
  }

  const scanQrCode = async (promptText = 'Align a QR code inside the frame') => {
    errorMessage.value = null
    if (!isSupported.value || typeof scanner.open !== 'function') {
      isSupported.value = false
      errorMessage.value = 'Native QR scanner is unavailable on this client or platform.'
      return null
    }

    isScanning.value = true
    try {
      const result = await scanner.open({ text: promptText })
      if (typeof result === 'string' && result.length > 0) {
        scannedValue.value = result
        return result
      }
      return null
    } catch (err) {
      errorMessage.value = err instanceof Error ? err.message : 'QR scan was cancelled or failed.'
      return null
    } finally {
      isScanning.value = false
    }
  }

  const cancelScan = () => {
    try {
      scanner.close?.()
    } finally {
      isScanning.value = false
    }
  }

  const clearResult = () => {
    scannedValue.value = null
    errorMessage.value = null
  }

  onMounted(() => {
    refreshAvailability()
  })

  onUnmounted(() => {
    cancelScan()
  })

  return {
    isSupported,
    isScanning,
    scannedValue,
    errorMessage,
    refreshAvailability,
    scanQrCode,
    cancelScan,
    clearResult,
  }
}
