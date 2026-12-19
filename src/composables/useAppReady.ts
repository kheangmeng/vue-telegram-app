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

async function waitForMaterialSymbolsAndFonts(): Promise<void> {
  if (typeof document === 'undefined' || !('fonts' in document) || !document.fonts) {
    return
  }

  const fontReadyPromise = Promise.allSettled([
    document.fonts.load('24px "Material Symbols Outlined"'),
    document.fonts.ready,
  ]).then(() => undefined)

  const timeoutPromise = new Promise<void>((resolve) => {
    setTimeout(resolve, FONT_LOAD_TIMEOUT_MS)
  })

  await Promise.race([fontReadyPromise, timeoutPromise])
}

/**
 * Tracks when the initial route, Material Symbols icon font, and first paint have completed.
 */
export function useAppReady(router: Router) {
  const isAppReady = ref(false)

  onMounted(async () => {
    document.getElementById('app-splash')?.remove()

    await router.isReady()
    await nextTick()
    await waitForMaterialSymbolsAndFonts()
    await nextTick()
    await waitForNextFrame()
    await waitForNextFrame()

    isAppReady.value = true
  })

  return { isAppReady }
}
