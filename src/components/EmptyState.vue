<script setup lang="ts">
import { Inbox } from 'lucide-vue-next'

interface Props {
  title?: string
  description?: string
  message?: string
}

withDefaults(defineProps<Props>(), {
  title: 'Sem registos para o filtro selecionado',
  description: 'Experimente selecionar outro filtro ou limpar a pesquisa para visualizar as atividades da demonstração.',
  message: ''
})
</script>

<template>
  <div class="empty-state-card" role="status">
    <div class="empty-icon-box" aria-hidden="true">
      <Inbox :size="32" />
    </div>
    <h3 class="empty-title">{{ title }}</h3>
    <p class="empty-desc">{{ message || description }}</p>
  </div>
</template>

<style scoped>
.empty-state-card {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-align: center;
  padding: 3rem 1.5rem;
  background-color: rgba(255, 255, 255, 0.7);
  backdrop-filter: blur(10px);
  border: 1px dashed var(--color-border);
  border-radius: 1.25rem;
  margin: 1.5rem 0;
}

.empty-icon-box {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 56px;
  height: 56px;
  border-radius: 50%;
  background-color: var(--color-brand-subtle);
  color: var(--color-brand);
  margin-bottom: 1rem;
}

.empty-title {
  font-size: 1.125rem;
  font-weight: 700;
  color: var(--color-text);
  margin: 0 0 0.5rem 0;
}

.empty-desc {
  font-size: 0.875rem;
  color: var(--color-text-muted);
  max-width: 420px;
  line-height: 1.5;
  margin: 0;
}
</style>
