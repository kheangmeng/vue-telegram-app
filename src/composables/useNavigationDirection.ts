import { onUnmounted, ref } from 'vue'
import type { Router } from 'vue-router'

export type NavigationTransitionName = 'page-forward' | 'page-back'

/**
 * Tracks whether a route change is a forward push or a back/pop return
 * so mobile-style stack transitions can animate in the matching direction.
 */
export function useNavigationDirection(router: Router) {
  const transitionName = ref<NavigationTransitionName>('page-forward')
  let pendingPopDirection: 'back' | 'forward' | null = null

  const stopHistoryListener = router.options.history.listen((_to, _from, info) => {
    if (info.direction === 'back' || info.direction === 'forward') {
      pendingPopDirection = info.direction
    }
  })

  const stopBeforeEach = router.beforeEach(() => {
    if (pendingPopDirection === 'back') {
      transitionName.value = 'page-back'
    } else {
      transitionName.value = 'page-forward'
    }
    pendingPopDirection = null
  })

  onUnmounted(() => {
    stopHistoryListener()
    stopBeforeEach()
  })

  return { transitionName }
}
