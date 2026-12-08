<script setup lang="ts">
import { about } from '~/data/profile'
</script>

<template>
  <section class="site-container py-16 lg:py-24">
    <UiSectionHeading
      as="h1"
      index="02"
      label="About me"
      title="The person behind the code."
      class="animate-fade-up"
    />

    <div class="mt-14 grid gap-14 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
      <!-- Photo stays in view while the text scrolls on large screens -->
      <div class="w-full max-w-xs animate-fade-up [animation-delay:150ms] lg:sticky lg:top-28 lg:max-w-none lg:self-start">
        <UiFramedImage :image="about.portrait" aspect="square" priority />
      </div>

      <div class="animate-fade-up [animation-delay:250ms]">
        <AboutBio
          :greeting="about.greeting"
          :story="about.story"
          :quote="about.quote"
          :goal="about.goal"
        />

        <AboutFacts :facts="about.facts" class="reveal mt-12" />

        <div class="reveal mt-12 flex flex-wrap gap-3">
          <NuxtLink to="/tech-stack" class="btn btn-primary">
            See my tech stack
          </NuxtLink>
          <NuxtLink to="/certificates" class="btn btn-outline border-line hover:border-primary hover:bg-transparent hover:text-primary">
            View certificates
          </NuxtLink>
        </div>
      </div>
    </div>
  </section>
</template>
