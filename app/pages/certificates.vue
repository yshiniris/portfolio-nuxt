<script setup lang="ts">
import { certificates } from '~/data/certificates'
import type { Certificate } from '~/data/certificates'

const ALL = 'All'

// Filter options with counts: "All" first, then each issuer in order of appearance
const filterOptions = computed(() => {
  const issuers = [...new Set(certificates.map(c => c.issuer))]
  return [
    { value: ALL, count: certificates.length },
    ...issuers.map(issuer => ({
      value: issuer,
      count: certificates.filter(c => c.issuer === issuer).length
    }))
  ]
})

const activeFilter = ref(ALL)

const visibleCertificates = computed(() =>
  activeFilter.value === ALL
    ? certificates
    : certificates.filter(c => c.issuer === activeFilter.value)
)

// Certificate currently open in the modal
const selected = ref<Certificate | null>(null)
</script>

<template>
  <section class="site-container py-16 lg:py-24">
    <UiSectionHeading
      as="h1"
      index="05"
      label="Certificates"
      title="Credentials I've earned."
      :description="`${certificates.length} certificates from Microsoft, Cisco, and Saylor University. Open any certificate to see it full size, or verify it with the issuer.`"
      class="animate-fade-up"
    />

    <div class="mt-10 animate-fade-up [animation-delay:150ms]">
      <CertificateFilter v-model="activeFilter" :options="filterOptions" />
    </div>

    <TransitionGroup
      tag="ul"
      class="relative mt-8 grid animate-fade-up gap-5 [animation-delay:250ms] sm:grid-cols-2 lg:grid-cols-3"
      enter-active-class="transition duration-300 ease-out-quint"
      enter-from-class="opacity-0 translate-y-2"
      leave-active-class="absolute opacity-0 transition duration-150"
      move-class="transition duration-300 ease-out-quint"
    >
      <li v-for="certificate in visibleCertificates" :key="certificate.slug">
        <CertificateCard :certificate="certificate" @open="selected = $event" />
      </li>
    </TransitionGroup>

    <CertificateModal :certificate="selected" @close="selected = null" />
  </section>
</template>
