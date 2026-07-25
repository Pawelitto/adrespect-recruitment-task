// https://nuxt.com/docs/api/configuration/nuxt-config
import tailwindcss from '@tailwindcss/vite'

export default defineNuxtConfig({
  modules: ['@nuxt/eslint', '@nuxt/fonts', '@nuxt/icon', '@nuxt/image', '@vueuse/nuxt'],
  devtools: { enabled: true },

  app: {
    head: {
      htmlAttrs: {
        lang: 'pl',
      },
      title: 'GiardDesign - Nowoczesne aranżacje ogrodów',
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        { name: 'description', content: 'Projektowanie i aranżacja nowoczesnych ogrodów. Sprawdź nasze realizacje i stwórz z nami swój wymarzony ogród.' },
      ],
    },
  },

  css: ['~/assets/css/main.css'],
  compatibilityDate: '2025-07-15',

  vite: {
    plugins: [
      tailwindcss(),
    ],
  },

  eslint: {
    config: {
      stylistic: {
        indent: 2,
        quotes: 'single',
        semi: false,
      },
    },
  },

  fonts: {
    defaults: {
      weights: ['100 900'],
      subsets: ['latin', 'latin-ext'],
    },
  },

  image: {
    quality: 80,
    format: ['webp'],
  },

  icon: {
    size: '24px',
  },
})
