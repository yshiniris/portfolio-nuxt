// https://nuxt.com/docs/api/configuration/nuxt-config
import tailwindcss from '@tailwindcss/vite'

export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },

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
