<script setup lang="ts">
import { RouterLink } from 'vue-router'
import SectionTitle from '@/components/SectionTitle.vue'
import { HOW_IT_WORKS_STEPS } from '@/data/siteContent'
import {
  Search,
  ShieldCheck,
  HeartHandshake,
  Sparkles,
  ArrowRight,
  FileCheck
} from '@lucide/vue'

const iconMap: Record<string, unknown> = {
  Search,
  ShieldCheck,
  HeartHandshake,
  Sparkles
}
</script>

<template>
  <section class="how-it-works-section" aria-labelledby="steps-heading">
    <div class="container">
      <SectionTitle
        id="steps-heading"
        kicker="Metodologia e Procedimentos"
        title="Protocolo de proximidade em 4 etapas"
        subtitle="Cada ação é orientada por um circuito rigoroso de salvaguarda, validação pastoral e acompanhamento contínuo em Sermonde."
        align="center"
      />

      <div class="protocol-steps-grid">
        <div
          v-for="step in HOW_IT_WORKS_STEPS"
          :key="step.step"
          class="protocol-step-card"
        >
          <div class="step-top-header">
            <span class="step-index-label">Fase 0{{ step.step }}</span>
            <span class="step-verification-pill">
              <FileCheck :size="13" aria-hidden="true" />
              <span>Verificado</span>
            </span>
          </div>

          <div class="step-body">
            <h3 class="step-title">{{ step.title }}</h3>
            <p class="step-text">{{ step.description }}</p>
          </div>
        </div>
      </div>

      <div class="steps-cta-row">
        <RouterLink to="/como-funciona" class="btn btn-secondary">
          <span>Consultar percurso operacional detalhado</span>
          <ArrowRight :size="16" aria-hidden="true" />
        </RouterLink>
      </div>
    </div>
  </section>
</template>

<style scoped>
.how-it-works-section {
  padding: 4.5rem 0;
  background-color: #ffffff;
  border-bottom: 1px solid var(--color-border);
}

.protocol-steps-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 1.5rem;
  margin-bottom: 2.5rem;
}

@media (min-width: 640px) {
  .protocol-steps-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (min-width: 1024px) {
  .protocol-steps-grid {
    grid-template-columns: repeat(4, 1fr);
  }
}

.protocol-step-card {
  background-color: var(--color-bg);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-xs);
  padding: 1.75rem 1.5rem;
  display: flex;
  flex-direction: column;
  height: 100%;
}

.step-top-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 1.25rem;
  padding-bottom: 0.75rem;
  border-bottom: 1px solid var(--color-border);
}

.step-index-label {
  font-family: var(--font-sans);
  font-size: 0.8rem;
  font-weight: 800;
  color: var(--color-primary-dark);
  text-transform: uppercase;
  letter-spacing: 0.05em;
}

.step-verification-pill {
  display: inline-flex;
  align-items: center;
  gap: 0.3rem;
  font-size: 0.72rem;
  font-weight: 700;
  color: var(--color-success);
  background-color: var(--color-success-bg);
  border: 1px solid var(--color-success-border);
  padding: 0.15rem 0.5rem;
  border-radius: var(--radius-xs);
}

.step-title {
  font-family: var(--font-serif);
  font-size: 1.15rem;
  font-weight: 600;
  color: var(--color-primary-dark);
  margin-bottom: 0.65rem;
  line-height: 1.35;
}

.step-text {
  font-size: 0.9rem;
  line-height: 1.6;
  color: var(--color-text-muted);
  margin: 0;
}

.steps-cta-row {
  display: flex;
  justify-content: center;
  margin-top: 1rem;
}
</style>
