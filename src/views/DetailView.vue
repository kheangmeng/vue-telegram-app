<script setup lang="ts">
import { onMounted, onUnmounted } from 'vue'
import { useRouter } from 'vue-router'
import { useTelegram } from '../composables/useTelegram'
import { useNativeQrScanner } from '../composables/useNativeQrScanner'
import { publicAssetUrl } from '../utils/assets'
import IconAdd from '~icons/material-symbols/add'
import IconQrCodeScanner from '~icons/material-symbols/qr-code-scanner'
import IconRemove from '~icons/material-symbols/remove'

const router = useRouter()
const { triggerHaptic, showBackButton, hideBackButton, showAlert } = useTelegram()
const { scanQrCode } = useNativeQrScanner()

onMounted(() => {
  showBackButton(`Back`, () => {
    triggerHaptic('light')
    router.go(-1)
  })
})
onUnmounted(() => {
  hideBackButton()
})

const handleScanQrCode = async () => {
  triggerHaptic('medium')
  try {
    const result = await scanQrCode()
    if (result) {
      showAlert(`Scanned QR Code: ${result}`)
    } else {
      showAlert('No QR code detected.')
    }
  } catch (error) {
    showAlert(`Error scanning QR code: ${error}`)
  }
}
</script>

<template>
  <body class="bg-light-surface text-light-on-surface font-body antialiased">
    <div
      class="min-h-[884px] w-full max-w-md mx-auto bg-light-surface flex flex-col pb-28"
      data-stitch-vh="min-h-[884px]===min-h-screen"
    >
      <!-- Contextual Detail Header -->
      <header
        class="sticky top-0 z-20 bg-light-surface border-b border-light-outline-variant px-page-margin py-gutter-md flex items-center justify-between gap-gutter-md"
      >
        <!-- <router-link
          to="/list"
          data-component-id="button-icon"
          data-component-type="button"
          data-component-variant="icon"
          aria-label="Back to menu"
          class="inline-flex items-center justify-center w-10 h-10 rounded-full bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface hover:bg-light-surface-container-high active:scale-95 transition-colors duration-state-change ease-state-change shrink-0"
          @click="triggerHaptic('light')"
        >
          <span class="material-symbols-outlined text-title-md" aria-hidden="true">arrow_back</span>
        </router-link> -->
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

        <!-- <span
          data-design-text-token="title-md"
          class="font-body text-title-md text-light-on-surface-variant"
          >Drink Details</span
        > -->

        <!-- COMPONENT: chip-with-icon -->
        <button
          id="detail-scan-btn"
          data-component-id="chip-with-icon"
          data-component-type="chip"
          data-component-variant="with-icon"
          type="button"
          class="inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-sm rounded-full bg-light-surface-container-lowest border border-light-outline-variant text-light-primary hover:bg-light-surface-variant font-label transition-colors duration-state-change ease-state-change shrink-0"
          @click="handleScanQrCode"
        >
          <IconQrCodeScanner class="text-title-md shrink-0" aria-hidden="true" />
          <span
            id="detail-scan-label"
            data-design-text-token="label-md"
            class="text-label-md font-label"
            >Scan Table</span
          >
        </button>
      </header>

      <main class="flex-1 px-page-margin pt-gutter-lg flex flex-col gap-gutter-xl">
        <!-- Hero Image -->
        <div
          class="rounded-md overflow-hidden border border-light-outline-variant bg-light-surface-container-lowest"
        >
          <img
            :src="publicAssetUrl('Honey Oat Latte.jpg')"
            alt="Honey Oat Latte in ceramic cup"
            class="w-full h-60 object-cover"
          />
        </div>

        <!-- Title, Price & Tasting Notes -->
        <section class="flex flex-col gap-gutter-sm">
          <div class="flex items-center justify-between gap-gutter-sm">
            <span
              data-design-text-token="label-md"
              class="font-label text-label-md text-light-secondary uppercase tracking-wider"
              >Seasonal Signature</span
            >
            <span
              data-design-text-token="mono-sm"
              class="font-mono text-mono-sm text-light-on-surface-variant"
              >Ethiopia · Yirgacheffe</span
            >
          </div>

          <div class="flex items-baseline justify-between gap-gutter-md">
            <!-- COMPONENT: typography-display -->
            <h1
              data-component-id="typography-display"
              data-component-type="typography"
              data-component-variant="display"
              data-design-text-token="display-lg-mobile"
              class="font-display text-display-lg-mobile text-light-on-surface text-balance"
            >
              Honey Oat Latte
            </h1>
            <span
              id="unit-price"
              data-design-text-token="mono-md"
              class="font-mono text-mono-md text-light-primary tabular-nums shrink-0"
              >$5.75</span
            >
          </div>

          <!-- COMPONENT: typography-body -->
          <p
            data-component-id="typography-body"
            data-component-type="typography"
            data-component-variant="body"
            data-design-text-token="body-md"
            class="font-body text-body-md text-light-on-surface-variant text-pretty max-w-prose"
          >
            Double-shot washed heirloom espresso poured over velvety steamed barista oat milk and
            raw local wildflower honey.
          </p>

          <!-- Key Attributes Row -->
          <div class="grid grid-cols-3 gap-gutter-sm pt-gutter-xs">
            <div
              class="rounded-md bg-light-surface-container-low border border-light-outline-variant p-gutter-md flex flex-col gap-gutter-xs"
            >
              <span
                data-design-text-token="label-md"
                class="font-label text-label-md text-light-on-surface-variant"
                >Notes</span
              >
              <span
                data-design-text-token="body-sm"
                class="font-body text-body-sm text-light-on-surface"
                >Honey, Jasmine</span
              >
            </div>
            <div
              class="rounded-md bg-light-surface-container-low border border-light-outline-variant p-gutter-md flex flex-col gap-gutter-xs"
            >
              <span
                data-design-text-token="label-md"
                class="font-label text-label-md text-light-on-surface-variant"
                >Roast</span
              >
              <span
                data-design-text-token="body-sm"
                class="font-body text-body-sm text-light-on-surface"
                >Light–Medium</span
              >
            </div>
            <div
              class="rounded-md bg-light-surface-container-low border border-light-outline-variant p-gutter-md flex flex-col gap-gutter-xs"
            >
              <span
                data-design-text-token="label-md"
                class="font-label text-label-md text-light-on-surface-variant"
                >Energy</span
              >
              <span
                data-design-text-token="mono-sm"
                class="font-mono text-mono-sm text-light-on-surface tabular-nums"
                >190 kcal</span
              >
            </div>
          </div>
        </section>

        <!-- Size Selection -->
        <section
          aria-labelledby="size-heading"
          class="flex flex-col gap-gutter-sm border-t border-light-outline-variant pt-gutter-lg"
        >
          <div class="flex items-baseline justify-between">
            <h2
              id="size-heading"
              data-design-text-token="title-md"
              class="font-body text-title-md text-light-on-surface"
            >
              Cup Size
            </h2>
            <span
              data-design-text-token="label-md"
              class="font-label text-label-md text-light-on-surface-variant"
              >Required</span
            >
          </div>

          <div class="grid grid-cols-3 gap-gutter-sm">
            <button
              type="button"
              data-size-delta="-0.50"
              aria-pressed="false"
              class="size-option p-gutter-md rounded-md bg-light-surface-container-lowest border border-light-outline-variant text-left hover:bg-light-surface-container-low transition-colors duration-state-change ease-state-change"
              @click="triggerHaptic('medium')"
            >
              <span
                data-design-text-token="label-lg"
                class="block font-label text-label-lg text-light-on-surface"
                >8 oz</span
              >
              <span
                data-design-text-token="mono-sm"
                class="block font-mono text-mono-sm text-light-on-surface-variant tabular-nums"
                >-$0.50</span
              >
            </button>

            <button
              type="button"
              data-size-delta="0"
              aria-pressed="true"
              class="size-option p-gutter-md rounded-md bg-light-surface-variant border border-light-primary text-left transition-colors duration-state-change ease-state-change"
              @click="triggerHaptic('medium')"
            >
              <span
                data-design-text-token="label-lg"
                class="block font-label text-label-lg text-light-primary"
                >12 oz</span
              >
              <span
                data-design-text-token="mono-sm"
                class="block font-mono text-mono-sm text-light-primary tabular-nums"
                >Standard</span
              >
            </button>

            <button
              type="button"
              data-size-delta="0.75"
              aria-pressed="false"
              class="size-option p-gutter-md rounded-md bg-light-surface-container-lowest border border-light-outline-variant text-left hover:bg-light-surface-container-low transition-colors duration-state-change ease-state-change"
              @click="triggerHaptic('medium')"
            >
              <span
                data-design-text-token="label-lg"
                class="block font-label text-label-lg text-light-on-surface"
                >16 oz</span
              >
              <span
                data-design-text-token="mono-sm"
                class="block font-mono text-mono-sm text-light-on-surface-variant tabular-nums"
                >+$0.75</span
              >
            </button>
          </div>
        </section>

        <!-- Milk Selection -->
        <section
          aria-labelledby="milk-heading"
          class="flex flex-col gap-gutter-sm border-t border-light-outline-variant pt-gutter-lg"
        >
          <h2
            id="milk-heading"
            data-design-text-token="title-md"
            class="font-body text-title-md text-light-on-surface"
          >
            Milk Choice
          </h2>
          <div class="flex flex-wrap gap-gutter-sm">
            <button
              type="button"
              aria-pressed="true"
              class="milk-chip inline-flex items-center px-gutter-lg py-gutter-sm rounded-full bg-light-primary text-light-on-primary font-label transition-colors duration-state-change ease-state-change"
              @click="triggerHaptic('medium')"
            >
              <span data-design-text-token="label-md" class="text-label-md font-label"
                >Barista Oat</span
              >
            </button>
            <button
              type="button"
              aria-pressed="false"
              class="milk-chip inline-flex items-center px-gutter-lg py-gutter-sm rounded-full bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface hover:bg-light-surface-container-high font-label transition-colors duration-state-change ease-state-change"
              @click="triggerHaptic('medium')"
            >
              <span data-design-text-token="label-md" class="text-label-md font-label"
                >Whole Jersey</span
              >
            </button>
            <button
              type="button"
              aria-pressed="false"
              class="milk-chip inline-flex items-center px-gutter-lg py-gutter-sm rounded-full bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface hover:bg-light-surface-container-high font-label transition-colors duration-state-change ease-state-change"
              @click="triggerHaptic('medium')"
            >
              <span data-design-text-token="label-md" class="text-label-md font-label">Almond</span>
            </button>
          </div>
        </section>
      </main>

      <!-- Sticky Order Action Dock -->
      <footer
        class="fixed bottom-0 left-0 right-0 z-30 bg-light-surface border-t border-light-outline-variant"
      >
        <div
          class="w-full max-w-md mx-auto px-page-margin py-gutter-md flex items-center justify-between gap-gutter-md"
        >
          <!-- COMPONENT: stepper-standard -->
          <div
            role="group"
            aria-labelledby="stp-detail-label"
            data-component-id="stepper-standard"
            data-component-type="stepper"
            data-component-variant="standard"
            class="inline-flex items-center gap-gutter-sm p-gutter-xs rounded-full bg-light-surface-container-low border border-light-outline-variant shrink-0"
          >
            <span
              id="stp-detail-label"
              data-design-text-token="label-md"
              class="sr-only font-label text-label-md"
              >Quantity</span
            >
            <button
              id="qty-dec"
              type="button"
              aria-label="Decrease quantity"
              disabled
              class="inline-flex items-center justify-center w-8 h-8 rounded-full bg-light-surface-container-lowest text-light-on-surface disabled:opacity-40"
              @click="triggerHaptic('medium')"
            >
              <IconRemove class="text-title-md shrink-0" aria-hidden="true" />
            </button>
            <input
              id="qty-input"
              type="number"
              inputmode="numeric"
              min="1"
              max="10"
              step="1"
              value="1"
              aria-label="Quantity"
              class="w-8 text-center bg-transparent border-0 p-0 font-mono text-mono-md text-light-on-surface tabular-nums focus:ring-0"
            />
            <button
              id="qty-inc"
              type="button"
              aria-label="Increase quantity"
              class="inline-flex items-center justify-center w-8 h-8 rounded-full bg-light-surface-container-lowest text-light-on-surface hover:bg-light-surface-container-high"
              @click="triggerHaptic('medium')"
            >
              <IconAdd class="text-title-md shrink-0" aria-hidden="true" />
            </button>
          </div>

          <router-link to="/checkout">
            <button
              id="add-to-order-btn"
              data-component-id="button-primary"
              data-component-type="button"
              data-component-variant="primary"
              type="button"
              class="flex-1 inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-gutter-md rounded-full bg-light-primary text-light-on-primary font-label hover:bg-light-primary-container active:scale-95 transition-colors duration-state-change ease-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
              @click="triggerHaptic('heavy')"
            >
              <span
                id="add-order-label"
                data-design-text-token="label-lg"
                class="text-label-lg font-label tabular-nums"
                >Add to order · $5.75</span
              >
            </button>
          </router-link>
        </div>
      </footer>

      <!-- Order Confirmation Toast -->
      <div
        id="order-toast"
        role="status"
        class="hidden fixed bottom-24 left-1/2 -translate-x-1/2 z-40 px-gutter-lg py-gutter-sm rounded-full bg-light-inverse-surface text-light-inverse-on-surface shadow-lg"
      >
        <span data-design-text-token="label-md" class="font-label text-label-md"
          >Added to your laCaafee order</span
        >
      </div>
    </div>
  </body>
</template>
