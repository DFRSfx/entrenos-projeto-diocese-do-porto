<script setup lang="ts">
import { ShieldCheck, Info } from '@lucide/vue'

interface Props {
  title?: string
  message?: string
  compact?: boolean
}

withDefaults(defineProps<Props>(), {
  title: 'Declaração Institucional — Ambiente Exclusivo de Simulação',
  message:
    'Esta área exemplifica a futura grelha de coordenação comunitária do projeto. Não contém dados reais de pessoas, não efetua registos externos nem constitui uma plataforma operacional ativa.',
  compact: false
})
</script>

<template>
  <aside
    class="demo-disclaimer"
    :class="{ 'is-compact': compact }"
    role="region"
    aria-label="Aviso institucional de ambiente demonstrativo"
  >
    <div class="disclaimer-icon-wrapper" aria-hidden="true">
      <Info :size="20" class="info-icon" />
    </div>
    <div class="disclaimer-content">
      <div class="disclaimer-title-row">
        <h2 class="disclaimer-heading">{{ title }}</h2>
        <span class="safe-badge">
          <ShieldCheck :size="13" aria-hidden="true" />
          <span>Salvaguarda e RGPD</span>
        </span>
      </div>
      <p class="disclaimer-body">{{ message }}</p>
    </div>
  </aside>
</template>

<style scoped>
.demo-disclaimer {
  display: flex;
  align-items: flex-start;
  gap: 1.25rem;
  background-color: var(--color-gold-bg);
  border: 1px solid var(--color-gold-border);
  border-left: 4px solid var(--color-gold);
  border-radius: var(--radius-xs);
  padding: 1.25rem 1.5rem;
  margin-bottom: 2rem;
}

.demo-disclaimer.is-compact {
  padding: 0.85rem 1.15rem;
  margin-bottom: 1.25rem;
}

.disclaimer-icon-wrapper {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 38px;
  height: 38px;
  border-radius: var(--radius-xs);
  background-color: #ffffff;
  border: 1px solid var(--color-gold-border);
  color: var(--color-gold);
  flex-shrink: 0;
}

.is-compact .disclaimer-icon-wrapper {
  width: 32px;
  height: 32px;
}

.disclaimer-content {
  flex: 1;
}

.disclaimer-title-row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 0.5rem;
  margin-bottom: 0.35rem;
}

.disclaimer-heading {
  font-family: var(--font-sans);
  font-size: 0.95rem;
  font-weight: 700;
  color: #5c4412;
  margin: 0;
  letter-spacing: -0.01em;
}

.safe-badge {
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  background-color: #ffffff;
  color: var(--color-success);
  border: 1px solid var(--color-success-border);
  border-radius: var(--radius-xs);
  padding: 0.15rem 0.55rem;
  font-size: 0.72rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.04em;
}

.disclaimer-body {
  margin: 0;
  color: #4f3b15;
  font-size: 0.885rem;
  line-height: 1.55;
}
</style>
