<script setup lang="ts">
import { Info, ShieldCheck } from 'lucide-vue-next'

interface Props {
  title?: string
  message?: string
}

withDefaults(defineProps<Props>(), {
  title: 'Ambiente de Demonstração (Protótipo do Piloto)',
  message:
    'Esta área serve apenas para demonstrar como a equipa da paróquia poderá organizar as atividades durante o projeto-piloto. Todos os nomes e registos aqui apresentados são fictícios e não existem dados reais de munícipes.'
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
          <span>Dados Fictícios / RGPD</span>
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
  gap: 1rem;
  background-color: var(--color-brand-subtle);
  border: 1px solid var(--color-brand-border);
  border-radius: 1rem;
  padding: 1.25rem 1.5rem;
  margin-bottom: 2rem;
}

.disclaimer-icon {
  color: var(--color-brand);
  flex-shrink: 0;
  margin-top: 0.2rem;
}

.disclaimer-body {
  flex: 1;
}

.disclaimer-title-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 0.5rem;
  margin-bottom: 0.35rem;
}

.disclaimer-title {
  font-size: 1rem;
  font-weight: 700;
  color: var(--color-text);
  margin: 0;
}

.safe-badge {
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  font-size: 0.75rem;
  font-weight: 600;
  color: var(--color-brand);
  background-color: rgba(255, 255, 255, 0.7);
  padding: 0.2rem 0.5rem;
  border-radius: 9999px;
  border: 1px solid var(--color-brand-border);
}

.disclaimer-text {
  font-size: 0.875rem;
  color: var(--color-text-muted);
  line-height: 1.5;
  margin: 0;
}
</style>
