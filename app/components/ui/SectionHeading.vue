<script setup lang="ts">
withDefaults(defineProps<{
  /** Two-digit section number, e.g. "02" */
  index: string
  /** Short mono label shown after the number */
  label: string
  title: string
  description?: string
  /** Heading level: h1 for a page title, h2 for a section inside a page */
  as?: 'h1' | 'h2'
}>(), {
  description: undefined,
  as: 'h2'
})
</script>

<template>
  <header class="max-w-2xl">
    <p class="flex items-center gap-3 font-mono text-xs uppercase tracking-[0.2em] text-primary">
      <span>{{ index }}</span>
      <span class="h-px w-8 bg-primary/50" aria-hidden="true" />
      <span class="text-muted">{{ label }}</span>
    </p>
    <component
      :is="as"
      class="mt-4 font-display text-4xl font-semibold tracking-tight sm:text-5xl"
    >
      {{ title }}
    </component>
    <p v-if="description" class="mt-4 text-lg leading-relaxed text-muted">
      {{ description }}
    </p>
  </header>
</template>
