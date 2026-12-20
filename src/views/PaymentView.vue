<script setup lang="ts">
import { onMounted, onUnmounted } from 'vue'
import { useRouter } from 'vue-router'
import { useTelegram } from '../composables/useTelegram'
import { publicAssetUrl } from '../utils/assets'
import IconCheck from '~icons/material-symbols/check'
import IconChevronRight from '~icons/material-symbols/chevron-right'
import IconCoffeeOutline from '~icons/material-symbols/coffee-outline'

const router = useRouter()
const { triggerHaptic, showMainButton, hideMainButton } = useTelegram()

onMounted(() => {
  showMainButton(`Back to menu`, () => {
    triggerHaptic('soft')
    router.push('/list')
  })
})

onUnmounted(() => {
  hideMainButton()
})
</script>

<template>
  <body class="bg-light-surface text-light-on-surface font-body antialiased">
    <div
      class="min-h-[884px] w-full max-w-md mx-auto bg-light-surface flex flex-col pb-28"
      data-stitch-vh="min-h-[884px]===min-h-screen"
    >
      <!-- Minimal Confirmation Header -->
      <header
        class="sticky top-0 z-20 bg-light-surface border-b border-light-outline-variant px-page-margin py-gutter-md flex items-center justify-between gap-gutter-md"
      >
        <router-link
          to="/"
          class="flex items-center gap-gutter-md min-w-0"
          @click="triggerHaptic('light')"
        >
          <img
            :src="publicAssetUrl('Honey Oat Latte.jpg')"
            alt="laCaafee emblem"
            class="w-10 h-10 rounded-full object-cover border border-light-outline-variant shrink-0"
          />
          <div class="flex flex-col min-w-0">
            <span
              data-design-text-token="title-lg"
              class="font-title text-title-lg text-light-on-surface leading-tight"
              >laCaafee</span
            >
            <span
              id="table-status-text"
              data-design-text-token="body-sm"
              class="font-body text-body-sm text-light-on-surface-variant"
              >Roastery &amp; Bakehouse</span
            >
          </div>
        </router-link>

        <span
          data-design-text-token="mono-sm"
          class="px-gutter-md py-gutter-xs rounded-full bg-light-surface-container-low border border-light-outline-variant font-mono text-mono-sm text-light-on-surface-variant tabular-nums"
        >
          #LC-2048
        </span>
      </header>

      <main class="flex-1 px-page-margin pt-gutter-xl flex flex-col gap-gutter-xl">
        <!-- Payment Success Hero -->
        <section
          aria-labelledby="confirm-heading"
          class="flex flex-col items-center text-center gap-gutter-md"
        >
          <div
            class="w-16 h-16 rounded-full bg-light-tertiary text-light-on-tertiary inline-flex items-center justify-center"
          >
            <IconCheck class="text-headline-lg shrink-0" aria-hidden="true" />
          </div>

          <div class="flex flex-col gap-gutter-xs">
            <!-- COMPONENT: typography-display -->
            <h1
              id="confirm-heading"
              data-component-id="typography-display"
              data-component-type="typography"
              data-component-variant="display"
              data-design-text-token="display-lg-mobile"
              class="font-display text-display-lg-mobile text-light-on-surface text-balance"
            >
              Order Confirmed
            </h1>
            <!-- COMPONENT: typography-body -->
            <p
              data-component-id="typography-body"
              data-component-type="typography"
              data-component-variant="body"
              data-design-text-token="body-md"
              class="font-body text-body-md text-light-on-surface-variant text-pretty max-w-prose"
            >
              We&#39;re pulling your espresso now and bringing everything to Table 04 · Window
              Booth.
            </p>
          </div>
        </section>

        <!-- Live Preparation Status -->
        <section
          aria-labelledby="status-heading"
          class="rounded-md bg-light-surface-container-low border border-light-outline-variant p-gutter-lg flex flex-col gap-gutter-md"
        >
          <div class="flex items-baseline justify-between gap-gutter-sm">
            <h2
              id="status-heading"
              data-design-text-token="title-lg"
              class="font-title text-title-lg text-light-on-surface"
            >
              Barista Queue
            </h2>
            <span
              data-design-text-token="mono-sm"
              class="font-mono text-mono-sm text-light-primary tabular-nums"
              >~6 min</span
            >
          </div>

          <div class="grid grid-cols-3 gap-gutter-sm">
            <div class="flex flex-col gap-gutter-xs">
              <div class="h-1.5 rounded-full bg-light-tertiary"></div>
              <span
                data-design-text-token="label-md"
                class="font-label text-label-md text-light-on-surface"
                >Received</span
              >
            </div>
            <div class="flex flex-col gap-gutter-xs">
              <div class="h-1.5 rounded-full bg-light-primary"></div>
              <span
                data-design-text-token="label-md"
                class="font-label text-label-md text-light-primary"
                >Brewing</span
              >
            </div>
            <div class="flex flex-col gap-gutter-xs">
              <div class="h-1.5 rounded-full bg-light-surface-container-highest"></div>
              <span
                data-design-text-token="label-md"
                class="font-label text-label-md text-light-on-surface-variant"
                >Table 04</span
              >
            </div>
          </div>
        </section>

        <!-- Receipt Summary -->
        <section
          aria-labelledby="receipt-heading"
          class="rounded-md bg-light-surface-container-lowest border border-light-outline-variant p-gutter-lg flex flex-col gap-gutter-md"
        >
          <div class="flex items-baseline justify-between">
            <h2
              id="receipt-heading"
              data-design-text-token="label-md"
              class="font-label text-label-md text-light-secondary uppercase tracking-wider"
            >
              Receipt
            </h2>
            <span
              data-design-text-token="body-sm"
              class="font-body text-body-sm text-light-on-surface-variant"
              >Visa •••• 4242</span
            >
          </div>

          <div class="flex flex-col gap-gutter-sm">
            <div class="flex items-baseline justify-between gap-gutter-md">
              <div class="flex flex-col">
                <span
                  data-design-text-token="body-md"
                  class="font-body text-body-md text-light-on-surface"
                  >1× Honey Oat Latte</span
                >
                <span
                  data-design-text-token="body-sm"
                  class="font-body text-body-sm text-light-on-surface-variant"
                  >12 oz · Barista Oat</span
                >
              </div>
              <span
                data-design-text-token="mono-md"
                class="font-mono text-mono-md text-light-on-surface tabular-nums shrink-0"
                >$5.75</span
              >
            </div>

            <div class="flex items-baseline justify-between gap-gutter-md">
              <div class="flex flex-col">
                <span
                  data-design-text-token="body-md"
                  class="font-body text-body-md text-light-on-surface"
                  >1× Almond Croissant</span
                >
                <span
                  data-design-text-token="body-sm"
                  class="font-body text-body-sm text-light-on-surface-variant"
                  >Warmed · Flaked Almonds</span
                >
              </div>
              <span
                data-design-text-token="mono-md"
                class="font-mono text-mono-md text-light-on-surface tabular-nums shrink-0"
                >$4.75</span
              >
            </div>
          </div>

          <div
            class="border-t border-light-outline-variant pt-gutter-sm flex flex-col gap-gutter-xs"
          >
            <div class="flex items-baseline justify-between">
              <span
                data-design-text-token="body-sm"
                class="font-body text-body-sm text-light-on-surface-variant"
                >Tax &amp; Barista Tip (15%)</span
              >
              <span
                data-design-text-token="mono-sm"
                class="font-mono text-mono-sm text-light-on-surface-variant tabular-nums"
                >$2.47</span
              >
            </div>
            <div class="flex items-baseline justify-between">
              <span
                data-design-text-token="title-lg"
                class="font-title text-title-lg text-light-on-surface"
                >Total Paid</span
              >
              <span
                data-design-text-token="mono-md"
                class="font-mono text-mono-md text-light-primary tabular-nums"
                >$12.97</span
              >
            </div>
          </div>
        </section>

        <!-- Roastery Stamp Earned -->
        <router-link
          to="/profile"
          class="rounded-md bg-light-surface-container-low border border-light-outline-variant p-gutter-md flex items-center justify-between gap-gutter-md hover:bg-light-surface-container transition-colors duration-state-change ease-state-change"
          @click="triggerHaptic('medium')"
        >
          <div class="flex items-center gap-gutter-md min-w-0">
            <div
              class="w-10 h-10 rounded-full bg-light-secondary-container text-light-on-secondary-container inline-flex items-center justify-center shrink-0"
            >
              <IconCoffeeOutline class="text-title-lg shrink-0" aria-hidden="true" />
            </div>
            <div class="flex flex-col min-w-0">
              <span
                data-design-text-token="label-lg"
                class="font-label text-label-lg text-light-on-surface"
                >+1 Roastery Stamp earned</span
              >
              <span
                data-design-text-token="body-sm"
                class="font-body text-body-sm text-light-on-surface-variant"
                >8 / 10 pours toward a free drink</span
              >
            </div>
          </div>
          <IconChevronRight
            class="text-title-md text-light-on-surface-variant shrink-0"
            aria-hidden="true"
          />
        </router-link>
      </main>

      <!-- Sticky Bottom Action -->
      <!-- <footer
        class="fixed bottom-0 left-0 right-0 z-30 bg-light-surface border-t border-light-outline-variant"
      >
        <div class="w-full max-w-md mx-auto px-page-margin py-gutter-md">
          <a
            href="../menu-list/MenuList.html"
            data-component-id="button-primary"
            data-component-type="button"
            data-component-variant="primary"
            class="w-full inline-flex items-center justify-center gap-gutter-sm px-gutter-xl py-gutter-md rounded-full bg-light-primary text-light-on-primary font-label hover:bg-light-primary-container active:scale-95 transition-colors duration-state-change ease-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
          >
            <span data-design-text-token="label-lg" class="text-label-lg font-label"
              >Back to menu</span
            >
          </a>
        </div>
      </footer> -->
    </div>
  </body>
</template>
