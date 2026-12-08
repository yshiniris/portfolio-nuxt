<script setup lang="ts">
import type { ImageAsset } from '~/data/profile'

withDefaults(defineProps<{
  image: ImageAsset
  /** Shape of the frame */
  aspect?: 'portrait' | 'square'
  /** Load immediately (above the fold) instead of lazily */
  priority?: boolean
}>(), {
  aspect: 'portrait',
  priority: false
})
</script>

<template>
  <div class="relative">
    <!-- Offset accent outline behind the photo -->
    <div class="absolute inset-0 translate-x-3 translate-y-3 rounded-2xl border border-primary/40" aria-hidden="true" />
    <img
      :src="image.src"
      :alt="image.alt"
      :width="image.width"
      :height="image.height"
      :loading="priority ? 'eager' : 'lazy'"
      :fetchpriority="priority ? 'high' : 'auto'"
      class="relative w-full rounded-2xl border border-line object-cover object-top"
      :class="aspect === 'square' ? 'aspect-square' : 'aspect-4/5'"
    >
  </div>
</template>
