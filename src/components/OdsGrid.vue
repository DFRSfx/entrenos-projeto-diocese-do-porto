<script setup lang="ts">
import SectionTitle from '@/components/SectionTitle.vue'
import { ODS_ITEMS } from '@/data/siteContent'
import { Globe2, Leaf, HeartHandshake, BookOpen } from '@lucide/vue'
</script>

<template>
  <section class="ods-section" aria-labelledby="ods-heading">
    <div class="container">
      <SectionTitle
        id="ods-heading"
        kicker="Alinhamento Global e Eclesial"
        title="Sustentabilidade, ODS e Doutrina Social da Igreja"
        subtitle="A iniciativa EntreNós articula as orientações da Encíclica Laudato Si' com os Objetivos de Desenvolvimento Sustentável das Nações Unidas na realidade de Sermonde."
      />

      <div class="ods-matrix-grid">
        <article
          v-for="item in ODS_ITEMS"
          :key="item.code"
          class="ods-matrix-card"
        >
          <div class="ods-card-head">
            <span class="ods-number-badge">{{ item.code }}</span>
            <Globe2 :size="16" class="ods-globe-icon" aria-hidden="true" />
          </div>
          <h3 class="ods-card-title">{{ item.title }}</h3>
          <p class="ods-card-desc">{{ item.description }}</p>
        </article>
      </div>

      <!-- Compromisso Eclesial: Laudato Si' -->
      <div class="laudato-formal-card">
        <div class="laudato-icon-wrapper" aria-hidden="true">
          <Leaf :size="24" />
        </div>
        <div class="laudato-text-block">
          <div class="laudato-top">
            <h3 class="laudato-heading">Convergência com os Objetivos Laudato Si' — Papa Francisco</h3>
            <span class="laudato-tag">Ecologia Integral</span>
          </div>
          <p class="laudato-body">
            O EntreNós responde ao apelo fundamental de <strong>escutar o clamor dos pobres e dos esquecidos</strong>,
            combatendo a cultura do descartável que frequentemente atinge as pessoas na velhice. Ao promover encontros
            regulares, a partilha de saberes e o apoio à inclusão digital, a iniciativa constrói uma ecologia humana
            verdadeiramente comunitária e solidária.
          </p>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.ods-section {
  padding: 4.5rem 0;
  background-color: #ffffff;
  border-bottom: 1px solid var(--color-border);
}

.ods-matrix-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 1.25rem;
  margin-bottom: 2.5rem;
}

@media (min-width: 640px) {
  .ods-matrix-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (min-width: 1024px) {
  .ods-matrix-grid {
    grid-template-columns: repeat(3, 1fr);
  }
}

.ods-matrix-card {
  background-color: var(--color-bg);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-xs);
  padding: 1.5rem 1.4rem;
  display: flex;
  flex-direction: column;
}

.ods-card-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 0.85rem;
  padding-bottom: 0.5rem;
  border-bottom: 1px solid var(--color-border-subtle);
}

.ods-number-badge {
  font-family: var(--font-sans);
  font-size: 0.75rem;
  font-weight: 800;
  color: #ffffff;
  background-color: var(--color-primary);
  padding: 0.2rem 0.55rem;
  border-radius: var(--radius-xs);
  letter-spacing: 0.04em;
}

.ods-globe-icon {
  color: var(--color-text-light);
}

.ods-card-title {
  font-family: var(--font-sans);
  font-size: 0.95rem;
  font-weight: 700;
  color: var(--color-primary-dark);
  margin-bottom: 0.45rem;
}

.ods-card-desc {
  font-size: 0.885rem;
  color: var(--color-text-muted);
  line-height: 1.55;
  margin: 0;
}

/* Laudato Si */
.laudato-formal-card {
  display: flex;
  flex-direction: column;
  gap: 1.25rem;
  background-color: #faf7f2;
  border: 1px solid #e0d6c8;
  border-left: 4px solid var(--color-success);
  border-radius: var(--radius-xs);
  padding: 2rem 2.25rem;
}

@media (min-width: 768px) {
  .laudato-formal-card {
    flex-direction: row;
    align-items: flex-start;
  }
}

.laudato-icon-wrapper {
  color: var(--color-success);
  flex-shrink: 0;
  margin-top: 0.25rem;
}

.laudato-text-block {
  flex: 1;
}

.laudato-top {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 0.65rem;
  margin-bottom: 0.65rem;
}

.laudato-heading {
  font-family: var(--font-serif);
  font-size: 1.15rem;
  font-weight: 600;
  color: #1a4231;
  margin: 0;
}

.laudato-tag {
  font-family: var(--font-sans);
  font-size: 0.72rem;
  font-weight: 700;
  color: var(--color-success);
  background-color: #ffffff;
  border: 1px solid var(--color-success-border);
  padding: 0.15rem 0.6rem;
  border-radius: var(--radius-xs);
  text-transform: uppercase;
  letter-spacing: 0.05em;
}

.laudato-body {
  font-size: 0.95rem;
  color: #2b4d3d;
  line-height: 1.65;
  margin: 0;
}
</style>
