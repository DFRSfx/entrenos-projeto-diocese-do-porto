<script setup lang="ts">
import { AlertCircle, ShieldCheck } from '@lucide/vue'

interface Props {
  title?: string
  message?: string
  compact?: boolean
}

withDefaults(defineProps<Props>(), {
  title: 'Demonstração — dados fictícios',
  message:
    'Esta área exemplifica como uma futura ferramenta de organização poderá funcionar. Não contém dados reais, não permite inscrições e não representa uma plataforma operacional.',
  compact: false
})
</script>

<template>
  <aside
    class="demo-disclaimer"
    :class="{ 'is-compact': compact }"
    role="region"
    aria-label="Aviso de protótipo de demonstração"
  >
    <div class="disclaimer-icon-wrapper" aria-hidden="true">
      <AlertCircle :size="24" class="alert-icon" />
    </div>
    <div class="disclaimer-content">
      <div class="disclaimer-title-row">
        <h2 class="disclaimer-heading">{{ title }}</h2>
        <span class="safe-badge">
          <ShieldCheck :size="14" aria-hidden="true" />
          <span>Privacidade Garantida</span>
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
  background-color: var(--color-warning-bg);
  border: 2px solid var(--color-warning-border);
  border-radius: var(--radius-md);
  padding: 1.25rem 1.5rem;
  box-shadow: 0 4px 12px rgba(154, 91, 0, 0.08);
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
  width: 44px;
  height: 44px;
  border-radius: var(--radius-sm);
  background-color: #fdead3;
  color: var(--color-warning);
  flex-shrink: 0;
}

.is-compact .disclaimer-icon-wrapper {
  width: 36px;
  height: 36px;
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
  font-family: var(--font-display);
  font-size: 1.125rem;
  font-weight: 800;
  color: #784400;
  margin: 0;
}

.safe-badge {
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  background-color: #ffffff;
  color: var(--color-success);
  border: 1px solid var(--color-success-border);
  border-radius: var(--radius-full);
  padding: 0.2rem 0.6rem;
  font-size: 0.75rem;
  font-weight: 700;
}

.disclaimer-body {
  margin: 0;
  color: #553303;
  font-size: 0.95rem;
  line-height: 1.5;
}
</style>
