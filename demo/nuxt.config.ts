export default defineNuxtConfig({
  compatibilityDate: '2025-07-01',
  future: { compatibilityVersion: 4 },

  modules: ['@nuxtjs/i18n', '@pinia/nuxt', '@nuxt/eslint', 'nuxt-quasar-ui'],

  quasar: {
    plugins: ['Notify', 'Dialog'],
    extras: {
      fontIcons: ['material-icons'],
    },
  },

  css: ['~/assets/main.css'],

  vite: {
    plugins: [(await import('@tailwindcss/vite')).default()],
  },

  i18n: {
    restructureDir: false,
    strategy: 'prefix_except_default',
    defaultLocale: 'zh-CN',
    lazy: true,
    langDir: 'i18n/locales/',
    locales: [
      { code: 'zh-CN', file: 'zh-CN.json', name: '简体中文' },
      { code: 'en', file: 'en.json', name: 'English' },
    ],
    detectBrowserLanguage: {
      useCookie: true,
      cookieKey: 'i18n_redirected',
      redirectOn: 'root',
      fallbackLocale: 'zh-CN',
    },
  },

  typescript: { strict: true },
})
