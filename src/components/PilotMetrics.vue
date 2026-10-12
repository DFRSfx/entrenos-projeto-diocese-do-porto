<script setup lang="ts">
import SectionTitle from '@/components/SectionTitle.vue'
import { PILOT_METRICS } from '@/data/siteContent'
import { ShieldCheck } from '@lucide/vue'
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

/* Grelha Ledger Editorial */
.metrics-ledger {
  display: grid;
  grid-template-columns: 1fr;
  gap: 0;
  border-top: 1px solid var(--color-border);
  border-bottom: 1px solid var(--color-border);
  margin-bottom: 2.5rem;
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
  padding: 2rem 1.5rem;
  border-bottom: 1px solid var(--color-border);
  display: flex;
  flex-direction: column;
  justify-content: flex-start;
  transition: background-color 0.15s ease;
}

@media (min-width: 640px) {
  .ledger-item {
    padding: 2.5rem 2rem;
  }
  .ledger-item:nth-child(odd) {
    border-right: 1px solid var(--color-border);
  }
}

@media (min-width: 1024px) {
  .ledger-item:nth-child(odd) {
    border-right: none;
  }
  .ledger-item:not(:nth-child(3n)) {
    border-right: 1px solid var(--color-border);
  }
}

.ledger-item:hover {
  background-color: var(--color-bg-alt);
}

.ledger-figure {
  display: flex;
  align-items: baseline;
  gap: 0.4rem;
  margin-bottom: 0.65rem;
}

.ledger-num {
  font-family: var(--font-sans);
  font-size: 2.85rem;
  font-weight: 800;
  color: var(--color-brand);
  line-height: 1;
  letter-spacing: -0.04em;
}

.ledger-unit {
  font-size: 1.1rem;
  font-weight: 700;
  color: var(--color-text-muted);
}

.ledger-label {
  font-size: 1rem;
  font-weight: 700;
  color: var(--color-text);
  margin-bottom: 0.35rem;
  line-height: 1.35;
}

.ledger-desc {
  font-size: 0.85rem;
  color: var(--color-text-muted);
  line-height: 1.55;
  margin: 0;
}

/* Nota de Auditoria */
.metrics-audit-note {
  background-color: var(--color-bg-alt);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  padding: 1.25rem 1.5rem;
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
  font-size: 0.85rem;
  color: var(--color-text-muted);
  line-height: 1.6;
  margin: 0;
}

.audit-text strong {
  color: var(--color-text);
}
</style>
