<script setup lang="ts">
import type { NavLink } from '~/data/navigation'

defineProps<{
  links: NavLink[]
  isMenuOpen: boolean
}>()

const emit = defineEmits<{
  toggleMenu: []
}>()

// Muted link with an underline that grows on hover and stays on the active page
const linkClass = [
  'relative px-3 py-2 text-sm text-muted transition-colors duration-200 hover:text-base-content',
  'after:absolute after:inset-x-3 after:bottom-1 after:h-px after:origin-left after:scale-x-0',
  'after:bg-primary after:transition-transform after:duration-300 after:ease-out-quint',
  'hover:after:scale-x-100',
  '[&.is-active]:text-base-content [&.is-active]:after:scale-x-100'
]
</script>

<template>
  <header class="sticky top-0 z-40 border-b border-line bg-base-100/85 backdrop-blur-md">
    <div class="site-container">
      <nav class="navbar min-h-16 px-0" aria-label="Main navigation">
        <div class="navbar-start">
          <NuxtLink
            to="/"
            class="font-display text-xl font-semibold tracking-wide transition-opacity hover:opacity-80"
            aria-label="Iris, go to homepage"
          >
            Iris<span class="text-primary">;</span>
          </NuxtLink>
        </div>

        <div class="navbar-center hidden lg:flex">
          <ul class="flex items-center gap-1">
            <li v-for="link in links" :key="link.to">
              <NuxtLink :to="link.to" :class="linkClass" exact-active-class="is-active">
                {{ link.label }}
              </NuxtLink>
            </li>
          </ul>
        </div>

        <div class="navbar-end gap-2">
          <NuxtLink to="/contact" class="btn btn-primary btn-sm hidden sm:inline-flex">
            Get in touch
          </NuxtLink>

          <button
            type="button"
            class="btn btn-ghost btn-square btn-sm lg:hidden"
            aria-controls="mobile-menu"
            :aria-expanded="isMenuOpen"
            :aria-label="isMenuOpen ? 'Close menu' : 'Open menu'"
            @click="emit('toggleMenu')"
          >
            <!-- Three bars that morph into an X while the menu is open -->
            <span class="relative block h-3.5 w-5" aria-hidden="true">
              <span
                class="absolute left-0 h-0.5 w-5 rounded bg-current transition-all duration-300 ease-out-quint"
                :class="isMenuOpen ? 'top-1.5 rotate-45' : 'top-0'"
              />
              <span
                class="absolute left-0 top-1.5 h-0.5 w-5 rounded bg-current transition-opacity duration-200"
                :class="isMenuOpen ? 'opacity-0' : 'opacity-100'"
              />
              <span
                class="absolute left-0 h-0.5 w-5 rounded bg-current transition-all duration-300 ease-out-quint"
                :class="isMenuOpen ? 'top-1.5 -rotate-45' : 'top-3'"
              />
            </span>
          </button>
        </div>
      </nav>
    </div>
  </header>
</template>
