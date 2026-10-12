<script setup lang="ts">
import { Info, ShieldCheck } from '@lucide/vue'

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
  border: 1px solid #bfdbfe;
  border-radius: var(--radius-md);
  padding: 1.25rem 1.5rem;
  margin-bottom: 2rem;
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
}

.disclaimer-title-row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.75rem;
}

.disclaimer-title {
  font-size: 1.05rem;
  font-weight: 700;
  color: var(--color-brand-dark);
  margin: 0;
}

.safe-badge {
  display: inline-flex;
  align-items: center;
  gap: 0.3rem;
  font-size: 0.75rem;
  font-weight: 700;
  color: #15803d;
  background-color: #f0fdf4;
  border: 1px solid #bbf7d0;
  padding: 0.2rem 0.5rem;
  border-radius: var(--radius-sm);
}

.disclaimer-text {
  font-size: 0.9rem;
  color: #1e3a8a;
  line-height: 1.55;
  margin: 0;
}
</style>
