// https://nuxt.com/docs/api/configuration/nuxt-config
import { GTAG_ADS_ID, GTM_ID } from './constants/analytics.js'

const gtmId = process.env.NUXT_PUBLIC_GTM_ID || GTM_ID
const gtagAdsId = process.env.NUXT_PUBLIC_GTAG_ADS_ID || GTAG_ADS_ID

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
      htmlAttrs: {
        lang: 'pt-BR',
      },
      title: 'Rentatec',
      script: [
        {
          key: 'gtag-ads-loader',
          src: `https://www.googletagmanager.com/gtag/js?id=${gtagAdsId}`,
          async: true,
          tagPosition: 'head',
        },
        {
          key: 'gtag-ads-init',
          type: 'text/javascript',
          tagPosition: 'head',
          innerHTML: `
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            window.gtag = gtag;
            gtag('js', new Date());
            gtag('config', '${gtagAdsId}');
          `,
        },
      ],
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
      siteUrl: process.env.NUXT_PUBLIC_SITE_URL || 'https://rentatec.com.br',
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
