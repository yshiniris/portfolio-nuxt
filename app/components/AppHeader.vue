<script setup lang="ts">
const links = [
  { label: 'About', href: '#about' },
  { label: 'Certifications', href: '#certifications' },
  { label: 'Projects', href: '#projects' },
  { label: 'Contact', href: '#contact' }
]

const isMenuOpen = ref(false)

function closeMenu() {
  isMenuOpen.value = false
}
</script>

<template>
  <header class="header">
    <div class="site-container header__inner">
      <NuxtLink to="/" class="header__logo" @click="closeMenu">
        Iris;
      </NuxtLink>

      <button
        class="header__toggle"
        type="button"
        :aria-expanded="isMenuOpen"
        aria-controls="main-nav"
        aria-label="Toggle navigation"
        @click="isMenuOpen = !isMenuOpen"
      >
        <span />
        <span />
        <span />
      </button>

      <nav id="main-nav" class="header__nav" :class="{ 'is-open': isMenuOpen }">
        <a
          v-for="link in links"
          :key="link.href"
          :href="link.href"
          class="header__link"
          @click="closeMenu"
        >
          {{ link.label }}
        </a>
      </nav>
    </div>
  </header>
</template>

<style scoped>
.header {
  position: sticky;
  top: 0;
  z-index: 10;
  height: var(--header-height);
  background-color: rgba(15, 17, 21, 0.85);
  backdrop-filter: blur(8px);
  border-bottom: 1px solid var(--color-border);
}

.header__inner {
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.header__logo {
  font-weight: 700;
  font-size: 1.125rem;
}

.header__nav {
  display: flex;
  gap: var(--space-3);
}

.header__link {
  color: var(--color-text-muted);
  transition: color 0.2s;
}

.header__link:hover,
.header__link:focus-visible {
  color: var(--color-accent);
}

/* Hamburger button (mobile only) */
.header__toggle {
  display: none;
  flex-direction: column;
  gap: 5px;
  padding: var(--space-1);
  background: none;
  border: none;
  cursor: pointer;
}

.header__toggle span {
  width: 22px;
  height: 2px;
  background-color: var(--color-text);
}

@media (max-width: 640px) {
  .header__toggle {
    display: flex;
  }

  .header__nav {
    display: none;
    position: absolute;
    top: var(--header-height);
    left: 0;
    right: 0;
    flex-direction: column;
    gap: 0;
    padding: var(--space-1) var(--space-3);
    background-color: var(--color-surface);
    border-bottom: 1px solid var(--color-border);
  }

  .header__nav.is-open {
    display: flex;
  }

  .header__link {
    padding: var(--space-1) 0;
  }
}
</style>
