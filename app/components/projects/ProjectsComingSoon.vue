<script setup lang="ts">
defineProps<{
  /** Where visitors can see work in the meantime */
  githubUrl: string
}>()
</script>

<template>
  <div class="relative overflow-hidden rounded-box border border-line bg-base-200/40 p-8 sm:p-12">
    <!-- Faint grid, matching the home hero -->
    <div
      class="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,var(--color-line)_1px,transparent_1px),linear-gradient(to_bottom,var(--color-line)_1px,transparent_1px)] bg-size-[48px_48px] opacity-40 mask-[radial-gradient(ellipse_80%_80%_at_100%_0%,black,transparent)]"
      aria-hidden="true"
    />

    <div class="relative max-w-xl">
      <p class="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-3 py-1 font-mono text-xs uppercase tracking-[0.2em] text-primary">
        <span class="relative flex size-2" aria-hidden="true">
          <span class="absolute inline-flex size-full animate-ping rounded-full bg-primary opacity-60 motion-reduce:hidden" />
          <span class="relative inline-flex size-2 rounded-full bg-primary" />
        </span>
        In progress
      </p>

      <h2 class="mt-6 font-display text-3xl font-semibold leading-tight sm:text-4xl">
        Projects are coming soon.
      </h2>
      <p class="mt-4 text-lg leading-relaxed text-muted">
        I'm preparing write-ups of the things I've built. Until they're ready, you can browse my repositories on GitHub.
      </p>

      <div class="mt-8 flex flex-wrap gap-3">
        <a :href="githubUrl" target="_blank" rel="noopener noreferrer" class="btn btn-primary">
          Browse my GitHub <span aria-hidden="true">&nearr;</span>
        </a>
        <NuxtLink to="/certificates" class="btn btn-outline border-line hover:border-primary hover:bg-transparent hover:text-primary">
          View certificates
        </NuxtLink>
      </div>
    </div>
  </div>
</template>
