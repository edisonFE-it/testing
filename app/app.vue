<script setup lang="ts">
// Mock data, replace with real values
const merchant = 'Kedai Runcit Ah Seng'
const amount = 'RM 25.00'
const reference = 'INV-2026-001234'
</script>

<template>
  <main class="page">
    <h1>Scan to Pay</h1>

    <div class="qr">
      <img src="~/assets/qr.png" alt="Malaysia National QR payment code" />
      <span class="qr-label">{{ merchant }}</span>
    </div>

    <section class="details">
      <p class="amount">{{ amount }}</p>
      <p>Reference: {{ reference }}</p>
      <p class="hint">Open any banking or e-wallet app that supports DuitNow QR and scan the code above.</p>
    </section>
  </main>
</template>

<style>
body { margin: 0; font-family: system-ui, sans-serif; background: #fdf2f6; color: #222; }
.page { max-width: 380px; margin: 0 auto; padding: 32px 20px; text-align: center; }
h1 { margin: 0 0 28px; font-size: 22px; }

.qr { position: relative; }
.qr img { width: 100%; display: block; }
/* Sits on the card's top border so it never covers the code itself */
.qr-label {
  position: absolute; top: 0; left: 50%; transform: translate(-50%, -50%);
  background: #fff; color: #e5336b; border: 2px solid #e5336b; border-radius: 999px;
  padding: 4px 14px; font-weight: 600; font-size: 14px; white-space: nowrap;
}

.details p { margin: 6px 0; }
.amount { margin-top: 20px !important; font-size: 28px; font-weight: 700; }
.hint { color: #666; font-size: 14px; }
</style>
