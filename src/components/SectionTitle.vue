<script setup lang="ts">
interface Props {
  kicker?: string
  title: string
  subtitle?: string
}

withDefaults(defineProps<Props>(), {
  kicker: '',
  subtitle: ''
})
</script>

<template>
  <div class="section-title-block">
    <span v-if="kicker" class="section-kicker">{{ kicker }}</span>
    <h2 class="section-heading">{{ title }}</h2>
    <p v-if="subtitle" class="section-subtitle">{{ subtitle }}</p>
  </div>
</template>

<style scoped>
.section-title-block {
  margin-bottom: 2.25rem;
  text-align: left;
}

.section-kicker {
  display: inline-block;
  font-size: 0.8125rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  color: var(--color-brand);
  margin-bottom: 0.4rem;
}

.section-heading {
  font-size: clamp(1.65rem, 2.8vw, 2.2rem);
  font-weight: 700;
  color: var(--color-text);
  line-height: 1.25;
  margin-bottom: 0.5rem;
  letter-spacing: -0.015em;
}

.section-subtitle {
  font-size: 1.05rem;
  color: var(--color-text-muted);
  line-height: 1.6;
  max-width: 780px;
  margin-bottom: 0;
}
</style>
