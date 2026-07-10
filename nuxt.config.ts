// https://nuxt.com/docs/api/configuration/nuxt-config
const gtmId = process.env.NUXT_PUBLIC_GTM_ID || 'GTM-W4KPND7'
const gtagAdsId = process.env.NUXT_PUBLIC_GTAG_ADS_ID || 'AW-10810635907'

export default defineNuxtConfig({
  devtools: { enabled: true },
  compatibilityDate: '2025-03-19',
  modules: ['@nuxtjs/tailwindcss', '@vueuse/motion/nuxt'],
  css: ['~/assets/css/main.css'],
  components: {
    dirs: ['~/components', '~/components/integration'],
  },
  app: {
    head: {
      title: 'Rentatec',
      script: [],
      noscript: [],
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        {
          hid: 'description',
          name: 'description',
          content: 'Soluções de integrações personalizadas para seu negócio',
        },
      ],
      link: [
        {
          rel: 'icon',
          type: 'image/x-icon',
          href: '/favicon.ico',
        },
        {
          rel: 'stylesheet',
          href: 'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap',
        },
      ],
    },
  },
  build: {
    transpile: ['@heroicons/vue'],
  },
  runtimeConfig: {
    public: {
      gtmId,
      gtagAdsId,
    },
  },
  nitro: {
    prerender: {
      crawlLinks: true,
      failOnError: false,
      ignore: ['/200.html', '/404.html'],
    },
  },
})
