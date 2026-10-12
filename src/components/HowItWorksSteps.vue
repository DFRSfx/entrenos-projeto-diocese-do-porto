<script setup lang="ts">
import { RouterLink } from 'vue-router'
import SectionTitle from '@/components/SectionTitle.vue'
import { HOW_IT_WORKS_STEPS } from '@/data/siteContent'
import {
  Search,
  ShieldCheck,
  HeartHandshake,
  Sparkles,
  ArrowRight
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
        kicker="Percurso de Proximidade"
        title="Uma resposta simples, baseada em relações humanas."
        subtitle="Quatro etapas claras para assegurar que cada gesto é acolhido, validado e acompanhado com responsabilidade."
        align="center"
      />

      <div class="steps-container">
        <div
          v-for="step in HOW_IT_WORKS_STEPS"
          :key="step.step"
          class="step-card"
        >
          <div class="step-badge">
            <span class="step-num">Passo {{ step.step }}</span>
          </div>

          <div class="step-icon-wrapper" aria-hidden="true">
            <component
              :is="iconMap[step.iconName || 'Sparkles']"
              :size="26"
            />
          </div>

          <h3 class="step-title">{{ step.title }}</h3>
          <p class="step-text">{{ step.description }}</p>
        </div>
      </div>

      <div class="steps-cta-row">
        <RouterLink to="/como-funciona" class="btn btn-primary">
          <span>Ver percurso detalhado e tipos de apoio</span>
          <ArrowRight :size="18" aria-hidden="true" />
        </RouterLink>
      </div>
    </div>
  </section>
</template>

<style scoped>
.how-it-works-section {
  padding: 5rem 0;
  background-color: var(--color-surface);
  border-top: 1px solid var(--color-border);
  border-bottom: 1px solid var(--color-border);
}

.steps-container {
  display: grid;
  grid-template-columns: 1fr;
  gap: 1.5rem;
  margin-top: 1rem;
  margin-bottom: 2.5rem;
}

@media (min-width: 640px) {
  .steps-container {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (min-width: 1024px) {
  .steps-container {
    grid-template-columns: repeat(4, 1fr);
  }
}

.step-card {
  position: relative;
  background-color: var(--color-bg);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  padding: 2rem 1.5rem 1.75rem 1.5rem;
  display: flex;
  flex-direction: column;
  height: 100%;
  box-shadow: var(--shadow-sm);
  transition: transform 0.2s ease, border-color 0.2s ease, box-shadow 0.2s ease;
}

.step-card:hover {
  transform: translateY(-3px);
  border-color: var(--color-accent);
  box-shadow: var(--shadow-md);
}

.step-badge {
  position: absolute;
  top: -12px;
  left: 1.5rem;
}

.step-num {
  display: inline-block;
  background-color: var(--color-primary);
  color: #ffffff;
  font-size: 0.75rem;
  font-weight: 800;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  padding: 0.25rem 0.65rem;
  border-radius: var(--radius-full);
}

.step-icon-wrapper {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 52px;
  height: 52px;
  border-radius: 14px;
  background-color: var(--color-accent-subtle);
  color: var(--color-accent);
  margin-top: 0.5rem;
  margin-bottom: 1.25rem;
}

.step-title {
  font-size: 1.3rem;
  font-weight: 800;
  color: var(--color-primary-dark);
  margin-bottom: 0.75rem;
}

.step-text {
  font-size: 0.95rem;
  line-height: 1.55;
  color: var(--color-text-muted);
  margin: 0;
}

.steps-cta-row {
  display: flex;
  justify-content: center;
  margin-top: 1rem;
}
</style>
