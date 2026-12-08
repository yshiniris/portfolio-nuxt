<script setup lang="ts">
import { techGroups } from '~/data/techStack'

const total = techGroups.reduce((sum, group) => sum + group.items.length, 0)
</script>

<template>
  <section class="site-container py-16 lg:py-24">
    <UiSectionHeading
      as="h1"
      index="03"
      label="Tech stack"
      title="Tools I build with."
      :description="`The ${total} languages, databases, and tools I work with, grouped by what they do.`"
      class="animate-fade-up"
    />

    <div class="mt-14 animate-fade-up [animation-delay:150ms]">
      <TechStackGroup
        v-for="(group, i) in techGroups"
        :key="group.title"
        :group="group"
        :position="i + 1"
      />
    </div>

    <div class="reveal mt-6 flex flex-wrap items-center gap-3 border-t border-line pt-10">
      <NuxtLink to="/certificates" class="btn btn-primary">
        View certificates
      </NuxtLink>
      <NuxtLink to="/about" class="btn btn-outline border-line hover:border-primary hover:bg-transparent hover:text-primary">
        About me
      </NuxtLink>
    </div>
  </section>
</template>
