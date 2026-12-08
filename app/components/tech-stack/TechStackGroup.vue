<script setup lang="ts">
import type { TechGroup } from '~/data/techStack'

defineProps<{
  group: TechGroup
  /** Position of the group on the page, shown as a two-digit number */
  position: number
}>()
</script>

<template>
  <section
    class="reveal grid gap-6 border-t border-line py-10 lg:grid-cols-[15rem_1fr] lg:gap-12"
    :aria-labelledby="`tech-group-${position}`"
  >
    <div>
      <p class="font-mono text-xs text-primary">
        {{ String(position).padStart(2, '0') }}
      </p>
      <h2 :id="`tech-group-${position}`" class="mt-2 font-display text-2xl font-semibold">
        {{ group.title }}
      </h2>
      <p class="mt-1 font-mono text-xs uppercase tracking-[0.2em] text-faint">
        {{ group.items.length }} {{ group.items.length === 1 ? 'technology' : 'technologies' }}
      </p>
    </div>

    <ul class="grid grid-cols-2 gap-3 xl:grid-cols-3">
      <li v-for="item in group.items" :key="item.name">
        <TechStackItem :item="item" />
      </li>
    </ul>
  </section>
</template>
