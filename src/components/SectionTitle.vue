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
    <span v-if="kicker" class="badge-pill kicker-pill">
      {{ kicker }}
    </span>
    <h2 class="section-heading">{{ title }}</h2>
    <p v-if="subtitle" class="section-subtitle">{{ subtitle }}</p>
  </div>
</template>

<style scoped>
.section-title-block {
  margin-bottom: 2.5rem;
}

.section-title-block.align-center {
  text-align: center;
  margin-left: auto;
  margin-right: auto;
  max-width: 780px;
}

.kicker-pill {
  margin-bottom: 0.85rem;
}

.section-heading {
  font-size: clamp(1.75rem, 3.2vw, 2.35rem);
  font-weight: 800;
  line-height: 1.2;
  margin-bottom: 0.85rem;
  letter-spacing: -0.02em;
}

.section-subtitle {
  font-size: clamp(1rem, 1.8vw, 1.15rem);
  color: var(--color-text-muted);
  line-height: 1.6;
  margin-bottom: 0;
}

.is-dark .section-heading {
  color: #ffffff;
}

.is-dark .section-subtitle {
  color: #ede7f2;
}

.is-dark .kicker-pill {
  background-color: rgba(255, 255, 255, 0.15);
  color: #ffffff;
  border-color: rgba(255, 255, 255, 0.25);
}
</style>
