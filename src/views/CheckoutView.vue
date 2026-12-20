<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'
import { useRouter } from 'vue-router'
import { toast } from 'vue-sonner'
import { copyTextToClipboard } from '@tma.js/sdk-vue'
import { useBiometry } from '../composables/useBiometry'
import { useTelegram } from '../composables/useTelegram'
import { publicAssetUrl } from '../utils/assets'
import IconAccountBalanceOutline from '~icons/material-symbols/account-balance-outline'
import IconAdd from '~icons/material-symbols/add'
import IconAddPhotoAlternateOutline from '~icons/material-symbols/add-photo-alternate-outline'
import IconContentCopyOutline from '~icons/material-symbols/content-copy-outline'
import IconCreditCardOutline from '~icons/material-symbols/credit-card-outline'
import IconLockOutline from '~icons/material-symbols/lock-outline'
import IconQrCodeScanner from '~icons/material-symbols/qr-code-scanner'
import IconRemove from '~icons/material-symbols/remove'
import IconTableRestaurantOutline from '~icons/material-symbols/table-restaurant-outline'

const router = useRouter()
const {
  triggerHaptic,
  triggerHapticNotify,
  showBackButton,
  hideBackButton,
  showMainButton,
  hideMainButton,
  showSecondaryButton,
  hideSecondaryButton,
  setMainButtonState,
  showAlert,
} = useTelegram()
const {
  isAvailable,
  biometryType,
  isAccessGranted,
  isBusy,
  statusMessage,
  errorMessage,
  authToken,
  authenticate,
  openBiometrySettings,
} = useBiometry()
const isSubmitting = ref(false)

const handleAuth = async () => {
  triggerHaptic('soft')
  const res = await authenticate('Verify your identity')
  if (errorMessage.value) {
    return showAlert(errorMessage.value)
  }
  if (res?.status === 'authorized') {
    handleMainButtonClick()
  }
}
const handleMainButtonClick = async () => {
  if (isSubmitting.value) return
  isSubmitting.value = true
  setMainButtonState({ isEnabled: false, isLoaderVisible: true })

  try {
    triggerHapticNotify('success')
    toast.info('Cashier confirm payment soon!', {
      description: 'Your order start preparing.',
    })
    router.replace('/payment-success')
  } finally {
    isSubmitting.value = false
    setMainButtonState({ isEnabled: true, isLoaderVisible: false })
  }
}
const handleSecondaryButtonClick = async () => {
  triggerHaptic('rigid')
  router.push('/list')
}
onMounted(() => {
  showMainButton(`Pay $12.97`, handleAuth)
  showBackButton(`Back`, () => {
    triggerHaptic('light')
    router.go(-1)
  })
  showSecondaryButton(`Cancel`, handleSecondaryButtonClick)
})

onUnmounted(() => {
  hideMainButton(handleAuth)
  hideSecondaryButton(handleSecondaryButtonClick)
  hideBackButton()
})

const orderItems = [
  {
    name: 'Honey Oat Latte',
    desc: '12 oz · Barista Oat',
    price: '$5.75',
    img: 'Honey Oat Latte.jpg',
  },
  {
    name: 'Almond Croissant',
    desc: 'Warmed · Flaked Almonds',
    price: '$4.75',
    img: 'Almond Croissant.jpg',
  },
]
const tips = [
  { rate: 0, label: 'None' },
  { rate: 0.1, label: '10%' },
  { rate: 0.15, label: '15%' },
  { rate: 0.2, label: '20%' },
]

const handleCopyAccountName = (val: string) => {
  copyTextToClipboard(val)
  triggerHaptic('medium')
  toast.success('Account Name Copied!')
}
const handleCopyAccountNumber = (val: string) => {
  copyTextToClipboard(val)
  triggerHaptic('medium')
  toast.success('Account Number Copied!')
}
</script>

<template>
  <body class="bg-light-surface text-light-on-surface font-body antialiased">
    <div
      class="min-h-[884px] w-full max-w-md mx-auto bg-light-surface flex flex-col pb-28"
      data-stitch-vh="min-h-[884px]===min-h-screen"
    >
      <!-- Contextual Header -->
      <header
        class="sticky top-0 z-20 bg-light-surface border-b border-light-outline-variant px-page-margin py-gutter-md flex items-center justify-between gap-gutter-md"
      >
        <!-- COMPONENT: button-icon -->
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

        <span
          data-design-text-token="title-md"
          class="font-body text-title-md text-light-on-surface-variant"
          >Your Order</span
        >

        <!-- COMPONENT: chip-with-icon -->
        <!-- <button
          id="checkout-scan-btn"
          data-component-id="chip-with-icon"
          data-component-type="chip"
          data-component-variant="with-icon"
          type="button"
          class="inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-sm rounded-full bg-light-surface-container-lowest border border-light-outline-variant text-light-primary hover:bg-light-surface-variant font-label transition-colors duration-state-change ease-state-change shrink-0"
          @click="triggerHaptic('medium')"
        >
          <IconQrCodeScanner class="text-title-md shrink-0" aria-hidden="true" />
          <span
            id="checkout-table-chip"
            data-design-text-token="label-md"
            class="text-label-md font-label"
            >Table 04</span
          >
        </button> -->
      </header>

      <main class="flex-1 px-page-margin pt-gutter-lg flex flex-col gap-gutter-xl">
        <!-- Title & Table Service Banner -->
        <section class="flex flex-col gap-gutter-md">
          <!-- COMPONENT: typography-display -->
          <h1
            data-component-id="typography-display"
            data-component-type="typography"
            data-component-variant="display"
            data-design-text-token="display-lg-mobile"
            class="font-display text-display-lg-mobile text-light-on-surface text-balance"
          >
            Table Service
          </h1>

          <div
            class="rounded-md bg-light-surface-container-low border border-light-outline-variant p-gutter-md flex items-center justify-between gap-gutter-md"
          >
            <div class="flex items-center gap-gutter-md min-w-0">
              <div
                class="w-10 h-10 rounded-full bg-light-secondary-container text-light-on-secondary-container inline-flex items-center justify-center shrink-0"
              >
                <IconTableRestaurantOutline class="text-title-lg shrink-0" aria-hidden="true" />
              </div>
              <div class="flex flex-col min-w-0">
                <span
                  id="service-location-title"
                  data-design-text-token="label-lg"
                  class="font-label text-label-lg text-light-on-surface"
                  >Table 04 · Window Booth</span
                >
                <span
                  data-design-text-token="body-sm"
                  class="font-body text-body-sm text-light-on-surface-variant"
                  >Delivered to your seat in ~6 min</span
                >
              </div>
            </div>
            <button
              id="switch-service-btn"
              type="button"
              class="px-gutter-md py-gutter-xs rounded-full bg-light-surface-container-lowest border border-light-outline-variant text-light-primary hover:bg-light-surface-variant shrink-0"
              @click="triggerHaptic('heavy')"
            >
              <span data-design-text-token="label-md" class="font-label text-label-md">Switch</span>
            </button>
          </div>
        </section>

        <!-- Cart Items -->
        <section aria-labelledby="bag-heading" class="flex flex-col gap-gutter-md">
          <div class="flex items-baseline justify-between">
            <h2
              id="bag-heading"
              data-design-text-token="label-md"
              class="font-label text-label-md text-light-secondary uppercase tracking-wider"
            >
              Order Items
            </h2>
            <router-link
              to="/list"
              class="text-light-primary hover:underline"
              @click="triggerHaptic('light')"
            >
              <span data-design-text-token="label-md" class="font-label text-label-md"
                >Add more</span
              >
            </router-link>
          </div>

          <div class="grid grid-cols-1 gap-gutter-md">
            <article
              v-for="item in orderItems"
              :key="item.name"
              class="cart-row rounded-md bg-light-surface-container-lowest border border-light-outline-variant p-gutter-md flex items-center gap-gutter-md"
              data-unit-price="5.75"
            >
              <img
                :src="publicAssetUrl(item.img)"
                alt="Honey Oat Latte"
                class="w-16 h-16 rounded-sm object-cover shrink-0"
              />
              <div class="flex-1 min-w-0 flex flex-col gap-gutter-xs">
                <div class="flex items-baseline justify-between gap-gutter-sm">
                  <h3
                    data-design-text-token="title-lg"
                    class="font-title text-title-lg text-light-on-surface"
                  >
                    {{ item.name }}
                  </h3>
                  <span
                    data-design-text-token="mono-md"
                    class="row-total font-mono text-mono-md text-light-primary tabular-nums shrink-0"
                    >{{ item.price }}</span
                  >
                </div>
                <p
                  data-design-text-token="body-sm"
                  class="font-body text-body-sm text-light-on-surface-variant"
                >
                  {{ item.desc }}
                </p>
                <div class="pt-gutter-xs">
                  <div
                    role="group"
                    aria-label="Honey Oat Latte quantity"
                    data-component-id="stepper-standard"
                    data-component-type="stepper"
                    data-component-variant="standard"
                    class="inline-flex items-center gap-gutter-sm p-gutter-xs rounded-full bg-light-surface-container-low border border-light-outline-variant"
                  >
                    <button
                      type="button"
                      aria-label="Decrease quantity"
                      class="qty-dec inline-flex items-center justify-center w-7 h-7 rounded-full bg-light-surface-container-lowest text-light-on-surface disabled:opacity-40"
                      disabled
                      @click="triggerHaptic('medium')"
                    >
                      <IconRemove class="text-title-md shrink-0" aria-hidden="true" />
                    </button>
                    <input
                      type="number"
                      min="1"
                      max="10"
                      value="1"
                      aria-label="Quantity"
                      class="qty-val w-7 text-center bg-transparent border-0 p-0 font-mono text-mono-sm text-light-on-surface tabular-nums focus:ring-0"
                    />
                    <button
                      type="button"
                      aria-label="Increase quantity"
                      class="qty-inc inline-flex items-center justify-center w-7 h-7 rounded-full bg-light-surface-container-lowest text-light-on-surface hover:bg-light-surface-container-high"
                      @click="triggerHaptic('medium')"
                    >
                      <IconAdd class="text-title-md shrink-0" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </div>
            </article>
          </div>
        </section>

        <!-- Barista Tip -->
        <section
          aria-labelledby="tip-heading"
          class="flex flex-col gap-gutter-sm border-t border-light-outline-variant pt-gutter-lg"
        >
          <div class="flex items-baseline justify-between">
            <h2
              id="tip-heading"
              data-design-text-token="title-md"
              class="font-body text-title-md text-light-on-surface"
            >
              Barista Tip
            </h2>
            <span
              id="tip-display"
              data-design-text-token="mono-sm"
              class="font-mono text-mono-sm text-light-on-surface-variant tabular-nums"
              >15% ($1.58)</span
            >
          </div>
          <div class="grid grid-cols-4 gap-gutter-sm">
            <button
              v-for="tip in tips"
              :key="tip.rate"
              type="button"
              data-tip-rate="0"
              aria-pressed="false"
              class="tip-btn py-gutter-sm rounded-full bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface hover:bg-light-surface-container-high transition-colors duration-state-change ease-state-change"
              @click="triggerHaptic('medium')"
            >
              <span data-design-text-token="label-md" class="font-label text-label-md">{{
                tip.label
              }}</span>
            </button>
          </div>
        </section>

        <!-- Payment Method -->
        <section
          aria-labelledby="payment-heading"
          class="flex flex-col gap-gutter-sm border-t border-light-outline-variant pt-gutter-lg"
        >
          <div class="flex items-center justify-between">
            <h2
              id="payment-heading"
              data-design-text-token="title-md"
              class="font-body text-title-md text-light-on-surface"
            >
              Payment Method
            </h2>
            <div class="inline-flex items-center gap-gutter-xs text-light-on-surface-variant">
              <IconLockOutline class="text-body-md shrink-0" aria-hidden="true" />
              <span data-design-text-token="body-sm" class="font-body text-body-sm">Encrypted</span>
            </div>
          </div>

          <div class="grid grid-cols-1 gap-gutter-sm">
            <button
              type="button"
              data-pay-method="card"
              aria-pressed="false"
              class="pay-method-btn w-full rounded-md bg-light-surface-container-lowest border border-light-outline-variant p-gutter-md flex items-center justify-between gap-gutter-md text-left hover:bg-light-surface-container-low transition-colors duration-state-change ease-state-change"
            >
              <div class="flex items-center gap-gutter-md">
                <div
                  class="w-10 h-7 rounded-sm bg-light-surface-container border border-light-outline-variant inline-flex items-center justify-center shrink-0"
                >
                  <IconCreditCardOutline
                    class="text-title-md text-light-on-surface shrink-0"
                    aria-hidden="true"
                  />
                </div>
                <div class="flex flex-col">
                  <span
                    data-design-text-token="label-lg"
                    class="font-label text-label-lg text-light-on-surface"
                    >Visa ending in 4242</span
                  >
                  <span
                    data-design-text-token="body-sm"
                    class="font-body text-body-sm text-light-on-surface-variant"
                    >Apple Pay &amp; cards accepted</span
                  >
                </div>
              </div>
              <span
                data-design-text-token="label-md"
                class="pay-method-badge font-label text-label-md text-light-on-surface-variant"
                >Saved</span
              >
            </button>

            <div
              data-pay-method="bank"
              class="pay-method-bank-box rounded-md bg-light-surface-variant border border-light-primary p-gutter-md flex flex-col gap-gutter-md"
            >
              <button
                type="button"
                data-pay-method="bank"
                aria-pressed="true"
                class="pay-method-btn w-full flex items-center justify-between gap-gutter-md text-left"
              >
                <div class="flex items-center gap-gutter-md">
                  <div
                    class="w-10 h-7 rounded-sm bg-light-surface-container-lowest border border-light-outline-variant inline-flex items-center justify-center shrink-0"
                  >
                    <IconAccountBalanceOutline
                      class="text-title-md text-light-primary shrink-0"
                      aria-hidden="true"
                    />
                  </div>
                  <div class="flex flex-col">
                    <span
                      data-design-text-token="label-lg"
                      class="font-label text-label-lg text-light-on-surface"
                      >Instant Bank Transfer</span
                    >
                    <span
                      data-design-text-token="body-sm"
                      class="font-body text-body-sm text-light-on-surface-variant"
                      >Pay directly from your bank</span
                    >
                  </div>
                </div>
                <span
                  data-design-text-token="label-md"
                  class="pay-method-badge font-label text-label-md text-light-primary"
                  >Selected</span
                >
              </button>

              <div class="flex flex-col gap-gutter-xs">
                <label
                  for="bank-select"
                  data-design-text-token="label-md"
                  class="font-label text-label-md text-light-on-surface"
                  >Choose bank</label
                >
                <select
                  id="bank-select"
                  name="bank"
                  class="custom-select w-full rounded-md bg-light-surface-container-lowest border border-light-outline-variant px-gutter-md py-gutter-sm font-body text-body-md text-light-on-surface focus:border-light-primary focus:ring-1 focus:ring-light-primary"
                >
                  <option value selected>Select your bank</option>
                  <option value="chase">ABA</option>
                  <option value="bofa">ACLEDA</option>
                  <option value="wells-fargo">PPCB</option>
                  <option value="citibank">AMK</option>
                  <option value="capital-one">Wing</option>
                </select>
              </div>

              <div class="flex flex-col gap-gutter-xs">
                <label
                  for="bank-account-name"
                  data-design-text-token="label-md"
                  class="font-label text-label-md text-light-on-surface"
                  >Account name</label
                >
                <div
                  class="flex items-center gap-gutter-xs rounded-md bg-light-surface-container border border-light-outline-variant px-gutter-md py-gutter-sm"
                >
                  <input
                    id="bank-account-name"
                    type="text"
                    value="laCaafee Roastery LLC"
                    disabled
                    class="flex-1 min-w-0 bg-transparent border-0 p-0 font-body text-body-md text-light-on-surface-variant focus:ring-0 cursor-not-allowed"
                  />
                  <button
                    type="button"
                    data-copy-target="bank-account-name"
                    aria-label="Copy account name"
                    class="copy-field-btn inline-flex items-center justify-center w-8 h-8 rounded-full text-light-primary hover:bg-light-surface-container-high transition-colors duration-state-change ease-state-change shrink-0"
                    @click="handleCopyAccountName('laCaafee Roastery LLC')"
                  >
                    <IconContentCopyOutline class="text-title-md shrink-0" aria-hidden="true" />
                  </button>
                </div>
              </div>

              <div class="flex flex-col gap-gutter-xs">
                <label
                  for="bank-account-number"
                  data-design-text-token="label-md"
                  class="font-label text-label-md text-light-on-surface"
                  >Account number</label
                >
                <div
                  class="flex items-center gap-gutter-xs rounded-md bg-light-surface-container border border-light-outline-variant px-gutter-md py-gutter-sm"
                >
                  <input
                    id="bank-account-number"
                    type="text"
                    value="0048 9210 7341"
                    disabled
                    class="flex-1 min-w-0 bg-transparent border-0 p-0 font-mono text-mono-md text-light-on-surface-variant tabular-nums focus:ring-0 cursor-not-allowed"
                  />
                  <button
                    type="button"
                    data-copy-target="bank-account-number"
                    aria-label="Copy account number"
                    class="copy-field-btn inline-flex items-center justify-center w-8 h-8 rounded-full text-light-primary hover:bg-light-surface-container-high transition-colors duration-state-change ease-state-change shrink-0"
                    @click="handleCopyAccountNumber('0048 9210 7341')"
                  >
                    <IconContentCopyOutline class="text-title-md shrink-0" aria-hidden="true" />
                  </button>
                </div>
              </div>

              <div class="flex flex-col gap-gutter-xs">
                <span
                  data-design-text-token="label-md"
                  class="font-label text-label-md text-light-on-surface"
                  >Transfer receipt</span
                >
                <input id="transfer-receipt-input" type="file" accept="image/*" class="sr-only" />
                <label
                  for="transfer-receipt-input"
                  class="w-full rounded-md border border-dashed border-light-outline bg-light-surface-container-lowest p-gutter-md flex items-center gap-gutter-md cursor-pointer hover:bg-light-surface-container-low transition-colors duration-state-change ease-state-change"
                >
                  <div
                    class="w-10 h-10 rounded-full bg-light-surface-container text-light-primary inline-flex items-center justify-center shrink-0"
                  >
                    <IconAddPhotoAlternateOutline
                      class="text-title-lg shrink-0"
                      aria-hidden="true"
                    />
                  </div>
                  <div class="flex-1 min-w-0 flex flex-col">
                    <span
                      id="receipt-upload-title"
                      data-design-text-token="label-md"
                      class="font-label text-label-md text-light-on-surface"
                      >Upload payment screenshot</span
                    >
                    <span
                      id="receipt-upload-meta"
                      data-design-text-token="body-sm"
                      class="font-body text-body-sm text-light-on-surface-variant"
                      >JPG or PNG up to 5 MB</span
                    >
                  </div>
                </label>
              </div>
            </div>
          </div>
        </section>

        <!-- Order Summary -->
        <section
          aria-labelledby="summary-heading"
          class="rounded-md bg-light-surface-container-low border border-light-outline-variant p-gutter-lg flex flex-col gap-gutter-sm"
        >
          <h2
            id="summary-heading"
            data-design-text-token="label-md"
            class="font-label text-label-md text-light-secondary uppercase tracking-wider"
          >
            Order Summary
          </h2>

          <div class="flex items-baseline justify-between">
            <span
              data-design-text-token="body-md"
              class="font-body text-body-md text-light-on-surface-variant"
              >Subtotal</span
            >
            <span
              id="summary-subtotal"
              data-design-text-token="mono-md"
              class="font-mono text-mono-md text-light-on-surface tabular-nums"
              >$10.50</span
            >
          </div>
          <div class="flex items-baseline justify-between">
            <span
              data-design-text-token="body-md"
              class="font-body text-body-md text-light-on-surface-variant"
              >Estimated Tax</span
            >
            <span
              id="summary-tax"
              data-design-text-token="mono-md"
              class="font-mono text-mono-md text-light-on-surface tabular-nums"
              >$0.89</span
            >
          </div>
          <div class="flex items-baseline justify-between">
            <span
              data-design-text-token="body-md"
              class="font-body text-body-md text-light-on-surface-variant"
              >Barista Tip</span
            >
            <span
              id="summary-tip"
              data-design-text-token="mono-md"
              class="font-mono text-mono-md text-light-on-surface tabular-nums"
              >$1.58</span
            >
          </div>
          <div
            class="border-t border-light-outline-variant pt-gutter-sm flex items-baseline justify-between"
          >
            <span
              data-design-text-token="title-lg"
              class="font-title text-title-lg text-light-on-surface"
              >Total</span
            >
            <span
              id="summary-total"
              data-design-text-token="mono-md"
              class="font-mono text-mono-md text-light-primary tabular-nums"
              >$12.97</span
            >
          </div>
        </section>
      </main>

      <!-- Sticky Checkout Dock -->
      <!-- <footer
        class="fixed bottom-0 left-0 right-0 z-30 bg-light-surface border-t border-light-outline-variant"
      >
        <div class="w-full max-w-md mx-auto px-page-margin py-gutter-md">
          <button
            id="pay-btn"
            data-component-id="button-primary"
            data-component-type="button"
            data-component-variant="primary"
            type="button"
            class="w-full inline-flex items-center justify-center gap-gutter-sm px-gutter-xl py-gutter-md rounded-full bg-light-primary text-light-on-primary font-label hover:bg-light-primary-container active:scale-95 transition-colors duration-state-change ease-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
            @click="triggerHaptic('heavy')"
          >
            <span
              id="pay-btn-label"
              data-design-text-token="label-lg"
              class="text-label-lg font-label tabular-nums"
              >Pay $12.97</span
            >
          </button>
        </div>
      </footer> -->

      <!-- Confirmation Toast -->
      <div
        id="checkout-toast"
        role="status"
        class="hidden fixed bottom-24 left-1/2 -translate-x-1/2 z-40 px-gutter-lg py-gutter-sm rounded-full bg-light-inverse-surface text-light-inverse-on-surface shadow-lg"
      >
        <span data-design-text-token="label-md" class="font-label text-label-md"
          >Order sent to laCaafee bar · Table 04</span
        >
      </div>
    </div>
  </body>
</template>
