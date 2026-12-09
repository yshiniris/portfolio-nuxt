<script setup lang="ts">
// Nuxt renders this file instead of the app whenever an error occurs,
// including requests for routes that don't exist (404).
import type { NuxtError } from '#app'
import { navLinks } from '~/data/navigation'

const props = defineProps<{
  error: NuxtError
}>()

const status = computed(() => props.error.status ?? props.error.statusCode ?? 500)
const isNotFound = computed(() => status.value === 404)

const title = computed(() =>
  isNotFound.value ? 'This page doesn\'t exist.' : 'Something went wrong.'
)
const message = computed(() =>
  isNotFound.value
    ? 'The page you\'re looking for may have been moved, or the link might be broken.'
    : 'An unexpected error occurred. Please try again, or head back to the homepage.'
)

// The path the visitor asked for. useRoute() is used rather than useRequestURL(),
// because the server renders error pages through an internal /__nuxt_error request.
const path = useRoute().path

// Every page except Home, which has its own button
const suggestions = navLinks.filter(link => link.to !== '/')

useHead({
  title: computed(() => isNotFound.value ? '404 – Page not found | Iris' : `Error ${status.value} | Iris`)
})

// clearError resets Nuxt's error state and navigates away
function goHome() {
  clearError({ redirect: '/' })
}

// Nuxt's router clears the error automatically after navigating
function goBack() {
  if (window.history.length > 1) {
    window.history.back()
  }
  else {
    goHome()
  }
}
</script>

<template>
  <!-- Wrap in the default layout so the navbar and footer stay available -->
  <NuxtLayout>
    <ErrorPanel
      :status="status"
      :title="title"
      :message="message"
      :path="path"
      :suggestions="suggestions"
      @home="goHome"
      @back="goBack"
    />
  </NuxtLayout>
</template>
