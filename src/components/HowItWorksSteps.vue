<script setup lang="ts">
import { RouterLink } from 'vue-router'
import SectionTitle from '@/components/SectionTitle.vue'
import { HOW_IT_WORKS_STEPS } from '@/data/siteContent'
import { ArrowRight } from '@lucide/vue'
</script>

<template>
  <section class="how-section" aria-labelledby="how-heading">
    <div class="container">
      <SectionTitle
        id="how-heading"
        kicker="Passo a Passo da Proximidade"
        title="Como nasce e se desenvolve cada encontro"
        subtitle="Um processo transparente em quatro momentos simples, desenhado para criar laços de confiança duradouros entre as gerações."
      />

      <!-- Roteiro Sequencial Editorial com Numerais Ordenados -->
      <div class="timeline-roadmap">
        <article
          v-for="(step, index) in HOW_IT_WORKS_STEPS"
          :key="step.number"
          class="roadmap-step"
        >
          <div class="step-numeral-col">
            <span class="step-large-num">{{ String(index + 1).padStart(2, '0') }}</span>
            <div v-if="index < HOW_IT_WORKS_STEPS.length - 1" class="step-connector" aria-hidden="true"></div>
          </div>

          <div class="step-content-col">
            <h3 class="step-title">{{ step.title }}</h3>
            <p class="step-desc">{{ step.description }}</p>
          </div>
        </article>
      </div>

      <div class="how-footer-cta">
        <p class="how-cta-desc">
          Quer saber como são preparadas as duplas de jovens e como é feito o acompanhamento das famílias?
        </p>
        <RouterLink to="/como-funciona" class="btn btn-secondary how-cta-btn">
          <span>Ver Metodologia Completa e Guiões</span>
          <ArrowRight :size="15" aria-hidden="true" />
        </RouterLink>
      </div>
    </div>
  </section>
</template>

<style scoped>
.how-section {
  padding: 3.5rem 0;
  background-color: var(--color-bg);
  border-bottom: 1px solid var(--color-border);
}

@media (min-width: 768px) {
  .how-section {
    padding: 6rem 0;
  }
}

.timeline-roadmap {
  display: flex;
  flex-direction: column;
  gap: 0;
  margin-bottom: 2.5rem;
  max-width: 900px;
}

@media (min-width: 768px) {
  .timeline-roadmap {
    margin-bottom: 3.5rem;
  }
}

.roadmap-step {
  display: grid;
  grid-template-columns: 60px 1fr;
  gap: 1.5rem;
  position: relative;
  padding-bottom: 2.25rem;
}

@media (min-width: 640px) {
  .roadmap-step {
    grid-template-columns: 90px 1fr;
    gap: 2.5rem;
    padding-bottom: 3rem;
  }
}

.roadmap-step:last-child {
  padding-bottom: 0;
}

.step-numeral-col {
  display: flex;
  flex-direction: column;
  align-items: center;
}

.step-large-num {
  font-family: var(--font-sans);
  font-size: 2.25rem;
  font-weight: 800;
  letter-spacing: -0.04em;
  color: var(--color-brand);
  line-height: 1;
  background-color: var(--color-bg);
  padding: 0 0.35rem;
  z-index: 1;
}

@media (min-width: 640px) {
  .step-large-num {
    font-size: 2.75rem;
    padding: 0 0.5rem;
  }
}

.step-connector {
  width: 2px;
  flex-grow: 1;
  background-color: var(--color-brand-border);
  margin-top: 0.5rem;
}

.step-content-col {
  padding-top: 0.25rem;
  display: flex;
  flex-direction: column;
  gap: 0.35rem;
}

.step-title {
  font-size: 1.15rem;
  font-weight: 700;
  color: var(--color-text);
  margin: 0;
}

@media (min-width: 640px) {
  .step-title {
    font-size: 1.25rem;
  }
}

.step-desc {
  font-size: 0.95rem;
  color: var(--color-text-muted);
  line-height: 1.6;
  margin: 0;
}

/* Rodapé de Ação */
.how-footer-cta {
  background-color: var(--color-bg-alt);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-lg);
  padding: 1.5rem 1.25rem;
  display: flex;
  flex-direction: column;
  gap: 1.25rem;
  align-items: flex-start;
}

@media (min-width: 640px) {
  .how-footer-cta {
    padding: 1.75rem 2rem;
  }
}

@media (min-width: 768px) {
  .how-footer-cta {
    flex-direction: row;
    align-items: center;
    justify-content: space-between;
  }
}

.how-cta-desc {
  font-size: 0.925rem;
  color: var(--color-text);
  font-weight: 600;
  margin: 0;
}

.how-cta-btn {
  width: 100%;
  justify-content: center;
}

@media (min-width: 768px) {
  .how-cta-btn {
    width: auto;
  }
}
</style>
