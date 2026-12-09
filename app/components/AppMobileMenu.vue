<script setup lang="ts">
import type { NavLink } from '~/data/navigation'

defineProps<{
  links: NavLink[]
}>()

const emit = defineEmits<{
  close: []
}>()
</script>

<template>
  <!-- DaisyUI drawer side panel; open state is controlled by the layout's drawer-toggle -->
  <div class="drawer-side z-50 lg:hidden">
    <button
      type="button"
      class="drawer-overlay"
      aria-label="Close menu"
      tabindex="-1"
      @click="emit('close')"
    />

    <aside
      id="mobile-menu"
      class="flex min-h-full w-72 max-w-[85vw] flex-col border-l border-line bg-base-200 px-6 py-5"
      aria-label="Mobile navigation"
    >
      <div class="flex h-10 items-center justify-between">
        <span class="font-display text-xl font-semibold tracking-wide">
          Iris<span class="text-primary">;</span>
        </span>
        <button
          type="button"
          class="btn btn-ghost btn-square btn-sm text-lg"
          aria-label="Close menu"
          @click="emit('close')"
        >
          <span aria-hidden="true">&times;</span>
        </button>
      </div>

      <p class="mt-8 font-mono text-xs uppercase tracking-[0.2em] text-faint">
        // navigate
      </p>

      <ul class="menu mt-3 w-full gap-1 p-0">
        <li v-for="(link, index) in links" :key="link.to">
          <NuxtLink
            :to="link.to"
            class="gap-4 py-3 text-base"
            exact-active-class="menu-active"
            @click="emit('close')"
          >
            <span class="font-mono text-xs text-faint">{{ String(index + 1).padStart(2, '0') }}</span>
            {{ link.label }}
            <span v-if="link.badge" class="badge badge-outline badge-primary badge-sm ml-auto font-mono text-[0.65rem] uppercase">{{ link.badge }}</span>
          </NuxtLink>
        </li>
      </ul>

      <NuxtLink to="/contact" class="btn btn-primary btn-block mt-auto" @click="emit('close')">
        Get in touch
      </NuxtLink>
    </aside>
  </div>
</template>
