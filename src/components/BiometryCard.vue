<template>
  <section class="bio-card">
    <div class="row">
      <h3>Biometric Auth</h3>
      <span class="pill" :class="{ ready: isAvailable }">
        {{ isAvailable ? `${biometryType.toUpperCase()} Ready` : 'Unavailable' }}
      </span>
    </div>

    <p v-if="statusMessage" class="status-text">{{ statusMessage }}</p>
    <p v-if="errorMessage" class="error-text">{{ errorMessage }}</p>

    <div class="actions">
      <button type="button" class="btn" :disabled="!isAvailable || isBusy" @click="handleAuth">
        {{ isBusy ? 'Checking...' : 'Authenticate' }}
      </button>

      <button
        v-if="isAvailable && !isAccessGranted"
        type="button"
        class="btn secondary"
        :disabled="isBusy"
        @click="openBiometrySettings"
      >
        Open Settings
      </button>
    </div>

    <div v-if="authToken" class="token-box">
      <strong>Retrieved Token:</strong>
      <code>{{ authToken }}</code>
    </div>
  </section>
</template>

<script setup lang="ts">
import { useBiometry } from '../composables/useBiometry'
import { useTelegram } from '../composables/useTelegram'

const { triggerHaptic } = useTelegram()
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

const handleAuth = async () => {
  triggerHaptic('light')
  const res = await authenticate('Verify your identity')
  if (res?.status === 'authorized') {
    triggerHaptic('medium')
  }
}
</script>

<style scoped>
.bio-card {
  background: var(--tg-theme-secondary-bg-color, #f4f4f5);
  color: var(--tg-theme-text-color, #111827);
  border-radius: 12px;
  padding: 16px;
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.row {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.pill {
  font-size: 0.75rem;
  font-weight: 600;
  padding: 4px 8px;
  border-radius: 999px;
  background: rgba(239, 68, 68, 0.15);
  color: #dc2626;
}

.pill.ready {
  background: rgba(34, 197, 94, 0.15);
  color: #16a34a;
}

.actions {
  display: flex;
  gap: 8px;
}

.btn {
  flex: 1;
  padding: 10px 14px;
  border: none;
  border-radius: 8px;
  background: var(--tg-theme-button-color, #2481cc);
  color: var(--tg-theme-button-text-color, #ffffff);
  font-weight: 600;
  cursor: pointer;
}

.btn.secondary {
  background: transparent;
  color: inherit;
  border: 1px solid currentColor;
}

.btn:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.status-text {
  margin: 0;
  font-size: 0.875rem;
  color: #16a34a;
}

.error-text {
  margin: 0;
  font-size: 0.875rem;
  color: #dc2626;
}

.token-box {
  padding: 10px;
  border-radius: 8px;
  background: var(--tg-theme-bg-color, #ffffff);
  word-break: break-all;
  font-size: 0.85rem;
}
</style>
