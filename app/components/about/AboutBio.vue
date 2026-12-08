<script setup lang="ts">
defineProps<{
  greeting: string
  /** Paragraphs before the quote */
  story: string[]
  quote: string
  /** Paragraph after the quote */
  goal: string
}>()
</script>

<template>
  <div>
    <p class="font-display text-2xl italic text-base-content">
      {{ greeting }}
    </p>

    <div class="mt-6 space-y-5 text-lg leading-relaxed text-muted">
      <p v-for="(paragraph, i) in story" :key="i">
        {{ paragraph }}
      </p>
    </div>

    <blockquote class="reveal my-10 border-l-2 border-primary pl-6">
      <p class="font-display text-2xl leading-snug text-base-content sm:text-3xl">
        &ldquo;{{ quote }}&rdquo;
      </p>
    </blockquote>

    <p class="reveal text-lg leading-relaxed text-muted">
      {{ goal }}
    </p>
  </div>
</template>
