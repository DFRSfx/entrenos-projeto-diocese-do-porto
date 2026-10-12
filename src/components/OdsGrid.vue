<script setup lang="ts">
import SectionTitle from '@/components/SectionTitle.vue'
import { ODS_ITEMS } from '@/data/siteContent'
import { Globe2, Leaf, HeartHandshake } from '@lucide/vue'
</script>

<template>
  <section class="ods-section" aria-labelledby="ods-heading">
    <div class="container">
      <SectionTitle
        id="ods-heading"
        kicker="Sustentabilidade & Doutrina Social"
        title="Alinhamento com os ODS e Laudato Si"
        subtitle="O projeto EntreNós responde aos grandes apelos globais de solidariedade a partir da ação concreta na paróquia e freguesia de Sermonde."
      />

      <div class="ods-grid">
        <div
          v-for="item in ODS_ITEMS"
          :key="item.code"
          class="card-base ods-card"
        >
          <div class="ods-badge-row">
            <span
              class="ods-code-badge"
              :style="{ backgroundColor: item.accentColor || 'var(--color-primary)' }"
            >
              {{ item.code }}
            </span>
            <Globe2 :size="18" class="ods-icon-subtle" aria-hidden="true" />
          </div>
          <h3 class="ods-title">{{ item.title }}</h3>
          <p class="ods-desc">{{ item.description }}</p>
        </div>
      </div>

      <div class="laudato-card">
        <div class="laudato-icon-box" aria-hidden="true">
          <Leaf :size="28" />
        </div>
        <div class="laudato-content">
          <div class="laudato-header">
            <h3 class="laudato-title">Objetivos Laudato Si' — Papa Francisco</h3>
            <span class="laudato-badge">
              <HeartHandshake :size="14" aria-hidden="true" />
              <span>Ecologia Integral</span>
            </span>
          </div>
          <p class="laudato-text">
            O EntreNós concretiza o apelo ao <strong>cuidado dos mais frágeis</strong> e ao
            <strong>clamor dos pobres e excluídos</strong>. Promove uma cultura de encontro fraterno,
            comunidade participativa e o reaproveitamento ético e solidário de equipamentos tecnológicos para a inclusão.
          </p>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.ods-section {
  padding: 5rem 0;
  background-color: var(--color-surface);
  border-top: 1px solid var(--color-border);
  border-bottom: 1px solid var(--color-border);
}

.ods-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 1.5rem;
  margin-bottom: 2.5rem;
}

@media (min-width: 640px) {
  .ods-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (min-width: 1024px) {
  .ods-grid {
    grid-template-columns: repeat(3, 1fr);
  }
}

.ods-card {
  display: flex;
  flex-direction: column;
  height: 100%;
}

.ods-badge-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 1.25rem;
}

.ods-code-badge {
  display: inline-block;
  color: #ffffff;
  font-family: var(--font-display);
  font-weight: 800;
  font-size: 0.85rem;
  padding: 0.35rem 0.75rem;
  border-radius: var(--radius-sm);
  letter-spacing: 0.03em;
}

.ods-icon-subtle {
  color: var(--color-text-light);
}

.ods-title {
  font-size: 1.15rem;
  font-weight: 700;
  color: var(--color-primary-dark);
  margin-bottom: 0.65rem;
}

.ods-desc {
  font-size: 0.95rem;
  color: var(--color-text-muted);
  line-height: 1.55;
  margin: 0;
}

.laudato-card {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
  background: linear-gradient(135deg, #f4fbf7 0%, #ebf7f0 100%);
  border: 1px solid #bfe3d1;
  border-radius: var(--radius-md);
  padding: 2rem 2.25rem;
}

@media (min-width: 768px) {
  .laudato-card {
    flex-direction: row;
    align-items: flex-start;
  }
}

.laudato-icon-box {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 56px;
  height: 56px;
  border-radius: 16px;
  background-color: #ffffff;
  color: var(--color-success);
  border: 1px solid #bfe3d1;
  flex-shrink: 0;
  box-shadow: var(--shadow-sm);
}

.laudato-content {
  flex: 1;
}

.laudato-header {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 0.75rem;
  margin-bottom: 0.65rem;
}

.laudato-title {
  font-size: 1.25rem;
  font-weight: 800;
  color: #1a4d3a;
  margin: 0;
}

.laudato-badge {
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  background-color: #ffffff;
  color: var(--color-success);
  border: 1px solid #bfe3d1;
  border-radius: var(--radius-full);
  padding: 0.25rem 0.75rem;
  font-size: 0.8rem;
  font-weight: 700;
}

.laudato-text {
  font-size: 1rem;
  color: #23523f;
  line-height: 1.6;
  margin: 0;
}
</style>
