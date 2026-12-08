<script setup lang="ts">
const year = new Date().getFullYear()
</script>

<template>
  <footer class="app-footer">
    <div class="site-container footer__inner">
      <p>&copy; {{ year }} Your Name. All rights reserved.</p>
    </div>
  </footer>
</template>

<style scoped>
.app-footer {
  border-top: 1px solid var(--color-border);
  padding-block: var(--space-3);
  color: var(--color-text-muted);
  font-size: 0.875rem;
}

.footer__inner {
  text-align: center;
}

.app-footer p {
  margin: 0;
}
</style>
