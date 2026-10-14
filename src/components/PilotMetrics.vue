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
        subtitle="Metas realistas e focadas na proximidade humana: garantir atenção contínua e dedicada a cada idoso, sem sobrecarregar os jovens voluntários."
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
          <strong>Acompanhamento e Transparência:</strong> Cada momento de contacto é acompanhado com discrição pela equipa paroquial, assegurando a segurança dos participantes e a prestação de contas à Diocese do Porto no relatório final.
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

/* ==========================================================================\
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
    grid-template-columns: repeat(4, 1fr);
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
  .ledger-item {
    border-right: 1px solid var(--color-border-dark);
  }
  .ledger-item:last-child {
    border-right: none;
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
  font-family: var(--font-sans);
  font-size: clamp(2.75rem, 4.5vw, 3.75rem);
  font-weight: 800;
  line-height: 1;
  color: var(--color-brand);
  letter-spacing: -0.04em;
}

.ledger-unit {
  font-size: 1.25rem;
  font-weight: 700;
  color: var(--color-accent);
}

.ledger-info {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.ledger-label {
  font-family: var(--font-sans);
  font-size: 1.1rem;
  font-weight: 700;
  color: var(--color-text);
  line-height: 1.3;
  margin: 0;
}

.ledger-desc {
  font-size: 0.875rem;
  line-height: 1.6;
  color: var(--color-text-muted);
  margin: 0;
}

/* ==========================================================================\
   Nota de Auditoria
   ========================================================================== */
.metrics-audit-note {
  margin-top: 3rem;
  padding: 1.25rem 1.75rem;
  border-radius: 12px;
  background-color: var(--color-bg-subtle);
  border: 1px solid var(--color-border-dark);
  display: flex;
  align-items: flex-start;
  gap: 1rem;
}

.audit-icon {
  color: var(--color-brand);
  margin-top: 0.15rem;
  flex-shrink: 0;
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
