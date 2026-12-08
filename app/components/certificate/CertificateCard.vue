<script setup lang="ts">
import { formatIssued } from '~/data/certificates'
import type { Certificate } from '~/data/certificates'

const props = defineProps<{
  certificate: Certificate
}>()

const emit = defineEmits<{
  open: [certificate: Certificate]
}>()
</script>

<template>
  <article
    class="card group h-full overflow-hidden border border-line bg-base-200/40 transition duration-300 ease-out-quint hover:-translate-y-1 hover:border-primary/40 hover:bg-base-200"
  >
    <button
      type="button"
      class="relative block cursor-zoom-in overflow-hidden border-b border-line bg-base-300"
      :aria-label="`View the ${certificate.title} certificate full size`"
      @click="emit('open', props.certificate)"
    >
      <img
        :src="certificate.thumbnail"
        :alt="certificate.image.alt"
        width="640"
        height="494"
        loading="lazy"
        class="aspect-4/3 w-full object-cover object-top transition-transform duration-500 ease-out-quint group-hover:scale-[1.03]"
      >
      <span
        class="absolute inset-0 grid place-items-center bg-base-100/60 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        aria-hidden="true"
      >
        <span class="badge border-line bg-base-200 font-mono text-xs uppercase tracking-[0.15em] text-base-content">
          View full size
        </span>
      </span>
    </button>

    <div class="card-body gap-2 p-5">
      <p class="font-mono text-xs uppercase tracking-[0.2em] text-primary">
        {{ certificate.issuer }}
      </p>
      <h2 class="card-title font-display text-xl leading-snug">
        {{ certificate.title }}
      </h2>
      <p class="text-sm text-muted">
        {{ certificate.provider }}
      </p>

      <div class="mt-auto flex items-center justify-between gap-3 border-t border-line pt-4">
        <time :datetime="certificate.issued" class="font-mono text-xs text-faint">
          {{ formatIssued(certificate.issued) }}
        </time>
        <a
          :href="certificate.credential.href"
          target="_blank"
          rel="noopener noreferrer"
          class="text-sm text-muted transition-colors hover:text-primary"
          :aria-label="`${certificate.credential.label}: ${certificate.title} (opens in a new tab)`"
        >
          Verify <span aria-hidden="true">&nearr;</span>
        </a>
      </div>
    </div>
  </article>
</template>
