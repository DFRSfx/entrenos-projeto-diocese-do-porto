<script setup lang="ts">
import SectionTitle from '@/components/SectionTitle.vue'
import { PILOT_METRICS } from '@/data/siteContent'
import { ShieldCheck } from 'lucide-vue-next'
</script>

<template>
  <section class="metrics-section" aria-labelledby="metrics-heading">
    <div class="content-wrap">
      <SectionTitle
        id="metrics-heading"
        kicker="Metas do Projeto-Piloto"
        title="O impacto que queremos criar nos primeiros 3 meses"
        subtitle="Metas de planeamento submetidas à Diocese do Porto: quatro workshops por mês no Centro Social de Sermonde, promovendo participação ativa e aprendizagem recíproca."\n      />

      <!-- Grelha Editorial com Réguas Tipográficas — 6 Indicadores Oficiais -->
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

      <!-- Nota de Transparência e Planeamento -->
      <div class="metrics-audit-note">
        <div class="audit-icon" aria-hidden="true">
          <ShieldCheck :size="18" />
        </div>
        <p class="audit-text">
          <strong>Transparência e Planeamento:</strong> Os valores indicados são propostas de referência para o período piloto de 3 meses. As atividades serão articuladas de perto com as entidades dinamizadoras e ajustadas de forma participada com a comunidade.
        </p>
      </div>
    </div>
  </section>
</template>

<style scoped>
.metrics-section {
  width: 100%;
  position: relative;
  isolation: isolate;
  background-color: var(--color-bg);
  padding: 4.5rem 0;
}

@media (min-width: 768px) {
  .metrics-section {
    padding: 6.5rem 0;
  }
}

/* ==========================================================================
   Grelha Ledger / Editorial — Dividida por Réguas Limpas
   ========================================================================== */
.metrics-ledger {
  display: grid;
  grid-template-columns: 1fr;
  margin-top: 3.5rem;
  border-top: 2px solid var(--color-border-dark);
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
  padding: 2.25rem 1.5rem;
  border-bottom: 1px solid var(--color-border-dark);
  display: flex;
  flex-direction: column;
  gap: 1.25rem;
  transition: background-color 0.2s ease;
}

@media (min-width: 640px) {
  .ledger-item:nth-child(odd) {
    border-right: 1px solid var(--color-border-dark);
  }
}

@media (min-width: 1024px) {
  .ledger-item:nth-child(odd) {
    border-right: 1px solid var(--color-border-dark);
  }
  .ledger-item:nth-child(3n) {
    border-right: none;
  }
  .ledger-item:nth-child(3n + 1),
  .ledger-item:nth-child(3n + 2) {
    border-right: 1px solid var(--color-border-dark);
  }
}

.ledger-item:hover {
  background-color: var(--color-bg-subtle);
}

.ledger-figure {
  display: flex;
  align-items: baseline;
  gap: 0.35rem;
}

.ledger-num {
  font-size: 2.75rem;
  font-weight: 800;
  letter-spacing: -0.03em;
  line-height: 1;
  color: var(--color-brand-dark);
}

.ledger-unit {
  font-family: var(--font-mono);
  font-size: 0.8125rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  color: var(--color-ink-muted);
}

.ledger-info {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.ledger-label {
  font-size: 1.125rem;
  font-weight: 700;
  color: var(--color-ink);
  line-height: 1.3;
}

.ledger-desc {
  font-size: 0.875rem;
  line-height: 1.6;
  color: var(--color-ink-muted);
}

/* ==========================================================================
   Nota de Auditoria
   ========================================================================== */
.metrics-audit-note {
  margin-top: 2.5rem;
  padding: 1.25rem 1.5rem;
  border-radius: 0.75rem;
  background-color: var(--color-bg-subtle);
  border: 1px solid var(--color-border);
  display: flex;
  align-items: flex-start;
  gap: 1rem;
}

.audit-icon {
  color: var(--color-brand);
  flex-shrink: 0;
  margin-top: 0.15rem;
}

.audit-text {
  font-size: 0.875rem;
  line-height: 1.6;
  color: var(--color-ink-muted);
}

.audit-text strong {
  color: var(--color-ink);
}
</style>
