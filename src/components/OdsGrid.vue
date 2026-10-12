<script setup lang="ts">
import { type Component } from 'vue'
import SectionTitle from '@/components/SectionTitle.vue'
import { ODS_ITEMS } from '@/data/siteContent'
import {
  HeartPulse,
  GraduationCap,
  Users,
  Building2,
  Handshake,
  Leaf,
  Globe
} from '@lucide/vue'

const iconMap: Record<string, Component> = {
  HeartPulse,
  GraduationCap,
  Users,
  Building2,
  Handshake
}

const odsThemeMap: Record<string, { bg: string; color: string; border: string }> = {
  'ODS 3': { bg: '#4c9f38', color: '#ffffff', border: '#4c9f38' },
  'ODS 4': { bg: '#c5192d', color: '#ffffff', border: '#c5192d' },
  'ODS 10': { bg: '#dd1367', color: '#ffffff', border: '#dd1367' },
  'ODS 11': { bg: '#fd9d24', color: '#ffffff', border: '#fd9d24' },
  'ODS 17': { bg: '#19486a', color: '#ffffff', border: '#19486a' }
}

const getTheme = (code: string) => {
  return odsThemeMap[code] || { bg: '#4c1d95', color: '#ffffff', border: '#4c1d95' }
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

      <!-- Grelha Editorial ODS com Bordas Precisas -->
      <div class="ods-grid">
        <article
          v-for="item in ODS_ITEMS"
          :key="item.code"
          class="ods-card"
        >
          <div
            class="ods-color-bar"
            :style="{ backgroundColor: getTheme(item.code).border }"
            aria-hidden="true"
          ></div>

          <div class="ods-card-body">
            <div class="ods-header">
              <span
                class="ods-badge"
                :style="{
                  backgroundColor: getTheme(item.code).bg,
                  color: getTheme(item.code).color
                }"
              >
                {{ item.code }}
              </span>

              <div
                class="ods-icon-box"
                :style="{ color: getTheme(item.code).bg }"
                aria-hidden="true"
              >
                <component
                  :is="iconMap[item.icon] || Globe"
                  :size="18"
                />
              </div>
            </div>

            <h3 class="ods-title">{{ item.title }}</h3>
            <p class="ods-desc">{{ item.description }}</p>
          </div>
        </article>
      </div>

      <!-- Caixa Inspiracional: Laudato Si' com Fundo Sólido Nobre -->
      <div class="laudato-box">
        <div class="laudato-inner">
          <div class="laudato-icon-wrapper" aria-hidden="true">
            <Leaf :size="22" class="laudato-icon" />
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
  padding: 6.5rem 0;
  background-color: var(--color-bg);
  border-bottom: 1px solid var(--color-border);
}

.ods-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 1.5rem;
  margin-top: 2.5rem;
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
  background-color: #ffffff;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  overflow: hidden;
  display: flex;
  flex-direction: column;
  box-shadow: var(--shadow-subtle);
  transition: border-color 0.15s ease;
}

.ods-card:hover {
  border-color: #cbd5e1;
}

.ods-color-bar {
  height: 4px;
  width: 100%;
}

.ods-card-body {
  padding: 1.5rem 1.25rem;
  display: flex;
  flex-direction: column;
  flex-grow: 1;
}

.ods-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 1rem;
}

.ods-badge {
  font-size: 0.75rem;
  font-weight: 700;
  padding: 0.25rem 0.55rem;
  border-radius: var(--radius-xs);
  letter-spacing: 0.02em;
}

.ods-icon-box {
  display: flex;
  align-items: center;
  justify-content: center;
}

.ods-title {
  font-size: 0.95rem;
  font-weight: 700;
  color: var(--color-text);
  line-height: 1.35;
  margin-bottom: 0.5rem;
}

.ods-desc {
  font-size: 0.8125rem;
  color: var(--color-text-muted);
  line-height: 1.55;
  margin: 0;
}

/* Caixa Laudato Si' */
.laudato-box {
  background-color: var(--color-bg-alt);
  border: 1px solid var(--color-border);
  border-left: 4px solid var(--color-brand);
  border-radius: var(--radius-lg);
  padding: 2.25rem 2.5rem;
}

.laudato-inner {
  display: flex;
  align-items: flex-start;
  gap: 1.5rem;
}

.laudato-icon-wrapper {
  width: 44px;
  height: 44px;
  border-radius: var(--radius-md);
  background-color: var(--color-brand-subtle);
  border: 1px solid var(--color-brand-border);
  color: var(--color-brand);
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.laudato-content {
  display: flex;
  flex-direction: column;
}

.laudato-tag {
  font-size: 0.75rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  color: var(--color-brand);
  margin-bottom: 0.4rem;
}

.laudato-title {
  font-size: 1.15rem;
  font-weight: 700;
  color: var(--color-text);
  margin-bottom: 0.45rem;
}

.laudato-title em {
  font-style: italic;
  color: var(--color-brand);
}

.laudato-text {
  font-size: 0.925rem;
  color: var(--color-text-muted);
  line-height: 1.65;
  margin: 0;
  max-width: 820px;
}
</style>
