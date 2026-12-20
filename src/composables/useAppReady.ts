import { nextTick, onMounted, ref } from 'vue'
import type { Router } from 'vue-router'

const FONT_LOAD_TIMEOUT_MS = 4000

function waitForNextFrame(): Promise<void> {
  if (typeof requestAnimationFrame !== 'function') {
    return Promise.resolve()
  }
  return new Promise((resolve) => {
    requestAnimationFrame(() => resolve())
  })
}

async function waitForFontsReady(): Promise<void> {
  if (typeof document === 'undefined' || !('fonts' in document) || !document.fonts) {
    return
  }

  const timeoutPromise = new Promise<void>((resolve) => {
    setTimeout(resolve, FONT_LOAD_TIMEOUT_MS)
  })

  await Promise.race([document.fonts.ready.then(() => undefined), timeoutPromise])
}

/**
 * Tracks when the initial route, document fonts, and first paint have completed.
 */
export function useAppReady(router: Router) {
  const isAppReady = ref(false)

  onMounted(async () => {
    document.getElementById('app-splash')?.remove()

    await router.isReady()
    await nextTick()
    await waitForFontsReady()
    await nextTick()
    await waitForNextFrame()
    await waitForNextFrame()

    isAppReady.value = true
  })

  return { isAppReady }
}
