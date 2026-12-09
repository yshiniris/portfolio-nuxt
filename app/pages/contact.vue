<script setup lang="ts">
import { socialLinks } from '~/data/profile'
</script>

<template>
  <section class="site-container py-16 lg:py-24">
    <div class="grid gap-14 lg:grid-cols-[1fr_1.1fr] lg:gap-20">
      <div class="animate-fade-up">
        <UiSectionHeading
          as="h1"
          index="06"
          label="Contact"
          title="Let's connect and make things happen."
          description="I'm always happy to connect with fellow developers, classmates, and anyone who enjoys building things for the web. You can find me on the platforms below."
        />
      </div>

      <nav aria-label="Contact links" class="animate-fade-up [animation-delay:150ms] lg:pt-8">
        <ul class="divide-y divide-line border-y border-line">
          <li v-for="(link, i) in socialLinks" :key="link.href">
            <ContactLinkItem :link="link" :position="i + 1" />
          </li>
        </ul>
      </nav>
    </div>
  </section>
</template>
