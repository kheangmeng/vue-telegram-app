import { ref, onUnmounted } from 'vue'
import { qrScanner } from '@tma.js/sdk-vue'

const scanner = qrScanner

export function useNativeQrScanner() {
  const isSupported = ref(false)
  const isScanning = ref(false)
  const scannedValue = ref<string | null>(null)
  const errorMessage = ref<string | null>(null)

  const scanQrCode = async (promptText = 'Align a QR code inside the frame') => {
    errorMessage.value = null
    if (!scanner.isSupported()) {
      isSupported.value = false
      errorMessage.value = 'Native QR scanner is unavailable on this client or platform.'
      return null
    }

    isScanning.value = true
    try {
      const result = await scanner.capture({
        text: promptText,
        capture: (qr) => qr.startsWith('https://'),
      })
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

  onUnmounted(() => {
    cancelScan()
  })

  return {
    isSupported: scanner.isSupported(),
    isScanning,
    scannedValue,
    errorMessage,
    scanQrCode,
    cancelScan,
    clearResult,
  }
}
