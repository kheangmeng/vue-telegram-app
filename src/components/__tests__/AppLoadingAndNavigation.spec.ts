import { describe, it, expect, vi, beforeEach, afterEach } from 'vite-plus/test'
import { flushPromises, mount } from '@vue/test-utils'
import { defineComponent } from 'vue'
import { createMemoryHistory, createRouter } from 'vue-router'

import App from '../../App.vue'
import AppLoadingScreen from '../AppLoadingScreen.vue'
import { useNavigationDirection } from '../../composables/useNavigationDirection'
import appRouter from '../../router'

const DummyPage = (label: string) =>
  defineComponent({
    template: `<div class="page">${label}</div>`,
  })

describe('AppLoadingScreen', () => {
  it('renders the laCaafee logo when visible and hides when not visible', () => {
    const visibleWrapper = mount(AppLoadingScreen, {
      props: { visible: true },
    })
    const img = visibleWrapper.find('img[alt="laCaafee emblem"]')
    expect(img.exists()).toBe(true)
    expect(img.attributes('src')).toContain('Honey Oat Latte.jpg')
    expect(visibleWrapper.text()).toContain('laCaafee')

    const hiddenWrapper = mount(AppLoadingScreen, {
      props: { visible: false },
    })
    expect(hiddenWrapper.find('[role="status"]').exists()).toBe(false)
  })
})

describe('App launch loading screen, scroll-to-top, and page entry animation', () => {
  const originalFonts = Object.getOwnPropertyDescriptor(document, 'fonts')

  beforeEach(() => {
    vi.spyOn(window, 'scrollTo').mockImplementation(() => {})
  })

  afterEach(() => {
    if (originalFonts) {
      Object.defineProperty(document, 'fonts', originalFonts)
    } else {
      Reflect.deleteProperty(document, 'fonts')
    }
    vi.restoreAllMocks()
  })

  it('keeps the logo loading screen visible until Material Symbols fonts finish loading', async () => {
    let resolveFontLoad!: () => void
    const fontLoadPromise = new Promise<FontFace[]>((resolve) => {
      resolveFontLoad = () => resolve([])
    })

    Object.defineProperty(document, 'fonts', {
      configurable: true,
      value: {
        load: vi.fn<FontFaceSet['load']>(() => fontLoadPromise),
        ready: Promise.resolve(),
      },
    })

    const router = createRouter({
      history: createMemoryHistory(),
      routes: [{ path: '/', component: DummyPage('Home') }],
    })

    const wrapper = mount(App, {
      global: { plugins: [router] },
    })

    await flushPromises()
    expect(wrapper.find('[role="status"]').exists()).toBe(true)

    resolveFontLoad()
    await flushPromises()
    await new Promise((resolve) => setTimeout(resolve, 40))
    await flushPromises()

    expect(wrapper.find('[role="status"]').exists()).toBe(false)
  })

  it('scrolls to the top on route navigation and configures page-entry transition', async () => {
    const router = createRouter({
      history: createMemoryHistory(),
      scrollBehavior: appRouter.options.scrollBehavior,
      routes: [
        { path: '/', component: DummyPage('Home') },
        { path: '/list', component: DummyPage('List') },
      ],
    })

    const wrapper = mount(App, {
      global: { plugins: [router] },
    })

    await router.isReady()
    await flushPromises()

    await router.push('/list')
    await flushPromises()

    expect(wrapper.text()).toContain('List')
    expect(window.scrollTo).toHaveBeenCalledWith({ top: 0, left: 0 })
    expect(appRouter.options.scrollBehavior?.({} as never, {} as never, null)).toEqual({
      top: 0,
      left: 0,
    })
  })

  it('switches transition direction between page-forward on push and page-back on return', async () => {
    const router = createRouter({
      history: createMemoryHistory(),
      routes: [
        { path: '/', component: DummyPage('Home') },
        { path: '/list', component: DummyPage('List') },
      ],
    })

    let observedTransitionName!: ReturnType<typeof useNavigationDirection>['transitionName']
    const Harness = defineComponent({
      setup() {
        const { transitionName } = useNavigationDirection(router)
        observedTransitionName = transitionName
        return { transitionName }
      },
      template: '<div :data-transition="transitionName" />',
    })

    mount(Harness, {
      global: { plugins: [router] },
    })
    await router.isReady()
    expect(observedTransitionName.value).toBe('page-forward')

    await router.push('/list')
    await flushPromises()
    expect(observedTransitionName.value).toBe('page-forward')

    router.back()
    await flushPromises()
    expect(observedTransitionName.value).toBe('page-back')

    await router.push('/list')
    await flushPromises()
    expect(observedTransitionName.value).toBe('page-forward')
  })
})
