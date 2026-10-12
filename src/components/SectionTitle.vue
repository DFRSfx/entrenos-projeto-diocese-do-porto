<script setup lang="ts">
interface Props {
  kicker?: string
  title: string
  subtitle?: string
  align?: 'left' | 'center'
  dark?: boolean
}

withDefaults(defineProps<Props>(), {
  kicker: '',
  subtitle: '',
  align: 'left',
  dark: false
})
</script>

<template>
  <div
    class="section-title-block"
    :class="[
      `align-${align}`,
      { 'is-dark': dark }
    ]"
  >
    <div v-if="kicker" class="kicker-wrapper">
      <span class="badge-pill kicker-pill">
        {{ kicker }}
      </span>
    </div>
    <h2 class="section-heading">{{ title }}</h2>
    <div class="heading-divider" aria-hidden="true"></div>
    <p v-if="subtitle" class="section-subtitle">{{ subtitle }}</p>
  </div>
</template>

<style scoped>
.section-title-block {
  margin-bottom: 2.75rem;
}

.section-title-block.align-center {
  text-align: center;
  margin-left: auto;
  margin-right: auto;
  max-width: 820px;
}

.kicker-wrapper {
  margin-bottom: 0.85rem;
}

.section-heading {
  font-family: var(--font-serif);
  font-size: clamp(1.85rem, 3.2vw, 2.45rem);
  font-weight: 600;
  line-height: 1.25;
  margin-bottom: 0.85rem;
  letter-spacing: -0.015em;
  color: var(--color-primary-dark);
}

.heading-divider {
  width: 48px;
  height: 2px;
  background-color: var(--color-accent);
  margin-bottom: 1rem;
}

.align-center .heading-divider {
  margin-left: auto;
  margin-right: auto;
}

.section-subtitle {
  font-size: clamp(1.025rem, 1.8vw, 1.15rem);
  color: var(--color-text-muted);
  line-height: 1.65;
  margin-bottom: 0;
}

.is-dark .section-heading {
  color: #ffffff;
}

.is-dark .heading-divider {
  background-color: #e5b3cc;
}

.is-dark .section-subtitle {
  color: #e8e2eb;
}

.is-dark .kicker-pill {
  background-color: rgba(255, 255, 255, 0.12);
  color: #ffffff;
  border-color: rgba(255, 255, 255, 0.25);
}
</style>
