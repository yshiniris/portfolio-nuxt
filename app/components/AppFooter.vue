<script setup lang="ts">
import type { NavLink } from '~/data/navigation'
import type { SocialLink } from '~/data/profile'

defineProps<{
  fullName: string
  role: string
  links: NavLink[]
  socials: SocialLink[]
}>()

const year = new Date().getFullYear()

// Uses the global `scroll-behavior`, so it is smooth unless reduced motion is on
function scrollToTop() {
  window.scrollTo({ top: 0 })
}

const linkClass = 'text-sm text-muted transition-colors hover:text-primary'
const titleClass = 'footer-title mb-1 font-mono text-xs font-normal uppercase tracking-[0.2em] text-faint opacity-100'
</script>

<template>
  <footer class="border-t border-line bg-base-100">
    <div class="site-container py-12">
      <div class="footer gap-y-10 sm:footer-horizontal">
        <aside class="max-w-xs">
          <NuxtLink to="/" class="font-display text-2xl font-semibold tracking-wide transition-opacity hover:opacity-80">
            Iris<span class="text-primary">;</span>
          </NuxtLink>
          <p class="mt-2 text-sm leading-relaxed text-muted">
            {{ fullName }}, {{ role }}.
          </p>
          <p class="mt-1 font-mono text-xs text-faint">
            Built with Nuxt, Tailwind CSS &amp; DaisyUI.
          </p>
        </aside>

        <nav aria-label="Footer navigation">
          <h2 :class="titleClass">
            // pages
          </h2>
          <NuxtLink v-for="link in links" :key="link.to" :to="link.to" :class="linkClass">
            {{ link.label }}
          </NuxtLink>
        </nav>

        <nav aria-label="Social links">
          <h2 :class="titleClass">
            // connect
          </h2>
          <a
            v-for="social in socials"
            :key="social.href"
            :href="social.href"
            target="_blank"
            rel="noopener noreferrer"
            :class="linkClass"
          >
            {{ social.label }} <span aria-hidden="true">&nearr;</span>
          </a>
        </nav>
      </div>

      <div class="mt-12 flex flex-col-reverse items-start justify-between gap-4 border-t border-line pt-6 sm:flex-row sm:items-center">
        <p class="text-xs text-faint">
          &copy; {{ year }} {{ fullName }}. All rights reserved.
        </p>
        <button
          type="button"
          class="font-mono text-xs uppercase tracking-[0.2em] text-muted transition-colors hover:text-primary"
          @click="scrollToTop"
        >
          Back to top <span aria-hidden="true">&uarr;</span>
        </button>
      </div>
    </div>
  </footer>
</template>
