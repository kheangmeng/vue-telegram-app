<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'
import { useRouter } from 'vue-router'
import { requestContactComplete, openLink } from '@tma.js/sdk-vue'
import { useTelegram } from '../composables/useTelegram'
import { useNativeQrScanner } from '../composables/useNativeQrScanner'
import { publicAssetUrl } from '../utils/assets'
import IconCoffeeOutline from '~icons/material-symbols/coffee-outline'
import IconCreditCardOutline from '~icons/material-symbols/credit-card-outline'
import IconLocalCafeOutline from '~icons/material-symbols/local-cafe-outline'
import IconNotificationsOutline from '~icons/material-symbols/notifications-outline'
import IconQrCodeScanner from '~icons/material-symbols/qr-code-scanner'
import IconRadioButtonUnchecked from '~icons/material-symbols/radio-button-unchecked'
import IconRedeem from '~icons/material-symbols/redeem'

const router = useRouter()
const { user, showBackButton, hideBackButton, triggerHaptic, showAlert } = useTelegram()
const { isSupported, isScanning, scannedValue, errorMessage, scanQrCode, clearResult } =
  useNativeQrScanner()
const contactRaw = ref()
const contactParser = ref()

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

onMounted(() => {
  showBackButton(`Back`, () => {
    triggerHaptic('light')
    router.go(-1)
  })
})

onUnmounted(() => {
  hideBackButton()
})

const handleRequestContact = async () => {
  triggerHaptic('medium')
  const { raw, parsed } = await requestContactComplete()
  contactRaw.value = raw
  contactParser.value = parsed
}

const handleOpenLink = () => {
  triggerHaptic('medium')
  openLink('https://kheangmeng.github.io/next-landing-page/company')
}
</script>
<template>
  <body class="bg-light-surface text-light-on-surface font-body antialiased">
    <div
      class="min-h-[884px] w-full max-w-md mx-auto bg-light-surface flex flex-col pb-gutter-xl"
      data-stitch-vh="min-h-[884px]===min-h-screen"
    >
      <!-- Contextual Header -->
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
          id="profile-scan-btn"
          data-component-id="chip-with-icon"
          data-component-type="chip"
          data-component-variant="with-icon"
          type="button"
          class="inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-sm rounded-full bg-light-surface-container-lowest border border-light-outline-variant text-light-primary hover:bg-light-surface-variant font-label transition-colors duration-state-change ease-state-change shrink-0"
          @click="handleScanQrCode"
        >
          <IconQrCodeScanner class="text-title-md shrink-0" aria-hidden="true" />
          <span
            id="profile-scan-label"
            data-design-text-token="label-md"
            class="text-label-md font-label"
            >Scan Table</span
          >
        </button>
      </header>

      <main class="flex-1 px-page-margin pt-gutter-xl flex flex-col gap-gutter-xl">
        <!-- Member Identity Block -->
        <section
          aria-labelledby="member-name"
          class="flex flex-col items-center text-center gap-gutter-md"
        >
          <img
            v-if="user?.photo_url"
            :src="user?.photo_url"
            :alt="user?.username"
            class="flex items-center justify-center text-light-on-surface-variant text-3xl w-24 h-24 rounded-full object-cover border border-light-outline-variant"
          />
          <div
            v-else
            alt="user profile"
            class="flex items-center justify-center text-light-on-surface-variant text-3xl w-24 h-24 rounded-full object-cover border border-light-outline-variant"
          >
            {{ user?.first_name?.[0] }} {{ user?.last_name?.[0] }}
          </div>

          <div class="flex flex-col gap-gutter-xs">
            <!-- COMPONENT: typography-display -->
            <h1
              id="member-name"
              data-component-id="typography-display"
              data-component-type="typography"
              data-component-variant="display"
              data-design-text-token="display-lg-mobile"
              class="font-display text-display-lg-mobile text-light-on-surface text-balance"
            >
              {{ user?.first_name || 'Guest' }} {{ user?.last_name || '' }}
            </h1>
            <span
              data-design-text-token="mono-sm"
              class="font-mono text-mono-sm text-light-on-surface-variant"
              @click="handleOpenLink"
            >
              @{{ user?.username || 'Guest' }} · Member since 2024
            </span>
          </div>

          <!-- COMPONENT: typography-body -->
          <p
            data-component-id="typography-body"
            data-component-type="typography"
            data-component-variant="body"
            data-design-text-token="body-md"
            class="font-body text-body-md text-light-on-surface-variant text-pretty max-w-prose"
          >
            Oat milk cortados, light-roast Ethiopian pour-overs, and the sunny window booth.
          </p>

          <!-- COMPONENT: button-primary -->
          <button
            id="edit-profile-btn"
            data-component-id="button-primary"
            data-component-type="button"
            data-component-variant="primary"
            type="button"
            class="inline-flex items-center justify-center gap-gutter-sm px-gutter-xl py-gutter-sm rounded-full bg-light-primary text-light-on-primary font-label hover:bg-light-primary-container active:scale-95 transition-colors duration-state-change ease-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
            @click="handleRequestContact"
          >
            <span data-design-text-token="label-lg" class="text-label-lg font-label">
              Request Contact
            </span>
          </button>
        </section>

        <pre class="text-light-primary">Raw: {{ contactRaw }}</pre>
        <br />
        <pre class="text-light-primary">Parser: {{ contactParser }}</pre>

        <!-- Roastery Stamps Card -->
        <section
          aria-labelledby="rewards-heading"
          class="rounded-md bg-light-surface-container-low border border-light-outline-variant p-gutter-lg flex flex-col gap-gutter-md"
        >
          <div class="flex items-baseline justify-between gap-gutter-sm">
            <h2
              id="rewards-heading"
              data-design-text-token="title-lg"
              class="font-title text-title-lg text-light-on-surface"
            >
              Roastery Stamps
            </h2>
            <span
              data-design-text-token="mono-md"
              class="font-mono text-mono-md text-light-primary tabular-nums"
              >7 / 10 pours</span
            >
          </div>

          <div
            class="grid grid-cols-5 gap-gutter-sm"
            role="img"
            aria-label="7 of 10 coffee stamps collected"
          >
            <div
              class="h-9 rounded-full bg-light-primary text-light-on-primary inline-flex items-center justify-center"
            >
              <IconCoffeeOutline class="text-title-md shrink-0" aria-hidden="true" />
            </div>
            <div
              class="h-9 rounded-full bg-light-primary text-light-on-primary inline-flex items-center justify-center"
            >
              <IconCoffeeOutline class="text-title-md shrink-0" aria-hidden="true" />
            </div>
            <div
              class="h-9 rounded-full bg-light-primary text-light-on-primary inline-flex items-center justify-center"
            >
              <IconCoffeeOutline class="text-title-md shrink-0" aria-hidden="true" />
            </div>
            <div
              class="h-9 rounded-full bg-light-primary text-light-on-primary inline-flex items-center justify-center"
            >
              <IconCoffeeOutline class="text-title-md shrink-0" aria-hidden="true" />
            </div>
            <div
              class="h-9 rounded-full bg-light-primary text-light-on-primary inline-flex items-center justify-center"
            >
              <IconCoffeeOutline class="text-title-md shrink-0" aria-hidden="true" />
            </div>
            <div
              class="h-9 rounded-full bg-light-primary text-light-on-primary inline-flex items-center justify-center"
            >
              <IconCoffeeOutline class="text-title-md shrink-0" aria-hidden="true" />
            </div>
            <div
              class="h-9 rounded-full bg-light-primary text-light-on-primary inline-flex items-center justify-center"
            >
              <IconCoffeeOutline class="text-title-md shrink-0" aria-hidden="true" />
            </div>
            <div
              class="h-9 rounded-full bg-light-surface-container-lowest border border-light-outline-variant text-light-outline inline-flex items-center justify-center"
            >
              <IconRadioButtonUnchecked class="text-title-md shrink-0" aria-hidden="true" />
            </div>
            <div
              class="h-9 rounded-full bg-light-surface-container-lowest border border-light-outline-variant text-light-outline inline-flex items-center justify-center"
            >
              <IconRadioButtonUnchecked class="text-title-md shrink-0" aria-hidden="true" />
            </div>
            <div
              class="h-9 rounded-full bg-light-secondary-container text-light-on-secondary-container inline-flex items-center justify-center"
            >
              <IconRedeem class="text-title-md shrink-0" aria-hidden="true" />
            </div>
          </div>

          <p
            data-design-text-token="body-sm"
            class="font-body text-body-sm text-light-on-surface-variant"
          >
            Three more drinks until a complimentary espresso or morning pastry.
          </p>
        </section>

        <!-- Usual Order -->
        <section aria-labelledby="usual-heading" class="flex flex-col gap-gutter-sm">
          <div class="flex items-baseline justify-between">
            <h2
              id="usual-heading"
              data-design-text-token="label-md"
              class="font-label text-label-md text-light-secondary uppercase tracking-wider"
            >
              Your Usual
            </h2>
            <router-link to="/list" class="text-light-primary hover:underline">
              <span data-design-text-token="label-md" class="font-label text-label-md"
                >View cart</span
              >
            </router-link>
          </div>

          <!-- COMPONENT: card-interactive -->
          <router-link
            to="/detail"
            data-component-id="card-interactive"
            data-component-type="card"
            data-component-variant="interactive"
            class="w-full flex items-center gap-gutter-md p-gutter-md rounded-md bg-light-surface-container-lowest border border-light-outline-variant hover:bg-light-surface-container-low transition-colors duration-state-change ease-state-change"
            @click="triggerHaptic('medium')"
          >
            <img
              :src="publicAssetUrl('Honey Oat Latte.jpg')"
              alt="Honey Oat Latte"
              class="w-16 h-16 rounded-sm object-cover shrink-0"
            />
            <div class="flex-1 min-w-0 flex flex-col gap-gutter-xs">
              <header class="flex items-baseline justify-between gap-gutter-sm">
                <h3
                  data-design-text-token="title-lg"
                  class="font-title text-title-lg text-light-on-surface"
                >
                  Honey Oat Latte
                </h3>
                <span
                  data-design-text-token="mono-md"
                  class="font-mono text-mono-md text-light-primary tabular-nums shrink-0"
                  >$5.75</span
                >
              </header>
              <p
                data-design-text-token="body-sm"
                class="font-body text-body-sm text-light-on-surface-variant"
              >
                12 oz · Barista Oat · Ordered 6 times
              </p>
            </div>
          </router-link>
          <router-link to="/history" class="text-light-primary hover:underline">
            <span data-design-text-token="label-md" class="font-label text-label-md">
              View More
            </span>
          </router-link>
        </section>

        <!-- Preferences & Account -->
        <section aria-labelledby="prefs-heading" class="flex flex-col gap-gutter-sm">
          <h2
            id="prefs-heading"
            data-design-text-token="label-md"
            class="font-label text-label-md text-light-secondary uppercase tracking-wider"
          >
            Preferences
          </h2>

          <div
            class="rounded-md bg-light-surface-container-lowest border border-light-outline-variant divide-y divide-light-outline-variant"
          >
            <div class="px-gutter-lg py-gutter-md flex items-center justify-between gap-gutter-md">
              <div class="flex items-center gap-gutter-md">
                <IconLocalCafeOutline
                  class="text-title-lg text-light-on-surface-variant shrink-0"
                  aria-hidden="true"
                />
                <span
                  data-design-text-token="body-md"
                  class="font-body text-body-md text-light-on-surface"
                  >Default Milk</span
                >
              </div>
              <span
                data-design-text-token="label-md"
                class="font-label text-label-md text-light-on-surface-variant"
                >Barista Oat</span
              >
            </div>

            <div class="px-gutter-lg py-gutter-md flex items-center justify-between gap-gutter-md">
              <div class="flex items-center gap-gutter-md">
                <IconCreditCardOutline
                  class="text-title-lg text-light-on-surface-variant shrink-0"
                  aria-hidden="true"
                />
                <span
                  data-design-text-token="body-md"
                  class="font-body text-body-md text-light-on-surface"
                  >Saved Card</span
                >
              </div>
              <span
                data-design-text-token="mono-sm"
                class="font-mono text-mono-sm text-light-on-surface-variant tabular-nums"
                >•••• 4242</span
              >
            </div>

            <div class="px-gutter-lg py-gutter-md flex items-center justify-between gap-gutter-md">
              <div class="flex items-center gap-gutter-md">
                <IconNotificationsOutline
                  class="text-title-lg text-light-on-surface-variant shrink-0"
                  aria-hidden="true"
                />
                <span
                  data-design-text-token="body-md"
                  class="font-body text-body-md text-light-on-surface"
                  >Ready-at-Bar Alerts</span
                >
              </div>
              <button
                id="notif-toggle"
                type="button"
                role="switch"
                aria-checked="true"
                aria-label="Toggle ready-at-bar alerts"
                class="w-11 h-6 rounded-full bg-light-primary p-gutter-xs flex items-center justify-end transition-colors duration-state-change ease-state-change"
              >
                <span class="w-4 h-4 rounded-full bg-light-on-primary"></span>
              </button>
            </div>
          </div>
        </section>

        <!-- Sign Out -->
        <!-- <div class="pt-gutter-sm flex justify-center">
          <button
            id="signout-btn"
            type="button"
            class="px-gutter-lg py-gutter-sm rounded-full text-light-error hover:bg-light-error-container transition-colors duration-state-change ease-state-change"
          >
            <span data-design-text-token="label-lg" class="font-label text-label-lg">Sign out</span>
          </button>
        </div> -->
      </main>

      <!-- Feedback Toast -->
      <div
        id="profile-toast"
        role="status"
        class="hidden fixed bottom-gutter-xl left-1/2 -translate-x-1/2 z-40 px-gutter-lg py-gutter-sm rounded-full bg-light-inverse-surface text-light-inverse-on-surface shadow-lg"
      >
        <span
          id="profile-toast-text"
          data-design-text-token="label-md"
          class="font-label text-label-md"
          >Profile updated</span
        >
      </div>
    </div>

    <!-- <script>
    (function () {
      var toggle = document.getElementById('notif-toggle');
      toggle.addEventListener('click', function () {
        var on = toggle.getAttribute('aria-checked') === 'true';
        var next = !on;
        toggle.setAttribute('aria-checked', next ? 'true' : 'false');
        toggle.classList.toggle('bg-light-primary', next);
        toggle.classList.toggle('justify-end', next);
        toggle.classList.toggle('bg-light-surface-container-highest', !next);
        toggle.classList.toggle('justify-start', !next);
      });

      var scanLabel = document.getElementById('profile-scan-label');
      document.getElementById('profile-scan-btn').addEventListener('click', function () {
        scanLabel.textContent = 'Table 04';
      });

      var toast = document.getElementById('profile-toast');
      var toastText = document.getElementById('profile-toast-text');
      document.getElementById('edit-profile-btn').addEventListener('click', function () {
        toastText.textContent = 'Editing Clara Moreau';
        toast.classList.remove('hidden');
        setTimeout(function () { toast.classList.add('hidden'); }, 2000);
      });
    })();
  </script> -->
  </body>
</template>
