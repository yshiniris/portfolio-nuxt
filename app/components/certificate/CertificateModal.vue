<script setup lang="ts">
import { formatIssued } from '~/data/certificates'
import type { Certificate } from '~/data/certificates'

const props = defineProps<{
  /** Certificate to show; null keeps the dialog closed */
  certificate: Certificate | null
}>()

const emit = defineEmits<{
  close: []
}>()

const dialog = ref<HTMLDialogElement | null>(null)

// Keep the last certificate rendered so content doesn't vanish during the closing animation
const shown = ref<Certificate | null>(null)

watch(() => props.certificate, (certificate) => {
  if (certificate) {
    shown.value = certificate
    if (!dialog.value?.open) dialog.value?.showModal()
  }
  else if (dialog.value?.open) {
    dialog.value.close()
  }
})
</script>

<template>
  <!-- Native <dialog> styled with DaisyUI: Esc and the backdrop close it, focus is trapped inside -->
  <dialog
    ref="dialog"
    class="modal modal-bottom sm:modal-middle"
    :aria-label="shown ? `${shown.title} certificate` : 'Certificate'"
    @close="emit('close')"
  >
    <div v-if="shown" class="modal-box w-full max-w-4xl border border-line bg-base-200 p-0">
      <form method="dialog">
        <button
          class="btn btn-circle btn-sm absolute right-3 top-3 z-10 border-line bg-base-100/80 text-base hover:bg-base-100"
          aria-label="Close"
        >
          <span aria-hidden="true">&times;</span>
        </button>
      </form>

      <img
        :src="shown.image.src"
        :alt="shown.image.alt"
        :width="shown.image.width"
        :height="shown.image.height"
        class="max-h-[60vh] w-full bg-base-300 object-contain"
      >

      <div class="flex flex-col gap-5 p-6 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p class="font-mono text-xs uppercase tracking-[0.2em] text-primary">
            {{ shown.issuer }}
          </p>
          <h2 class="mt-2 font-display text-2xl font-semibold leading-snug">
            {{ shown.title }}
          </h2>
          <p class="mt-1 text-sm text-muted">
            {{ shown.provider }} &middot;
            <time :datetime="shown.issued">{{ formatIssued(shown.issued) }}</time>
          </p>
          <p v-if="shown.credential.code" class="mt-3 text-sm text-muted">
            Verification code:
            <kbd class="kbd kbd-sm ml-1 border-line bg-base-300 font-mono text-base-content">{{ shown.credential.code }}</kbd>
          </p>
        </div>

        <a
          :href="shown.credential.href"
          target="_blank"
          rel="noopener noreferrer"
          class="btn btn-primary shrink-0"
        >
          {{ shown.credential.label }} <span aria-hidden="true">&nearr;</span>
        </a>
      </div>
    </div>

    <form method="dialog" class="modal-backdrop">
      <button aria-label="Close">
        close
      </button>
    </form>
  </dialog>
</template>
