<script setup lang="ts">
import type { TechItem } from '~/data/techStack'

defineProps<{
  item: TechItem
}>()
</script>

<template>
  <div
    class="group flex h-full flex-col items-start gap-3 rounded-box border border-line bg-base-200/40 p-4 transition duration-300 ease-out-quint hover:-translate-y-0.5 hover:border-primary/50 hover:bg-base-200 sm:flex-row sm:items-center sm:gap-4"
  >
    <span class="grid size-11 shrink-0 place-items-center rounded-field bg-base-content transition-colors group-hover:bg-white">
      <img
        :src="item.logo"
        alt=""
        width="128"
        height="128"
        loading="lazy"
        class="size-7 object-contain transition-transform duration-300 ease-out-quint group-hover:scale-110"
      >
    </span>
    <span class="min-w-0">
      <span class="block font-medium text-base-content">{{ item.name }}</span>
      <span class="block font-mono text-xs text-faint">{{ item.kind }}</span>
    </span>
  </div>
</template>
