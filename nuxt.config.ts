import { Dive } from './app/theme/preset'

export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },

  css: ['primeicons/primeicons.css', '~/assets/css/main.scss'],

  components: [
    {
      path: '~/components',
      pathPrefix: true,
    },
  ],

  modules: [
    '@nuxt/eslint',
    '@nuxt/fonts',
    '@nuxt/icon',
    '@nuxt/image',
    '@nuxt/scripts',
    '@nuxt/test-utils',
    '@primevue/nuxt-module',
    '@vueuse/nuxt',
    '@nuxtjs/tailwindcss',
    'nuxt-easy-lightbox',
  ],
  // Password of the hidden page /admin/stats: set NUXT_STATS_PASSWORD
  runtimeConfig: {
    statsPassword: '',
  },

  // Anonymous usage stats (server/utils/stats.ts). The "fs" driver writes
  // JSON files to .data/stats (local dev). In production on Vercel,
  // server/plugins/stats-storage.ts replaces it with Upstash Redis.
  nitro: {
    storage: {
      stats: { driver: 'fs', base: './.data/stats' },
    },
  },

  routeRules: {
    '/admin/**': { headers: { 'X-Robots-Tag': 'noindex, nofollow' } },
    // Biologie marine désactivée : retirer ces deux lignes pour la réactiver
    '/biologie-marine': { redirect: '/' },
    '/biologie-marine/**': { redirect: '/' },
  },

  primevue: {
    options: {
      theme: {
        preset: Dive,
        options: {
          cssLayer: false,
        },
      },
    },
  },
})
