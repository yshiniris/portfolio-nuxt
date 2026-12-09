<script setup lang="ts">
import type { NavLink } from '~/data/navigation'

defineProps<{
  status: number
  title: string
  message: string
  /** Path the visitor requested */
  path: string
  /** Pages to suggest instead */
  suggestions: NavLink[]
}>()

const emit = defineEmits<{
  home: []
  back: []
}>()
</script>

<template>
  <section class="site-container grid min-h-[calc(100svh-4rem)] place-items-center py-16">
    <div class="w-full max-w-2xl animate-fade-up">
      <p class="font-mono text-xs uppercase tracking-[0.2em] text-primary">
        // error {{ status }}
      </p>

      <!-- Large status code; the middle digit uses the accent color -->
      <p
        class="mt-4 font-display text-[clamp(6rem,24vw,11rem)] font-semibold leading-none tracking-tight text-base-content/90"
        aria-hidden="true"
      >
        {{ String(status).charAt(0) }}<span class="text-primary">{{ String(status).charAt(1) }}</span>{{ String(status).slice(2) }}
      </p>

      <h1 class="mt-6 font-display text-3xl font-semibold sm:text-4xl">
        {{ title }}
      </h1>
      <p class="mt-3 text-lg leading-relaxed text-muted">
        {{ message }}
      </p>

      <!-- Terminal-style summary of the failed request -->
      <div class="mt-8 overflow-hidden rounded-box border border-line bg-base-200/60 font-mono text-sm">
        <div class="flex items-center gap-1.5 border-b border-line px-4 py-2.5" aria-hidden="true">
          <span class="size-2.5 rounded-full bg-base-300" />
          <span class="size-2.5 rounded-full bg-base-300" />
          <span class="size-2.5 rounded-full bg-base-300" />
        </div>
        <div class="space-y-1 p-4">
          <p class="break-all text-muted">
            <span class="text-faint">$</span> GET <span class="text-base-content">{{ path }}</span>
          </p>
          <p class="text-error">
            &rarr; {{ status }} {{ status === 404 ? 'Not Found' : 'Error' }}
          </p>
        </div>
      </div>

      <div class="mt-8 flex flex-wrap gap-3">
        <button type="button" class="btn btn-primary" @click="emit('home')">
          Back to homepage
        </button>
        <button
          type="button"
          class="btn btn-outline border-line hover:border-primary hover:bg-transparent hover:text-primary"
          @click="emit('back')"
        >
          Go back
        </button>
      </div>

      <nav class="mt-12 border-t border-line pt-6" aria-label="Suggested pages">
        <p class="font-mono text-xs uppercase tracking-[0.2em] text-faint">
          Or try one of these
        </p>
        <ul class="mt-4 flex flex-wrap gap-2">
          <li v-for="link in suggestions" :key="link.to">
            <NuxtLink
              :to="link.to"
              class="btn btn-sm btn-ghost border-line font-normal text-muted hover:border-primary hover:bg-transparent hover:text-primary"
            >
              {{ link.label }}
            </NuxtLink>
          </li>
        </ul>
      </nav>
    </div>
  </section>
</template>
