<script setup lang="ts">
import SectionTitle from '@/components/SectionTitle.vue'
import { ODS_ITEMS } from '@/data/siteContent'
import { Leaf } from 'lucide-vue-next'

// Imagens Oficiais das ODS fornecidas em assets/ods
import ods03 from '@/assets/ods/03.png'
import ods04 from '@/assets/ods/04.png'
import ods10 from '@/assets/ods/10.png'
import ods11 from '@/assets/ods/11.png'
import ods17 from '@/assets/ods/17.png'

const odsImageMap: Record<string, string> = {
  'ODS 3': ods03,
  'ODS 4': ods04,
  'ODS 10': ods10,
  'ODS 11': ods11,
  'ODS 17': ods17
}

const odsColorMap: Record<string, string> = {
  'ODS 3': '#4c9f38',
  'ODS 4': '#c5192d',
  'ODS 10': '#dd1367',
  'ODS 11': '#fd9d24',
  'ODS 17': '#19486a'
}
</script>

<template>
  <section class="ods-section" aria-labelledby="ods-heading">
    <div class="container">
      <SectionTitle
        id="ods-heading"
        kicker="Impacto Social & Sustentabilidade"
        title="Alinhamento com os Objetivos Globais da ONU"
        subtitle="A solidariedade em Sermonde traduz-se no cumprimento prático dos grandes compromissos de desenvolvimento humano e coesão social."
      />

      <!-- Grelha com os Ícones e Imagens Oficiais das ODS -->
      <div class="ods-grid">
        <article
          v-for="item in ODS_ITEMS"
          :key="item.code"
          class="ods-card"
        >
          <!-- Barra Superior na Cor Oficial da ODS -->
          <div
            class="ods-color-bar"
            :style="{ backgroundColor: odsColorMap[item.code] || '#4c1d95' }"
            aria-hidden="true"
          ></div>

          <div class="ods-card-body">
            <!-- Imagem Oficial do Selo ODS -->
            <div class="ods-image-wrapper">
              <img
                :src="odsImageMap[item.code]"
                :alt="`Logótipo oficial ${item.code} — ${item.title}`"
                class="ods-img"
                width="84"
                height="84"
                loading="lazy"
              />
            </div>

            <div class="ods-text-content">
              <span
                class="ods-badge"
                :style="{
                  backgroundColor: odsColorMap[item.code] || '#4c1d95',
                  color: '#ffffff'
                }"
              >
                {{ item.code }}
              </span>

              <h3 class="ods-title">{{ item.title }}</h3>
              <p class="ods-desc">{{ item.description }}</p>
            </div>
          </div>
        </article>
      </div>

      <!-- Caixa Inspiracional: Laudato Si' com Fundo Sólido Nobre -->
      <div class="laudato-box">
        <div class="laudato-inner">
          <div class="laudato-icon-wrapper" aria-hidden="true">
            <Leaf :size="24" class="laudato-icon" />
          </div>

          <div class="laudato-content">
            <span class="laudato-tag">Ecologia Humana Integral</span>
            <h3 class="laudato-title">Inspirados na Encíclica <em>Laudato Si'</em> (Papa Francisco)</h3>
            <p class="laudato-text">
              Uma comunidade sustentável é aquela que não descarta os seus membros mais frágeis.
              Cuidar dos idosos da nossa freguesia é cuidar da memória viva, da dignidade humana e do futuro comum.
            </p>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.ods-section {
  padding: 5.5rem 0;
  background-color: transparent;
  border-bottom: 1px solid var(--color-border);
}

@media (min-width: 768px) {
  .ods-section {
    padding: 6.5rem 0;
  }
}

.ods-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 1.5rem;
  margin-top: 2.75rem;
  margin-bottom: 3.5rem;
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

@media (min-width: 1200px) {
  .ods-grid {
    grid-template-columns: repeat(5, 1fr);
    gap: 1.25rem;
  }
}

.ods-card {
  background-color: rgba(255, 255, 255, 0.94);
  backdrop-filter: blur(10px);
  -webkit-backdrop-filter: blur(10px);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  overflow: hidden;
  display: flex;
  flex-direction: column;
  box-shadow: 0 4px 14px rgba(15, 23, 42, 0.05);
  transition: transform 0.2s cubic-bezier(0.16, 1, 0.3, 1),
              box-shadow 0.2s cubic-bezier(0.16, 1, 0.3, 1),
              border-color 0.2s ease;
}

.ods-card:hover {
  transform: translateY(-3px);
  box-shadow: 0 10px 24px rgba(15, 23, 42, 0.08);
  border-color: rgba(148, 163, 184, 0.5);
}

.ods-color-bar {
  height: 5px;
  width: 100%;
}

.ods-card-body {
  padding: 1.5rem 1.25rem;
  display: flex;
  flex-direction: column;
  flex-grow: 1;
  gap: 1.15rem;
}

.ods-image-wrapper {
  display: flex;
  align-items: center;
  justify-content: flex-start;
}

.ods-img {
  width: 76px;
  height: 76px;
  object-fit: contain;
  border-radius: 8px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
}

.ods-text-content {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.ods-badge {
  align-self: flex-start;
  font-size: 0.75rem;
  font-weight: 800;
  padding: 0.2rem 0.6rem;
  border-radius: var(--radius-xs);
  letter-spacing: 0.04em;
  text-transform: uppercase;
}

.ods-title {
  font-size: 0.95rem;
  font-weight: 700;
  color: var(--color-text);
  line-height: 1.35;
  margin: 0;
}

.ods-desc {
  font-size: 0.8125rem;
  color: var(--color-text-muted);
  line-height: 1.55;
  margin: 0;
}

/* Caixa Inspiracional: Laudato Si' */
.laudato-box {
  background-color: rgba(255, 255, 255, 0.9);
  backdrop-filter: blur(10px);
  border: 1px solid var(--color-border);
  border-left: 4px solid #16a34a;
  border-radius: var(--radius-md);
  padding: 1.75rem;
  box-shadow: var(--shadow-sm);
}

.laudato-inner {
  display: flex;
  gap: 1.25rem;
  align-items: flex-start;
}

.laudato-icon-wrapper {
  width: 44px;
  height: 44px;
  border-radius: 50%;
  background-color: #dcfce7;
  color: #16a34a;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.laudato-content {
  display: flex;
  flex-direction: column;
  gap: 0.35rem;
}

.laudato-tag {
  font-size: 0.75rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  color: #16a34a;
}

.laudato-title {
  font-size: 1.1rem;
  font-weight: 700;
  color: var(--color-text);
  margin: 0;
}

.laudato-title em {
  color: #15803d;
  font-style: italic;
}

.laudato-text {
  font-size: 0.875rem;
  color: var(--color-text-muted);
  line-height: 1.6;
  margin: 0;
}
</style>
