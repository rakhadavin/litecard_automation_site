export default defineNuxtConfig({
  compatibilityDate: '2025-01-01',
  css: ['~/assets/css/main.css'],
  nitro: { prerender: { routes: ['/', '/privacy', '/terms'] } },
  app: { head: { htmlAttrs: { lang: 'en' }, titleTemplate: '%s | Litecard Automation' } }
})
