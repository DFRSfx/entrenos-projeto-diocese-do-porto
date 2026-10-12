<script setup lang="ts">
import SectionTitle from '@/components/SectionTitle.vue'
import { PILOT_METRICS } from '@/data/siteContent'
import { Target } from '@lucide/vue'
</script>

<template>
  <section class="metrics-section" aria-labelledby="metrics-heading">
    <div class="container">
      <SectionTitle
        id="metrics-heading"
        kicker="Metas do Projeto-Piloto"
        title="O nosso primeiro passo em Sermonde."
        subtitle="Objetivos quantitativos e qualitativos realistas definidos para os primeiros 3 meses de implementação na freguesia."
        align="center"
      />

      <div class="metrics-grid">
        <div
          v-for="metric in PILOT_METRICS"
          :key="metric.id"
          class="metric-card"
        >
          <div class="metric-top">
            <span class="metric-value">{{ metric.value }}</span>
            <span v-if="metric.target" class="metric-unit">{{ metric.target }}</span>
          </div>
          <h3 class="metric-label">{{ metric.label }}</h3>
          <p v-if="metric.description" class="metric-desc">
            {{ metric.description }}
          </p>
        </div>
      </div>

      <div class="metrics-footer-note">
        <div class="note-box">
          <Target :size="20" class="note-icon" aria-hidden="true" />
          <p class="note-content">
            Estas metas visam validar o modelo numa escala controlada e humana, permitindo
            aprender, afinar procedimentos de segurança e preparar a futura replicação através do <strong>Kit EntreNós</strong>.
          </p>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.metrics-section {
  padding: 5rem 0;
  background-color: var(--color-surface);
  border-top: 1px solid var(--color-border);
  border-bottom: 1px solid var(--color-border);
}

.metrics-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 1.5rem;
  margin-bottom: 2.5rem;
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
  background-color: var(--color-bg);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  padding: 2rem 1.75rem;
  display: flex;
  flex-direction: column;
  transition: transform 0.2s ease, border-color 0.2s ease, box-shadow 0.2s ease;
}

.metric-card:hover {
  transform: translateY(-2px);
  border-color: var(--color-accent);
  box-shadow: var(--shadow-md);
}

.metric-top {
  display: flex;
  align-items: baseline;
  gap: 0.4rem;
  margin-bottom: 0.5rem;
}

.metric-value {
  font-family: var(--font-display);
  font-size: clamp(2.2rem, 3.5vw, 2.75rem);
  font-weight: 800;
  color: var(--color-accent);
  line-height: 1;
}

.metric-unit {
  font-family: var(--font-display);
  font-size: 1.25rem;
  font-weight: 700;
  color: var(--color-primary);
}

.metric-label {
  font-size: 1.15rem;
  font-weight: 700;
  color: var(--color-primary-dark);
  margin-bottom: 0.5rem;
}

.metric-desc {
  font-size: 0.9rem;
  color: var(--color-text-muted);
  line-height: 1.5;
  margin: 0;
}

.metrics-footer-note {
  max-width: 800px;
  margin: 0 auto;
}

.note-box {
  display: flex;
  align-items: flex-start;
  gap: 1rem;
  background-color: var(--color-primary-subtle);
  border: 1px solid rgba(91, 42, 134, 0.15);
  border-radius: var(--radius-md);
  padding: 1.25rem 1.5rem;
}

.note-icon {
  color: var(--color-primary);
  flex-shrink: 0;
  margin-top: 0.2rem;
}

.note-content {
  font-size: 0.95rem;
  color: var(--color-primary-dark);
  margin: 0;
  line-height: 1.55;
}
</style>
