<script setup lang="ts">
import { onMounted, onUnmounted } from 'vue'
import { useRouter } from 'vue-router'
import { useTelegram } from '../composables/useTelegram'
import { formatCurrency } from '../utils/helper'
import { publicAssetUrl } from '../utils/assets'

const router = useRouter()
const { user, showBackButton, hideBackButton, triggerHaptic, showAlert } = useTelegram()

onMounted(() => {
  showBackButton(`Back`, () => {
    triggerHaptic('light')
    router.go(-1)
  })
})

onUnmounted(() => {
  hideBackButton()
})

const orders = [
  {
    id: 'LC-02004',
    status: 'active',
    table: '04',
    items: ['Honey Oat Latte', 'Almond Croissant'],
    total: 12.97,
    time: 'Today, 11:05 AM',
  },
  {
    id: 'LC-02003',
    status: 'past',
    table: '04',
    items: ['Velvet Cortado', 'Cardamom Knot'],
    total: 9.49,
    time: 'Dec 14, 9:22 AM',
  },
  {
    id: 'LC-02002',
    status: 'past',
    table: 'Counter',
    items: ['Uji Oat Matcha'],
    total: 6.75,
    time: 'Dec 10, 2:15 PM',
  },
  {
    id: 'LC-02001',
    status: 'past',
    table: '08',
    items: ['Espresso Tonic', 'Almond Croissant'],
    total: 11.12,
    time: 'Dec 03, 10:40 AM',
  },
]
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

        <span
          data-design-text-token="title-md"
          class="font-body text-title-md text-light-on-surface"
          >Order History</span
        >
      </header>

      <main class="flex-1 px-page-margin pt-gutter-lg flex flex-col gap-gutter-lg">
        <!-- Heading -->
        <section class="flex flex-col gap-gutter-xs">
          <!-- COMPONENT: typography-display -->
          <h1
            data-component-id="typography-display"
            data-component-type="typography"
            data-component-variant="display"
            data-design-text-token="display-lg-mobile"
            class="font-display text-display-lg-mobile text-light-on-surface text-balance"
          >
            Past Pours
          </h1>
          <p
            data-design-text-token="body-md"
            class="font-body text-body-md text-light-on-surface-variant"
          >
            Track your active table order or reorder a favorite in one tap.
          </p>
        </section>

        <!-- Filter Chips -->
        <div class="flex items-center gap-gutter-sm">
          <!-- COMPONENT: chip-action -->
          <button
            data-component-id="chip-action"
            data-component-type="chip"
            data-component-variant="filter"
            data-filter="all"
            aria-pressed="true"
            type="button"
            class="order-filter-chip inline-flex items-center px-gutter-lg py-gutter-sm rounded-full bg-light-primary text-light-on-primary font-label transition-colors duration-state-change ease-state-change"
          >
            <span data-design-text-token="label-md" class="text-label-md font-label"
              >All Orders</span
            >
          </button>

          <!-- COMPONENT: chip-filter-unselected -->
          <button
            data-component-id="chip-filter-unselected"
            data-component-type="chip"
            data-component-variant="filter"
            data-filter="active"
            aria-pressed="false"
            type="button"
            class="order-filter-chip inline-flex items-center px-gutter-lg py-gutter-sm rounded-full bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface hover:bg-light-surface-container-high font-label transition-colors duration-state-change ease-state-change"
          >
            <span data-design-text-token="label-md" class="text-label-md font-label">Active</span>
          </button>

          <button
            data-component-id="chip-filter-unselected"
            data-component-type="chip"
            data-component-variant="filter"
            data-filter="past"
            aria-pressed="false"
            type="button"
            class="order-filter-chip inline-flex items-center px-gutter-lg py-gutter-sm rounded-full bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface hover:bg-light-surface-container-high font-label transition-colors duration-state-change ease-state-change"
          >
            <span data-design-text-token="label-md" class="text-label-md font-label">Past</span>
          </button>
        </div>

        <!-- Orders List -->
        <section aria-label="Order list" class="grid grid-cols-1 gap-gutter-md">
          <template v-for="order in orders" :key="order.id">
            <article
              v-if="order.status === 'active'"
              data-component-id="card-action"
              data-component-type="card"
              data-component-variant="action"
              data-order-status="active"
              class="order-card rounded-md bg-light-surface-container-low border border-light-outline-variant p-gutter-lg flex flex-col gap-gutter-md"
            >
              <header class="flex items-center justify-between gap-gutter-sm">
                <span
                  data-design-text-token="mono-sm"
                  class="font-mono text-mono-sm text-light-on-surface-variant tabular-nums"
                >
                  #{{ order.id }} · Table {{ order.table }}
                </span>
                <span
                  data-design-text-token="label-md"
                  class="px-gutter-md py-gutter-xs rounded-full bg-light-secondary-container text-light-on-secondary-container font-label text-label-md"
                  >Brewing · ~6 min</span
                >
              </header>

              <div class="flex items-center gap-gutter-md">
                <img
                  :src="publicAssetUrl(order.items[0] + '.jpg')"
                  :alt="order.items[0]"
                  class="w-16 h-16 rounded-sm object-cover shrink-0"
                />
                <div class="flex-1 min-w-0 flex flex-col gap-gutter-xs">
                  <div class="flex items-baseline justify-between gap-gutter-sm">
                    <h2
                      data-design-text-token="title-lg"
                      class="font-title text-title-lg text-light-on-surface"
                    >
                      {{ order.items[0] }} + 1
                    </h2>
                    <span
                      data-design-text-token="mono-md"
                      class="font-mono text-mono-md text-light-primary tabular-nums shrink-0"
                    >
                      {{ formatCurrency(order.total) }}
                    </span>
                  </div>
                  <p
                    data-design-text-token="body-sm"
                    class="font-body text-body-sm text-light-on-surface-variant"
                  >
                    1× {{ order.items[0] }}, 1× {{ order.items[1] }}
                  </p>
                </div>
              </div>

              <footer
                class="border-t border-light-outline-variant pt-gutter-sm flex items-center justify-between gap-gutter-sm"
              >
                <span
                  data-design-text-token="body-sm"
                  class="font-body text-body-sm text-light-on-surface-variant"
                >
                  {{ order.time }}
                </span>
                <router-link
                  :to="`/payment-success?orderId=${order.id}`"
                  class="inline-flex items-center gap-gutter-xs px-gutter-lg py-gutter-xs rounded-full bg-light-primary text-light-on-primary font-label hover:bg-light-primary-container transition-colors duration-state-change ease-state-change"
                  @click="triggerHaptic('light')"
                >
                  <span
                    data-design-text-token="label-md"
                    class="text-white text-label-md font-label px-2"
                    >Track order</span
                  >
                </router-link>
              </footer>
            </article>

            <article
              v-else
              data-component-id="card-action"
              data-component-type="card"
              data-component-variant="action"
              data-order-status="past"
              class="order-card rounded-md bg-light-surface-container-lowest border border-light-outline-variant p-gutter-lg flex flex-col gap-gutter-md"
            >
              <header class="flex items-center justify-between gap-gutter-sm">
                <span
                  data-design-text-token="mono-sm"
                  class="font-mono text-mono-sm text-light-on-surface-variant tabular-nums"
                >
                  #{{ order.id }} · Table {{ order.table }}
                </span>
                <span
                  data-design-text-token="label-md"
                  class="px-gutter-md py-gutter-xs rounded-full bg-light-surface-container text-light-on-surface-variant font-label text-label-md"
                  >Completed</span
                >
              </header>

              <div class="flex items-center gap-gutter-md">
                <img
                  :src="publicAssetUrl(order.items[0] + '.jpg')"
                  alt="Velvet Cortado"
                  class="w-16 h-16 rounded-sm object-cover shrink-0"
                />
                <div class="flex-1 min-w-0 flex flex-col gap-gutter-xs">
                  <div class="flex items-baseline justify-between gap-gutter-sm">
                    <h2
                      data-design-text-token="title-lg"
                      class="font-title text-title-lg text-light-on-surface"
                    >
                      {{ order.items[0] }} + 1
                    </h2>
                    <span
                      data-design-text-token="mono-md"
                      class="font-mono text-mono-md text-light-primary tabular-nums shrink-0"
                    >
                      {{ formatCurrency(order.total) }}
                    </span>
                  </div>
                  <p
                    data-design-text-token="body-sm"
                    class="font-body text-body-sm text-light-on-surface-variant"
                  >
                    1× {{ order.items[0] }}, 1× {{ order.items[1] }}
                  </p>
                </div>
              </div>

              <footer
                class="border-t border-light-outline-variant pt-gutter-sm flex items-center justify-between gap-gutter-sm"
              >
                <span
                  data-design-text-token="body-sm"
                  class="font-body text-body-sm text-light-on-surface-variant"
                >
                  {{ order.time }}
                </span>
                <router-link
                  :to="`/checkout?reorder=true&orderId=${order.id}`"
                  class="inline-flex items-center gap-gutter-xs px-gutter-lg py-gutter-xs rounded-full bg-light-surface-container-lowest border border-light-outline-variant text-light-primary hover:bg-light-surface-variant font-label transition-colors duration-state-change ease-state-change"
                  @click="triggerHaptic('light')"
                >
                  <span
                    data-design-text-token="label-md"
                    class="text-light-on-surface-variant text-label-md font-label px-2"
                  >
                    Reorder
                  </span>
                </router-link>
              </footer>
            </article>
          </template>
        </section>
      </main>
    </div>

    <!-- <script>
    (function () {
      var chips = document.querySelectorAll('.order-filter-chip');
      var cards = document.querySelectorAll('.order-card');
      var activeClasses = ['bg-light-primary', 'text-light-on-primary'];
      var inactiveClasses = ['bg-light-surface-container-lowest', 'border', 'border-light-outline-variant', 'text-light-on-surface', 'hover:bg-light-surface-container-high'];

      chips.forEach(function (chip) {
        chip.addEventListener('click', function () {
          var filter = chip.getAttribute('data-filter');
          chips.forEach(function (c) {
            var isOn = c === chip;
            c.setAttribute('aria-pressed', isOn ? 'true' : 'false');
            activeClasses.forEach(function (cls) { c.classList.toggle(cls, isOn); });
            inactiveClasses.forEach(function (cls) { c.classList.toggle(cls, !isOn); });
          });

          cards.forEach(function (card) {
            var status = card.getAttribute('data-order-status');
            card.classList.toggle('hidden', filter !== 'all' && status !== filter);
          });
        });
      });

      var scanLabel = document.getElementById('history-scan-label');
      document.getElementById('history-scan-btn').addEventListener('click', function () {
        scanLabel.textContent = 'Table 04';
      });
    })();
  </script> -->
  </body>
</template>
