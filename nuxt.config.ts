// https://nuxt.com/docs/api/configuration/nuxt-config
import tailwindcss from '@tailwindcss/vite'

export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },

  modules: [
    '@nuxt/eslint',
    '@nuxt/fonts',
    '@nuxt/icon',
    '@nuxt/image'
  ],

    css: ['~/assets/css/main.css'],

    vite: {
      plugins: [
          tailwindcss()
      ]
    },

    fonts: {
        defaults: {
            weights: ['100 900']
        }
    }
})