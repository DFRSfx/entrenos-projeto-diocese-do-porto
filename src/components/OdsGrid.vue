<script setup lang="ts">
import SectionTitle from '@/components/SectionTitle.vue'
import { ODS_ITEMS } from '@/data/siteContent'
import { Globe, Leaf } from '@lucide/vue'
</script>

<template>
  <section class="ods-section" aria-labelledby="ods-heading">
    <div class="container">
      <SectionTitle
        id="ods-heading"
        kicker="Impacto Social & Sustentabilidade"
        title="Alinhamento com os Objetivos de Desenvolvimento Sustentável"
        subtitle="O projeto EntreNós responde aos grandes desafios sociais contemporâneos através de ações concretas na freguesia de Sermonde."
      />

      <div class="ods-grid">
        <div
          v-for="item in ODS_ITEMS"
          :key="item.code"
          class="card-clean ods-card"
        >
          <div class="ods-header">
            <span class="ods-badge">{{ item.code }}</span>
          </div>
          <h3 class="ods-title">{{ item.title }}</h3>
          <p class="ods-desc">{{ item.description }}</p>
        </div>
      </div>

      <!-- Caixa Laudato Si' -->
      <div class="card-clean laudato-box">
        <div class="laudato-icon">
          <Leaf :size="24" aria-hidden="true" />
        </div>
        <div class="laudato-content">
          <h3 class="laudato-title">Inspirados na Encíclica Laudato Si' (Papa Francisco)</h3>
          <p class="laudato-text">
            Promovemos uma ecologia humana integral que valoriza a pessoa em todas as fases da vida,
            combatendo a cultura do isolamento e afirmando que nenhuma pessoa idosa deve ser esquecida.
          </p>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.ods-section {
  padding: 4rem 0;
  background-color: var(--color-bg);
  border-bottom: 1px solid var(--color-border);
}

.ods-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 1.25rem;
  margin-bottom: 2rem;
}

@media (min-width: 640px) {
  .ods-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (min-width: 1024px) {
  .ods-grid {
    grid-template-columns: repeat(5, 1fr);
  }
}

.ods-card {
  display: flex;
  flex-direction: column;
}

.ods-header {
  margin-bottom: 0.65rem;
}

.ods-badge {
  display: inline-block;
  font-size: 0.75rem;
  font-weight: 700;
  color: var(--color-brand);
  background-color: var(--color-brand-subtle);
  padding: 0.2rem 0.5rem;
  border-radius: var(--radius-sm);
}

.ods-title {
  font-size: 0.975rem;
  font-weight: 700;
  color: var(--color-text);
  margin-bottom: 0.35rem;
}

.ods-desc {
  font-size: 0.85rem;
  color: var(--color-text-muted);
  line-height: 1.5;
  margin: 0;
}

/* Laudato Si' */
.laudato-box {
  background-color: var(--color-bg-alt);
  display: flex;
  align-items: flex-start;
  gap: 1.25rem;
  padding: 1.75rem;
}

.laudato-icon {
  color: #15803d;
  flex-shrink: 0;
  margin-top: 0.2rem;
}

.laudato-title {
  font-size: 1.1rem;
  font-weight: 700;
  color: var(--color-text);
  margin-bottom: 0.35rem;
}

.laudato-text {
  font-size: 0.925rem;
  color: var(--color-text-muted);
  line-height: 1.55;
  margin: 0;
}
</style>
