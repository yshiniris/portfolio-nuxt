<script setup lang="ts">
import type { Fact } from '~/data/profile'

defineProps<{
  facts: Fact[]
}>()
</script>

<template>
  <dl class="grid overflow-hidden rounded-box border border-line sm:grid-cols-2">
    <div
      v-for="fact in facts"
      :key="fact.label"
      class="border-b border-line p-5 transition-colors last:border-b-0 hover:bg-base-200 sm:nth-last-2:border-b-0 sm:odd:border-r"
    >
      <dt class="font-mono text-xs uppercase tracking-[0.2em] text-faint">
        {{ fact.label }}
      </dt>
      <dd class="mt-2 text-base text-base-content">
        {{ fact.value }}
      </dd>
    </div>
  </dl>
</template>
