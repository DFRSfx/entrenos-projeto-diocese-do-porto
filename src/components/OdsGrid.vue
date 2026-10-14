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
        kicker="Secção 10 do PDF Oficial"
        title="Contributo para os ODS e Laudato Si"
        subtitle="Alinhamento oficial da proposta com os Objetivos de Desenvolvimento Sustentável e a encíclica Laudato Si."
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

      <!-- Caixa Inspiracional: Laudato Si' com Texto Exato do PDF Oficial -->
      <div class="laudato-box">
        <div class="laudato-inner">
          <div class="laudato-icon-wrapper" aria-hidden="true">
            <Leaf :size="24" class="laudato-icon" />
          </div>

          <div class="laudato-content">
            <span class="laudato-tag">Secção 10 do Documento de Candidatura</span>
            <h3 class="laudato-title">Relação com os Objetivos Laudato Si</h3>
            <p class="laudato-text">
              O projeto está também relacionado com os Objetivos Laudato Si, especialmente com o cuidado dos mais vulneráveis, o clamor dos pobres, a construção de comunidades participativas e a promoção de estilos de vida mais solidários. A reutilização de equipamentos contribui para uma utilização mais responsável dos recursos e para a redução do desperdício tecnológico.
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
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 1.5rem;
  margin-top: 3.5rem;
}

.ods-card {
  position: relative;
  background-color: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  overflow: hidden;
  transition: transform 0.25s cubic-bezier(0.16, 1, 0.3, 1),
              box-shadow 0.25s cubic-bezier(0.16, 1, 0.3, 1),
              border-color 0.25s ease;
  display: flex;
  flex-direction: column;
}

.ods-card:hover {
  transform: translateY(-4px);
  border-color: rgba(142, 60, 204, 0.35);
  box-shadow: 0 16px 32px -8px rgba(0, 0, 0, 0.08);
}

.ods-color-bar {
  height: 5px;
  width: 100%;
}

.ods-card-body {
  padding: 2rem 1.75rem;
  display: flex;
  flex-direction: column;
  flex-grow: 1;
  gap: 1.25rem;
}

.ods-image-wrapper {
  width: 76px;
  height: 76px;
  border-radius: var(--radius-sm);
  overflow: hidden;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
  flex-shrink: 0;
}

.ods-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

.ods-text-content {
  display: flex;
  flex-direction: column;
  flex-grow: 1;
}

.ods-badge {
  font-family: var(--font-mono, monospace);
  font-size: 0.75rem;
  font-weight: 700;
  padding: 0.2rem 0.55rem;
  border-radius: 4px;
  width: fit-content;
  margin-bottom: 0.65rem;
}

.ods-title {
  font-size: 1.15rem;
  font-weight: 700;
  color: var(--color-ink);
  margin-bottom: 0.5rem;
  line-height: 1.3;
}

.ods-desc {
  font-size: 0.9rem;
  line-height: 1.55;
  color: var(--color-ink-light);
  margin: 0;
}

.laudato-box {
  margin-top: 3.5rem;
  background-color: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  padding: 2.25rem;
  box-shadow: 0 8px 24px -4px rgba(0, 0, 0, 0.04);
}

.laudato-inner {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}

@media (min-width: 768px) {
  .laudato-inner {
    flex-direction: row;
    align-items: flex-start;
    gap: 2rem;
  }
}

.laudato-icon-wrapper {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 52px;
  height: 52px;
  border-radius: var(--radius-md);
  background-color: #ecfdf5;
  border: 1px solid #a7f3d0;
  flex-shrink: 0;
}

.laudato-icon {
  color: #059669;
}

.laudato-content {
  display: flex;
  flex-direction: column;
}

.laudato-tag {
  font-family: var(--font-mono, monospace);
  font-size: 0.75rem;
  font-weight: 700;
  color: #059669;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  margin-bottom: 0.35rem;
}

.laudato-title {
  font-size: 1.25rem;
  font-weight: 700;
  color: var(--color-ink);
  margin-bottom: 0.65rem;
}

.laudato-text {
  font-size: 0.95rem;
  line-height: 1.6;
  color: var(--color-ink-light);
  margin: 0;
  max-width: 72ch;
}
</style>
