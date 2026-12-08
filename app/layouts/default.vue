<script setup lang="ts">
import { navLinks } from '~/data/navigation'
import { profile, socialLinks } from '~/data/profile'

const fullName = `${profile.firstName} ${profile.middleName} ${profile.lastName}`

// Mobile menu state lives here because the DaisyUI drawer wraps the whole page
const isMenuOpen = ref(false)

// Close the menu after navigating
const route = useRoute()
watch(() => route.fullPath, () => {
  isMenuOpen.value = false
})

// Close the menu with the Escape key
function onKeydown(event: KeyboardEvent) {
  if (event.key === 'Escape') isMenuOpen.value = false
}
onMounted(() => window.addEventListener('keydown', onKeydown))
onBeforeUnmount(() => window.removeEventListener('keydown', onKeydown))
</script>

<template>
  <div class="drawer drawer-end">
    <input
      id="mobile-menu-toggle"
      v-model="isMenuOpen"
      type="checkbox"
      class="drawer-toggle"
      aria-label="Toggle mobile menu"
      tabindex="-1"
      aria-hidden="true"
    >

    <div class="drawer-content flex min-h-screen flex-col">
      <AppNavbar
        :links="navLinks"
        :is-menu-open="isMenuOpen"
        @toggle-menu="isMenuOpen = !isMenuOpen"
      />
      <main class="flex-1">
        <slot />
      </main>
      <AppFooter
        :full-name="fullName"
        :role="profile.role"
        :links="navLinks"
        :socials="socialLinks"
      />
    </div>

    <AppMobileMenu :links="navLinks" @close="isMenuOpen = false" />
  </div>
</template>
