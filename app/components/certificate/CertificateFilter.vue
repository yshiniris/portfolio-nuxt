<script setup lang="ts">
export interface FilterOption {
  value: string
  count: number
}

defineProps<{
  options: FilterOption[]
}>()

/** Selected option, bound with v-model */
const selected = defineModel<string>({ required: true })
</script>

<template>
  <div class="tabs tabs-box inline-flex flex-wrap gap-1 border border-line bg-base-200/60 p-1" aria-label="Filter certificates by issuer">
    <button
      v-for="option in options"
      :key="option.value"
      type="button"
      class="tab h-9 gap-2 rounded-field px-4 text-sm transition-colors"
      :class="selected === option.value ? 'tab-active bg-base-300! text-base-content' : 'text-muted hover:text-base-content'"
      :aria-pressed="selected === option.value"
      @click="selected = option.value"
    >
      {{ option.value }}
      <span class="font-mono text-xs" :class="selected === option.value ? 'text-primary' : 'text-faint'">
        {{ option.count }}
      </span>
    </button>
  </div>
</template>
