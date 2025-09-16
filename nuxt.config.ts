// Nuxt 3 configuration
export default defineNuxtConfig({
  devtools: { enabled: true },
  srcDir: '.',
  typescript: {
    strict: true,
    typeCheck: true
  },
  nitro: {
    compatibilityDate: '2025-09-08'
  },
  css: ['~/assets/css/tailwind.css'],
  postcss: {
    plugins: {
      tailwindcss: {},
      autoprefixer: {}
    }
  },
})
