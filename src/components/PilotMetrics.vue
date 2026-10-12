<script setup lang="ts">
import SectionTitle from '@/components/SectionTitle.vue'
import { PILOT_METRICS } from '@/data/siteContent'
import { FileSpreadsheet, CheckCircle2 } from '@lucide/vue'
</script>

<template>
  <section class="metrics-section" aria-labelledby="metrics-heading">
    <div class="container">
      <SectionTitle
        id="metrics-heading"
        kicker="Quadro de Metas e Indicadores"
        title="Compromissos quantitativos para o piloto de 3 meses"
        subtitle="Objetivos delimitados com prudência e rigor para assegurar profundidade relacional e controlo de qualidade pastoral em Sermonde."
        align="center"
      />

      <!-- Grelha de Indicadores Documentais -->
      <div class="metrics-document-grid">
        <div
          v-for="metric in PILOT_METRICS"
          :key="metric.id"
          class="metric-box"
        >
          <div class="metric-box-top">
            <span class="metric-index-tag">Meta 0{{ metric.id }}</span>
            <span class="metric-target-chip">{{ metric.target }}</span>
          </div>

          <div class="metric-numeric-row">
            <span class="metric-val">{{ metric.value }}</span>
          </div>

          <h3 class="metric-name">{{ metric.label }}</h3>
          <p v-if="metric.description" class="metric-purpose">
            {{ metric.description }}
          </p>
        </div>
      </div>

      <!-- Nota Metodológica de Avaliação -->
      <div class="evaluation-note-card">
        <div class="eval-icon-col" aria-hidden="true">
          <FileSpreadsheet :size="24" />
        </div>
        <div class="eval-text-col">
          <h4 class="eval-title">Metodologia de Verificação Paroquial</h4>
          <p class="eval-desc">
            Cada contacto e sessão será registado em folha de atividade interna pelos jovens e revisto
            nas reuniões de acompanhamento com o adulto de referência e a instituição parceira.
            O objetivo não é o volume estatístico, mas a consolidação de vínculos humanos autênticos.
          </p>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.metrics-section {
  padding: 4.5rem 0;
  background-color: #ffffff;
  border-bottom: 1px solid var(--color-border);
}

.metrics-document-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 1.25rem;
  margin-bottom: 2.5rem;
}

@media (min-width: 640px) {
  .metrics-document-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (min-width: 1024px) {
  .metrics-document-grid {
    grid-template-columns: repeat(3, 1fr);
  }
}

.metric-box {
  background-color: var(--color-bg);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-xs);
  padding: 1.5rem 1.4rem;
  display: flex;
  flex-direction: column;
}

.metric-box-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 0.75rem;
  padding-bottom: 0.5rem;
  border-bottom: 1px solid var(--color-border-subtle);
}

.metric-index-tag {
  font-family: var(--font-sans);
  font-size: 0.72rem;
  font-weight: 700;
  color: var(--color-text-light);
  text-transform: uppercase;
  letter-spacing: 0.05em;
}

.metric-target-chip {
  font-family: var(--font-sans);
  font-size: 0.72rem;
  font-weight: 700;
  color: var(--color-primary);
  background-color: var(--color-primary-subtle);
  padding: 0.15rem 0.5rem;
  border-radius: var(--radius-xs);
}

.metric-numeric-row {
  margin-bottom: 0.35rem;
}

.metric-val {
  font-family: var(--font-serif);
  font-size: 2.2rem;
  font-weight: 700;
  color: var(--color-primary-dark);
  line-height: 1.1;
}

.metric-name {
  font-family: var(--font-sans);
  font-size: 0.95rem;
  font-weight: 700;
  color: var(--color-primary-dark);
  margin-bottom: 0.35rem;
}

.metric-purpose {
  font-size: 0.85rem;
  color: var(--color-text-muted);
  line-height: 1.5;
  margin: 0;
}

.evaluation-note-card {
  display: flex;
  align-items: flex-start;
  gap: 1.25rem;
  background-color: var(--color-surface-subtle);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-xs);
  padding: 1.5rem 1.75rem;
  max-width: 920px;
  margin: 0 auto;
}

.eval-icon-col {
  color: var(--color-primary);
  flex-shrink: 0;
  margin-top: 0.2rem;
}

.eval-title {
  font-family: var(--font-sans);
  font-size: 0.85rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  color: var(--color-primary-dark);
  margin-bottom: 0.35rem;
}

.eval-desc {
  font-size: 0.885rem;
  color: var(--color-text-muted);
  line-height: 1.6;
  margin: 0;
}
</style>
