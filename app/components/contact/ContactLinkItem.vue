<script setup lang="ts">
import type { SocialLink } from '~/data/profile'

defineProps<{
  link: SocialLink
  /** Position in the list, shown as a two-digit number */
  position: number
}>()
</script>

<template>
  <a
    :href="link.href"
    target="_blank"
    rel="noopener noreferrer"
    class="group grid grid-cols-[auto_1fr_auto] items-center gap-x-5 gap-y-1 px-2 py-6 transition-colors duration-300 hover:bg-base-200/60 sm:px-4"
    :aria-label="`${link.label}: ${link.handle} (opens in a new tab)`"
  >
    <span class="font-mono text-xs text-faint transition-colors group-hover:text-primary">
      {{ String(position).padStart(2, '0') }}
    </span>

    <span class="min-w-0">
      <span class="block font-display text-2xl font-semibold transition-colors group-hover:text-primary sm:text-3xl">
        {{ link.label }}
      </span>
      <span class="mt-1 block truncate font-mono text-xs text-muted sm:text-sm">
        {{ link.handle }}
        <span class="hidden text-faint sm:inline"> &middot; {{ link.description }}</span>
      </span>
    </span>

    <span
      class="grid size-10 place-items-center rounded-full border border-line text-muted transition duration-300 ease-out-quint group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:border-primary group-hover:bg-primary group-hover:text-primary-content"
      aria-hidden="true"
    >
      &nearr;
    </span>
  </a>
</template>
