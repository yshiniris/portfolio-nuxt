<script setup lang="ts">
import { profile, socialLinks } from '~/data/profile'
</script>

<template>
  <HomeHero
    :first-name="profile.firstName"
    :middle-name="profile.middleName"
    :last-name="profile.lastName"
    :role="profile.role"
    :intro="profile.intro"
    :portrait="profile.portrait"
    :socials="socialLinks"
  />
</template>
