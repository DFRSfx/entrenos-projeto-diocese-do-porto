<script setup lang="ts">
import { Info, ShieldCheck } from 'lucide-vue-next'

interface Props {
  title?: string
  message?: string
}

withDefaults(defineProps<Props>(), {
  title: 'Ambiente de Demonstração (Simulador do Piloto)',
  message:
    'Esta área serve apenas para demonstrar como a equipa de coordenação poderá planear e acompanhar os 12 workshops intergeracionais no Centro Social de Sermonde. Todos os registos e métricas aqui apresentados são fictícios e ilustrativos.'
})
</script>

<template>
  <aside
    class="demo-disclaimer"
    role="region"
    aria-label="Aviso de ambiente demonstrativo"
  >
    <div class="disclaimer-icon" aria-hidden="true">
      <Info :size="20" />
    </div>
    <div class="disclaimer-body">
      <div class="disclaimer-title-row">
        <h2 class="disclaimer-title">{{ title }}</h2>
        <span class="safe-badge">
          <ShieldCheck :size="13" aria-hidden="true" />
          <span>Dados Simulados / RGPD</span>
        </span>
      </div>
      <p class="disclaimer-text">{{ message }}</p>
    </div>
  </aside>
</template>

<style scoped>
.demo-disclaimer {
  display: flex;
  align-items: flex-start;
  gap: 0.85rem;
  background-color: var(--color-brand-subtle);
  border: 1px solid var(--color-brand-border);
  border-radius: 0.85rem;
  padding: 1rem;
  margin-bottom: 0.5rem;
  box-sizing: border-box;
}

@media (min-width: 640px) {
  .demo-disclaimer {
    gap: 1rem;
    border-radius: 1rem;
    padding: 1.25rem 1.5rem;
    margin-bottom: 0.75rem;
  }
}

.disclaimer-icon {
  color: var(--color-brand);
  flex-shrink: 0;
  margin-top: 0.15rem;
}

.disclaimer-body {
  display: flex;
  flex-direction: column;
  gap: 0.35rem;
  min-width: 0;
}

.disclaimer-title-row {
  display: flex;
  align-items: center;
  gap: 0.5rem 0.75rem;
  flex-wrap: wrap;
}

.disclaimer-title {
  margin: 0;
  font-size: 0.9375rem;
  font-weight: 700;
  color: var(--color-ink);
}

.safe-badge {
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  font-family: var(--font-sans);
  font-size: 0.6875rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.04em;
  padding: 0.15rem 0.5rem;
  border-radius: 9999px;
  background-color: #ffffff;
  color: var(--color-brand-dark);
  border: 1px solid var(--color-brand-border);
  white-space: nowrap;
}

.disclaimer-text {
  margin: 0;
  font-size: 0.8125rem;
  line-height: 1.5;
  color: var(--color-ink-muted);
}
</style>
