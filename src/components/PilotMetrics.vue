<script setup lang="ts">
import SectionTitle from '@/components/SectionTitle.vue'
import { PILOT_METRICS } from '@/data/siteContent'
</script>

<template>
  <section class="metrics-section" aria-labelledby="metrics-heading">
    <div class="container">
      <SectionTitle
        id="metrics-heading"
        kicker="Metas do Projeto"
        title="Objetivos do piloto de 3 meses em Sermonde"
        subtitle="Metas realistas e focadas no acompanhamento próximo de cada pessoa, sem sobrecarregar voluntários nem famílias."
      />

      <div class="metrics-grid">
        <div
          v-for="metric in PILOT_METRICS"
          :key="metric.id"
          class="card-clean metric-card"
        >
          <div class="metric-number-line">
            <span class="metric-number">{{ metric.value }}</span>
            <span v-if="metric.target" class="metric-unit">{{ metric.target }}</span>
          </div>
          <h3 class="metric-label">{{ metric.label }}</h3>
          <p class="metric-desc">{{ metric.description }}</p>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.metrics-section {
  padding: 5.5rem 0;
  background-color: var(--color-bg-alt);
  border-bottom: 1px solid var(--color-border);
}

.metrics-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 1.5rem;
}

@media (min-width: 640px) {
  .metrics-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (min-width: 1024px) {
  .metrics-grid {
    grid-template-columns: repeat(3, 1fr);
  }
}

.metric-card {
  display: flex;
  flex-direction: column;
  padding: 2.25rem 2rem;
}

.metric-number-line {
  display: flex;
  align-items: baseline;
  gap: 0.35rem;
  margin-bottom: 0.75rem;
}

.metric-number {
  font-size: 2.5rem;
  font-weight: 800;
  color: var(--color-brand);
  line-height: 1;
}

.metric-unit {
  font-size: 1.05rem;
  color: var(--color-text-muted);
  font-weight: 600;
}

.metric-label {
  font-size: 1.1rem;
  color: var(--color-text);
  margin-bottom: 0.5rem;
}

.metric-desc {
  font-size: 0.885rem;
  color: var(--color-text-muted);
  line-height: 1.55;
  margin: 0;
}
</style>
