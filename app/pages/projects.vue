<script setup lang="ts">
import { socialLinks } from '~/data/profile'

const github = socialLinks.find(link => link.label === 'GitHub')!
</script>

<template>
  <section class="site-container py-16 lg:py-24">
    <UiSectionHeading
      as="h1"
      index="04"
      label="Projects"
      title="Things I've built."
      class="animate-fade-up"
    />

    <ProjectsComingSoon :github-url="github.href" class="mt-12 animate-fade-up [animation-delay:150ms]" />
  </section>
</template>
