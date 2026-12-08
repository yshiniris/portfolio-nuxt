<script setup lang="ts">
import type { SocialLink } from '~/data/profile'

defineProps<{
  firstName: string
  middleName: string
  lastName: string
  role: string
  intro: string
  portrait: { src: string, alt: string, width: number, height: number }
  socials: SocialLink[]
}>()
</script>

<template>
  <section class="relative isolate overflow-hidden" aria-labelledby="hero-title">
    <!-- Faint grid backdrop, a nod to the original portfolio's grid canvas -->
    <div
      class="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(to_right,var(--color-line)_1px,transparent_1px),linear-gradient(to_bottom,var(--color-line)_1px,transparent_1px)] bg-size-[64px_64px] opacity-60 mask-[radial-gradient(ellipse_70%_60%_at_30%_40%,black,transparent)]"
      aria-hidden="true"
    />

    <div class="site-container grid min-h-[calc(100svh-4rem)] items-center gap-12 py-16 md:grid-cols-[1.15fr_0.85fr] lg:gap-16 lg:py-24">
      <!-- Text -->
      <div class="order-2 md:order-1">
        <p class="animate-fade-up font-mono text-xs uppercase tracking-[0.2em] text-primary">
          // hello, world
        </p>

        <h1
          id="hero-title"
          class="mt-5 animate-fade-up font-display text-5xl font-semibold leading-[1.05] tracking-tight [animation-delay:100ms] sm:text-6xl lg:text-7xl"
        >
          I'm {{ firstName }} <span class="text-primary">{{ middleName }}</span><br>
          {{ lastName }}.
        </h1>

        <p class="mt-6 animate-fade-up font-mono text-sm text-muted [animation-delay:200ms] sm:text-base">
          <span class="text-faint">const</span> role <span class="text-faint">=</span>{{ ' ' }}
          <span class="whitespace-nowrap text-base-content">"{{ role }}"<span class="text-faint">;</span></span>
        </p>

        <p class="mt-5 max-w-xl animate-fade-up text-lg leading-relaxed text-muted [animation-delay:300ms]">
          {{ intro }}
        </p>

        <div class="mt-10 flex animate-fade-up flex-wrap gap-3 [animation-delay:400ms]">
          <NuxtLink to="/about" class="btn btn-primary">
            About me
          </NuxtLink>
          <NuxtLink to="/certificates" class="btn btn-outline border-line hover:border-primary hover:bg-transparent hover:text-primary">
            View certificates
          </NuxtLink>
        </div>

        <ul class="mt-10 flex animate-fade-up items-center gap-6 [animation-delay:500ms]" aria-label="Social links">
          <li v-for="social in socials" :key="social.href">
            <a
              :href="social.href"
              target="_blank"
              rel="noopener noreferrer"
              class="font-mono text-xs uppercase tracking-[0.2em] text-muted transition-colors hover:text-primary"
            >
              {{ social.label }} <span aria-hidden="true">&nearr;</span>
            </a>
          </li>
        </ul>
      </div>

      <!-- Portrait -->
      <div class="order-1 mx-auto w-full max-w-60 animate-fade-up [animation-delay:200ms] sm:max-w-xs md:order-2 md:max-w-none lg:max-w-sm">
        <div class="relative">
          <div class="absolute inset-0 translate-x-3 translate-y-3 rounded-2xl border border-primary/40" aria-hidden="true" />
          <img
            :src="portrait.src"
            :alt="portrait.alt"
            :width="portrait.width"
            :height="portrait.height"
            class="relative aspect-4/5 w-full rounded-2xl border border-line object-cover object-top"
            fetchpriority="high"
          >
        </div>
      </div>
    </div>
  </section>
</template>
