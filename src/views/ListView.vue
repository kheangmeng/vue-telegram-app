<script setup lang="ts">
import { onMounted, onUnmounted } from 'vue'
import { useRouter } from 'vue-router'
import { useTelegram } from '../composables/useTelegram'
import { useNativeQrScanner } from '../composables/useNativeQrScanner'
import { publicAssetUrl } from '../utils/assets'
import IconClose from '~icons/material-symbols/close'
import IconQrCode2 from '~icons/material-symbols/qr-code-2'
import IconQrCodeScanner from '~icons/material-symbols/qr-code-scanner'

const router = useRouter()
const { triggerHaptic, showBackButton, hideBackButton, showAlert } = useTelegram()
const { isSupported, isScanning, scannedValue, errorMessage, scanQrCode, clearResult } =
  useNativeQrScanner()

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

const categories = [
  'Espresso',
  'Cappuccino',
  'Latte',
  'Mocha',
  'Americano',
  'Macchiato',
  'Flat White',
  'Affogato',
  'Irish Coffee',
  'Iced Coffee',
]
const items = [
  {
    name: 'Velvet Cortado',
    price: '$5.75',
    desc: 'Equal parts double ristretto and silky textured milk.',
    img: 'Velvet Cortado.jpg',
  },
  {
    name: 'Espresso Tonic',
    price: '$5.50',
    desc: 'Chilled single-origin espresso, botanical tonic, citrus.',
    img: 'Espresso Tonic.jpg',
  },
  {
    name: 'Uji Oat Matcha',
    price: '$6.00',
    desc: 'First-harvest Kyoto green tea whisked over cold oat milk.',
    img: 'Uji Oat Matcha.jpg',
  },
  {
    name: 'Almond Croissant',
    price: '$4.75',
    desc: 'Twice-baked butter pastry with frangipane and almonds.',
    img: 'Almond Croissant.jpg',
  },
  {
    name: 'Cardamom Knot',
    price: '$4.25',
    desc: 'Hand-braided Swedish brioche with crushed cardamom pods.',
    img: 'Cardamom Knot.jpg',
  },
]
</script>

<template>
  <body class="bg-light-surface text-light-on-surface font-body antialiased">
    <div
      class="min-h-[884px] w-full max-w-md mx-auto bg-light-surface flex flex-col pb-28"
      data-stitch-vh="min-h-[884px]===min-h-screen"
    >
      <!-- Top Header -->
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

        <!-- COMPONENT: chip-with-icon -->
        <button
          id="header-scan-btn"
          data-component-id="chip-with-icon"
          data-component-type="chip"
          data-component-variant="with-icon"
          type="button"
          class="inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-sm rounded-full bg-light-surface-container-lowest border border-light-outline-variant text-light-primary hover:bg-light-surface-variant font-label transition-colors duration-state-change ease-state-change shrink-0"
          @click="handleScanQrCode"
        >
          <IconQrCodeScanner class="text-title-md shrink-0" aria-hidden="true" />
          <span
            id="header-scan-label"
            data-design-text-token="label-md"
            class="text-label-md font-label"
            >Scan Table</span
          >
        </button>
      </header>

      <main class="flex-1 px-page-margin pt-gutter-lg flex flex-col gap-gutter-xl">
        <!-- Editorial Greeting -->
        <section class="flex flex-col gap-gutter-xs">
          <!-- COMPONENT: typography-display -->
          <h1
            data-component-id="typography-display"
            data-component-type="typography"
            data-component-variant="display"
            data-design-text-token="display-lg-mobile"
            class="font-display text-display-lg-mobile text-light-on-surface text-balance"
          >
            Morning Pour &amp; Pastry
          </h1>
          <p
            data-design-text-token="body-md"
            class="font-body text-body-md text-light-on-surface-variant text-pretty"
          >
            Roasted in small batches each Tuesday. Order from your seat by scanning your table QR.
          </p>
        </section>

        <!-- Featured Seasonal Drink -->
        <section aria-labelledby="featured-heading" class="flex flex-col gap-gutter-md">
          <div class="flex items-baseline justify-between">
            <h2
              id="featured-heading"
              data-design-text-token="label-md"
              class="font-label text-label-md text-light-secondary uppercase tracking-wider"
            >
              Barista Pick
            </h2>
            <span
              data-design-text-token="mono-sm"
              class="font-mono text-mono-sm text-light-on-surface-variant"
              >Ready in 4 min</span
            >
          </div>

          <router-link
            to="/detail"
            class="block focus-visible:outline focus-visible:outline-2 focus-visible:outline-light-primary rounded-md"
            @click="triggerHaptic('light')"
          >
            <!-- COMPONENT: card-elevated -->
            <article
              data-component-id="card-elevated"
              data-component-type="card"
              data-component-variant="elevated"
              class="w-full rounded-md bg-light-surface-container-lowest border border-light-outline-variant overflow-hidden hover:bg-light-surface-container-low transition-colors duration-state-change ease-state-change"
            >
              <img
                :src="publicAssetUrl('Honey Oat Latte.jpg')"
                alt="Honey Oat Latte with rosetta art"
                class="w-full h-44 object-cover"
              />
              <div class="p-gutter-lg flex flex-col gap-gutter-xs">
                <header class="flex items-baseline justify-between gap-gutter-sm">
                  <h3
                    data-design-text-token="title-lg"
                    class="font-title text-title-lg text-light-on-surface"
                  >
                    Honey Oat Latte
                  </h3>
                  <span
                    data-design-text-token="mono-md"
                    class="font-mono text-mono-md text-light-primary tabular-nums"
                    >$5.75</span
                  >
                </header>
                <p
                  data-design-text-token="body-md"
                  class="font-body text-body-md text-light-on-surface-variant text-pretty"
                >
                  Wildflower honey, steamed barista oat milk, double Ethiopian espresso.
                </p>
              </div>
            </article>
          </router-link>
        </section>

        <section aria-label="Menu categories" class="flex flex-col gap-gutter-md">
          <div class="flex items-center gap-gutter-sm overflow-x-auto pb-gutter-xs">
            <button
              data-component-id="chip-action"
              data-component-type="chip"
              data-component-variant="filter"
              data-category="all"
              aria-pressed="true"
              type="button"
              class="category-chip shrink-0 inline-flex items-center px-gutter-lg py-gutter-sm rounded-full bg-light-primary text-light-on-primary font-label transition-colors duration-state-change ease-state-change"
              @click="triggerHaptic('medium')"
            >
              <span data-design-text-token="label-md" class="text-label-md font-label"
                >All Menu</span
              >
            </button>

            <button
              v-for="category in categories"
              :key="category"
              data-component-id="chip-filter-unselected"
              data-component-type="chip"
              data-component-variant="filter"
              data-category="espresso"
              aria-pressed="false"
              type="button"
              class="category-chip shrink-0 inline-flex items-center px-gutter-lg py-gutter-sm rounded-full bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface hover:bg-light-surface-container-high font-label transition-colors duration-state-change ease-state-change"
              @click="triggerHaptic('medium')"
            >
              <span data-design-text-token="label-md" class="text-label-md font-label">{{
                category
              }}</span>
            </button>
          </div>

          <!-- Menu Items List -->
          <div id="menu-items-list" class="grid grid-cols-1 gap-gutter-md">
            <!-- COMPONENT: card-interactive -->
            <router-link
              v-for="item in items"
              :key="item.name"
              to="/detail"
              data-component-id="card-interactive"
              data-component-type="card"
              data-component-variant="interactive"
              :data-item-category="item.name"
              class="menu-item w-full flex items-center gap-gutter-md p-gutter-md rounded-md bg-light-surface-container-lowest border border-light-outline-variant hover:bg-light-surface-container-low transition-colors duration-state-change ease-state-change"
              @click="triggerHaptic('light')"
            >
              <img
                :src="publicAssetUrl(item.img)"
                :alt="item.name"
                class="w-20 h-20 rounded-sm object-cover shrink-0"
              />
              <div class="flex-1 min-w-0 flex flex-col gap-gutter-xs">
                <header class="flex items-baseline justify-between gap-gutter-sm">
                  <h3
                    data-design-text-token="title-lg"
                    class="font-title text-title-lg text-light-on-surface"
                  >
                    {{ item.name }}
                  </h3>
                  <span
                    data-design-text-token="mono-md"
                    class="font-mono text-mono-md text-light-primary tabular-nums shrink-0"
                    >{{ item.price }}</span
                  >
                </header>
                <p
                  data-design-text-token="body-sm"
                  class="font-body text-body-sm text-light-on-surface-variant"
                >
                  {{ item.desc }}
                </p>
              </div>
            </router-link>
          </div>
        </section>
      </main>

      <!-- Floating Scan Table QR Button -->
      <div class="fixed bottom-gutter-lg right-gutter-lg z-30">
        <!-- COMPONENT: button-with-icon -->
        <button
          id="fab-scan-btn"
          data-component-id="button-with-icon"
          data-component-type="button"
          data-component-variant="with-icon"
          type="button"
          class="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-gutter-md rounded-full bg-light-primary text-light-on-primary font-label shadow-lg hover:bg-light-primary-container active:scale-95 transition-colors duration-state-change ease-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
          @click="handleScanQrCode"
        >
          <IconQrCodeScanner class="text-title-lg shrink-0" aria-hidden="true" />
          <span data-design-text-token="label-lg" class="text-label-lg font-label"
            >Scan table QR</span
          >
        </button>
      </div>

      <!-- Table QR Scanner Modal -->
      <div
        id="qr-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="qr-modal-title"
        class="hidden fixed inset-0 z-40 bg-light-on-surface/50 flex items-end justify-center p-gutter-lg"
      >
        <div
          class="w-full max-w-md rounded-xl bg-light-surface border border-light-outline-variant p-gutter-xl flex flex-col gap-gutter-lg"
        >
          <div class="flex items-center justify-between gap-gutter-md">
            <h2
              id="qr-modal-title"
              data-design-text-token="headline-md"
              class="font-headline text-headline-md text-light-on-surface"
            >
              Scan Table QR
            </h2>
            <button
              id="close-qr-modal"
              data-component-id="button-icon"
              data-component-type="button"
              data-component-variant="icon"
              type="button"
              aria-label="Close scanner"
              class="inline-flex items-center justify-center w-10 h-10 rounded-full bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface hover:bg-light-surface-container-high"
            >
              <IconClose class="text-title-md shrink-0" aria-hidden="true" />
            </button>
          </div>

          <div
            class="rounded-md bg-light-inverse-surface text-light-inverse-on-surface p-gutter-xl flex flex-col items-center justify-center gap-gutter-md border border-light-outline"
          >
            <IconQrCode2
              class="text-display-lg text-light-secondary-container shrink-0"
              aria-hidden="true"
            />
            <p data-design-text-token="body-md" class="font-body text-body-md text-center">
              Point your camera at the brass emblem on your café table to link your order.
            </p>
          </div>

          <div class="flex flex-col gap-gutter-sm">
            <span
              data-design-text-token="label-md"
              class="font-label text-label-md text-light-on-surface-variant"
              >Or choose a table manually</span
            >
            <div class="grid grid-cols-2 gap-gutter-sm">
              <button
                type="button"
                data-table="Table 04"
                class="table-pick-btn px-gutter-md py-gutter-sm rounded-md bg-light-surface-container-lowest border border-light-outline-variant hover:bg-light-surface-variant text-left"
              >
                <span
                  data-design-text-token="label-md"
                  class="font-label text-label-md text-light-on-surface"
                  >Table 04 · Window</span
                >
              </button>
              <button
                type="button"
                data-table="Table 08"
                class="table-pick-btn px-gutter-md py-gutter-sm rounded-md bg-light-surface-container-lowest border border-light-outline-variant hover:bg-light-surface-variant text-left"
              >
                <span
                  data-design-text-token="label-md"
                  class="font-label text-label-md text-light-on-surface"
                  >Table 08 · Patio</span
                >
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  </body>
</template>
