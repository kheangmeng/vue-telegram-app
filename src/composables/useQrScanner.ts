import { ref, onMounted, onUnmounted } from 'vue'
import { retrieveLaunchParams } from '@tma.js/sdk-vue'

export function useQrScanner() {
  const launchParams = retrieveLaunchParams()
  const isCameraSupported = ref(false)
  const cameraError = ref<string | null>(null)
  const isScanning = ref(false)
  const scannedValue = ref<string | null>(null)

  let mediaStream: MediaStream | null = null
  let videoEl: HTMLVideoElement | null = null
  let scanTimer: number | undefined

  const checkCameraSupport = async () => {
    cameraError.value = null

    if (!window.isSecureContext || !navigator.mediaDevices?.getUserMedia) {
      isCameraSupported.value = false
      cameraError.value = !window.isSecureContext
        ? 'Camera requires HTTPS or localhost.'
        : 'Camera API is not supported on this device.'
      return
    }

    try {
      if (navigator.mediaDevices.enumerateDevices) {
        const devices = await navigator.mediaDevices.enumerateDevices()
        const hasVideoInput = devices.some((d) => d.kind === 'videoinput')
        isCameraSupported.value = hasVideoInput
        if (!hasVideoInput) {
          cameraError.value = 'No camera detected on this device.'
        }
      } else {
        isCameraSupported.value = true
      }
    } catch {
      // Fallback to true when device enumeration is restricted prior to permission prompt
      isCameraSupported.value = true
    }
  }

  const stopScan = () => {
    isScanning.value = false
    if (scanTimer !== undefined) {
      window.clearInterval(scanTimer)
      scanTimer = undefined
    }
    if (mediaStream) {
      mediaStream.getTracks().forEach((track) => track.stop())
      mediaStream = null
    }
    if (videoEl) {
      videoEl.srcObject = null
    }
  }

  const startScan = async (targetVideo: HTMLVideoElement | null) => {
    if (!isCameraSupported.value || !targetVideo) return
    stopScan()
    cameraError.value = null
    videoEl = targetVideo

    try {
      mediaStream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: { ideal: 'environment' } },
        audio: false,
      })
      videoEl.srcObject = mediaStream
      await videoEl.play()
      isScanning.value = true

      // Uses native BarcodeDetector when available in the browser runtime
      const BarcodeDetectorCtor = (
        window as unknown as {
          BarcodeDetector?: new (opts: { formats: string[] }) => {
            detect: (source: HTMLVideoElement) => Promise<Array<{ rawValue?: string }>>
          }
        }
      ).BarcodeDetector

      if (BarcodeDetectorCtor) {
        const detector = new BarcodeDetectorCtor({ formats: ['qr_code'] })
        scanTimer = window.setInterval(async () => {
          if (!videoEl || videoEl.readyState < 2) return
          try {
            const codes = await detector.detect(videoEl)
            const firstMatch = codes.find((c) => Boolean(c.rawValue))
            if (firstMatch?.rawValue) {
              scannedValue.value = firstMatch.rawValue
              stopScan()
            }
          } catch {
            // Keep scanning frames until a valid QR code is decoded
          }
        }, 250)
      } else {
        cameraError.value =
          'BarcodeDetector is unavailable in this browser; attach a QR decoder library (such as jsQR) to frame reads.'
      }
    } catch (err) {
      isCameraSupported.value = false
      cameraError.value =
        err instanceof Error ? err.message : 'Camera permission denied or unavailable.'
      stopScan()
    }
  }

  const clearScannedValue = () => {
    scannedValue.value = null
  }

  onMounted(() => {
    void checkCameraSupport()
  })

  onUnmounted(() => {
    stopScan()
  })

  return {
    platform: launchParams.tgWebAppPlatform,
    isCameraSupported,
    cameraError,
    isScanning,
    scannedValue,
    checkCameraSupport,
    startScan,
    stopScan,
    clearScannedValue,
  }
}
