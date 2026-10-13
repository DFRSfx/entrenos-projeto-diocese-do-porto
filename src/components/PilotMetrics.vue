<script setup lang="ts">
import SectionTitle from '@/components/SectionTitle.vue'
import { PILOT_METRICS } from '@/data/siteContent'
import { ShieldCheck } from 'lucide-vue-next'
</script>

<template>
  <section class="metrics-section" aria-labelledby="metrics-heading">
    <div class="container">
      <SectionTitle
        id="metrics-heading"
        kicker="Metas do Projeto-Piloto"
        title="Compromissos mensuráveis para 3 meses em Sermonde"
        subtitle="Objetivos práticos e realistas desenhados para garantir que cada pessoa idosa acompanhada recebe atenção genuína, contínua e sem sobrecarga dos jovens voluntários."
      />

      <!-- Grelha Editorial com Réguas Tipográficas — Zero Caixas Monótonas -->
      <div class="metrics-ledger">
        <div
          v-for="metric in PILOT_METRICS"
          :key="metric.id"
          class="ledger-item"
        >
          <div class="ledger-figure">
            <span class="ledger-num">{{ metric.value }}</span>
            <span v-if="metric.target" class="ledger-unit">{{ metric.target }}</span>
          </div>

          <div class="ledger-info">
            <h3 class="ledger-label">{{ metric.label }}</h3>
            <p class="ledger-desc">{{ metric.description }}</p>
          </div>
        </div>
      </div>

      <!-- Nota de Prestação de Contas Paroquial -->
      <div class="metrics-audit-note">
        <div class="audit-icon" aria-hidden="true">
          <ShieldCheck :size="18" />
        </div>
        <p class="audit-text">
          <strong>Avaliação e Supervisão:</strong> Todos os contactos são registados em fichas anónimas de acompanhamento validadas quinzenalmente pela coordenação paroquial e partilhadas no relatório final com a Diocese do Porto.
        </p>
      </div>
    </div>
  </section>
</template>

<style scoped>
.metrics-section {
  padding: 3.5rem 0;
  background-color: var(--color-bg);
  border-bottom: 1px solid var(--color-border);
}

@media (min-width: 768px) {
  .metrics-section {
    padding: 6rem 0;
  }
}

.container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 1.25rem;
}

/* Ledger Tipográfico Editorial — Anti-Slop */
.metrics-ledger {
  display: grid;
  grid-template-columns: 1fr;
  margin-top: 3.5rem;
  border-top: 2px solid var(--color-text);
}

@media (min-width: 640px) {
  .metrics-ledger {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (min-width: 1024px) {
  .metrics-ledger {
    grid-template-columns: repeat(3, 1fr);
  }
}

.ledger-item {
  display: flex;
  flex-direction: column;
  padding: 2.25rem 1.5rem 2.25rem 0;
  border-bottom: 1px solid var(--color-border);
  position: relative;
  transition: transform 0.2s cubic-bezier(0.16, 1, 0.3, 1);
}

@media (min-width: 640px) {
  .ledger-item:nth-child(odd) {
    padding-right: 2rem;
    border-right: 1px solid var(--color-border);
  }
  .ledger-item:nth-child(even) {
    padding-left: 2rem;
    padding-right: 0;
  }
}

@media (min-width: 1024px) {
  .ledger-item:nth-child(odd) {
    border-right: none;
    padding-left: 0;
    padding-right: 0;
  }
  .ledger-item:nth-child(even) {
    padding-left: 0;
    padding-right: 0;
  }
  .ledger-item {
    padding: 2.5rem 2rem 2.5rem 0;
    border-right: 1px solid var(--color-border);
  }
  .ledger-item:nth-child(3n) {
    border-right: none;
    padding-right: 0;
  }
  .ledger-item:nth-child(3n + 2) {
    padding-left: 2rem;
  }
  .ledger-item:nth-child(3n) {
    padding-left: 2rem;
  }
}

.ledger-figure {
  display: flex;
  align-items: baseline;
  gap: 0.35rem;
  margin-bottom: 0.85rem;
}

.ledger-num {
  font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
  font-size: clamp(2.5rem, 4.5vw, 3.75rem);
  font-weight: 800;
  line-height: 1;
  color: var(--color-brand);
  letter-spacing: -0.04em;
  font-feature-settings: 'tnum' on, 'zero' on;
}

.ledger-unit {
  font-size: 1.125rem;
  font-weight: 700;
  color: var(--color-text-muted);
  text-transform: lowercase;
}

.ledger-info {
  display: flex;
  flex-direction: column;
  gap: 0.35rem;
}

.ledger-label {
  font-size: 1.0625rem;
  font-weight: 700;
  color: var(--color-text);
  line-height: 1.35;
  margin: 0;
}

.ledger-desc {
  font-size: 0.875rem;
  color: var(--color-text-muted);
  line-height: 1.6;
  margin: 0;
}

/* Nota de Auditoria */
.metrics-audit-note {
  margin-top: 3.5rem;
  padding: 1.25rem 1.5rem;
  border-radius: 12px;
  background-color: var(--color-brand-subtle);
  border: 1px solid var(--color-brand-border);
  display: flex;
  align-items: flex-start;
  gap: 0.85rem;
}

.audit-icon {
  color: var(--color-brand);
  flex-shrink: 0;
  margin-top: 0.15rem;
}

.audit-text {
  font-size: 0.875rem;
  line-height: 1.6;
  color: var(--color-text-muted);
  margin: 0;
}

.audit-text strong {
  color: var(--color-text);
}
</style>
