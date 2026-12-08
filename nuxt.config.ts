// https://nuxt.com/docs/api/configuration/nuxt-config
import tailwindcss from '@tailwindcss/vite'

export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },

  app: {
    head: {
      link: [
        { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' },
        { rel: 'icon', type: 'image/x-icon', href: '/favicon.ico', sizes: '48x48' },
        { rel: 'apple-touch-icon', href: '/apple-touch-icon.png' }
      ]
    }
  },

  css: [
    // Self-hosted variable fonts (no external font requests)
    '@fontsource-variable/inter',
    '@fontsource-variable/playfair-display',
    '@fontsource-variable/jetbrains-mono',
    // Tailwind CSS + DaisyUI entry point
    '~/assets/css/main.css'
  ],

  vite: {
    plugins: [tailwindcss()]
  }
})
