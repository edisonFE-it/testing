export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  // Static builds fail with payload extraction on (unstorage rejects the "/" key); this page has no payload anyway
  experimental: { payloadExtraction: false },
  app: { head: { title: 'Scan to Pay', meta: [{ name: 'viewport', content: 'width=device-width, initial-scale=1' }] } },
})
