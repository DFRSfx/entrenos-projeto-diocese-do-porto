<script setup lang="ts">
import SectionTitle from '@/components/SectionTitle.vue'
import { ODS_ITEMS } from '@/data/siteContent'
import { Leaf, HeartHandshake, Users, Recycle, Sparkles, Quote } from 'lucide-vue-next'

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

// 3 Pilares Concretos da Proposta Oficial
const laudatoPillars = [
  {
    icon: HeartHandshake,
    title: 'Clamor dos Frágeis & Vulneráveis',
    desc: 'Combate direto ao isolamento e solidão dos seniores em Sermonde, promovendo a escuta atenta e o carinho mútuo entre gerações.'
  },
  {
    icon: Users,
    title: 'Comunidade Participativa & Fraterna',
    desc: 'Construção de laços sociais no Centro Social com música, tradições e convívio, fomentando estilos de vida mais solidários.'
  },
  {
    icon: Recycle,
    title: 'Uso Responsável & Redução do Desperdício',
    desc: 'Capacitação prática nos telemóveis que os participantes já possuem, reutilizando recursos sem consumismo tecnológico supérfluo.'
  }
]
</script>

<template>
  <section class="ods-section" aria-labelledby="ods-title">
    <div class="container">
      <SectionTitle
        title="Alinhamento com os ODS das Nações Unidas"
        subtitle="A candidatura do EntreNós contribui diretamente para 5 Objetivos de Desenvolvimento Sustentável da Agenda 2030, reforçando o impacto social e humano na paróquia de Sermonde."
      />

      <div class="ods-grid">
        <article
          v-for="item in ODS_ITEMS"
          :key="item.code"
          class="ods-card"
        >
          <div
            class="ods-color-bar"
            :style="{ backgroundColor: odsColorMap[item.code] || '#4c1d95' }"
            aria-hidden="true"
          ></div>

          <div class="ods-card-body">
            <!-- Logótipo Oficial da ODS -->
            <div class="ods-logo-container">
              <img
                :src="odsImageMap[item.code]"
                :alt="`Logótipo Oficial ${item.code}: ${item.title}`"
                class="ods-logo-img"
                loading="lazy"
              />
            </div>

            <!-- Conteúdo Editorial -->
            <div class="ods-content">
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

      <!-- Feature Editorial: Compromisso Laudato Si' (Secção 10 do PDF Oficial) -->
      <article class="laudato-feature">
        <!-- Top Editorial Banner -->
        <div class="laudato-header">
          <div class="laudato-badge-row">
            <span class="laudato-kicker">
              <Leaf :size="14" class="laudato-kicker-icon" aria-hidden="true" />
              <span>Encíclica Social Laudato Si' · Secção 10 da Proposta</span>
            </span>
            <span class="laudato-origin">Diocese do Porto · Concurso «Atreve-te a Sonhar!»</span>
          </div>

          <h3 class="laudato-headline">
            Ecologia Humana, Fraternidade e Cuidado dos Vulneráveis
          </h3>
          
          <blockquote class="laudato-quote">
            <Quote :size="20" class="laudato-quote-mark" aria-hidden="true" />
            <p>
              «O projeto está também relacionado com os Objetivos Laudato Si, especialmente com o cuidado dos mais vulneráveis, o clamor dos pobres, a construção de comunidades participativas e a promoção de estilos de vida mais solidários. A reutilização de equipamentos contribui para uma utilização mais responsável dos recursos e para a redução do desperdício tecnológico.»
            </p>
            <cite class="laudato-cite">— Proposta Oficial de Candidatura (Secção 10)</cite>
          </blockquote>
        </div>

        <!-- 3 Pilares Concretos de Implementação -->
        <div class="laudato-pillars-grid">
          <div
            v-for="(pillar, idx) in laudatoPillars"
            :key="idx"
            class="laudato-pillar-card"
          >
            <div class="laudato-pillar-icon-box" aria-hidden="true">
              <component :is="pillar.icon" :size="20" class="laudato-pillar-icon" />
            </div>
            <div class="laudato-pillar-content">
              <h4 class="laudato-pillar-title">{{ pillar.title }}</h4>
              <p class="laudato-pillar-desc">{{ pillar.desc }}</p>
            </div>
          </div>
        </div>
      </article>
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
}

.ods-logo-container {
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 1.5rem;
  height: 120px;
}

.ods-logo-img {
  max-width: 100%;
  max-height: 100%;
  object-fit: contain;
  border-radius: 4px;
}

.ods-content {
  display: flex;
  flex-direction: column;
  flex-grow: 1;
}

.ods-badge {
  display: inline-block;
  align-self: flex-start;
  font-family: var(--font-mono, monospace);
  font-size: 0.75rem;
  font-weight: 700;
  padding: 0.2rem 0.6rem;
  border-radius: 4px;
  margin-bottom: 0.85rem;
  letter-spacing: 0.02em;
}

.ods-title {
  font-size: 1.125rem;
  font-weight: 700;
  line-height: 1.35;
  color: var(--color-ink);
  margin-bottom: 0.75rem;
}

.ods-desc {
  font-size: 0.875rem;
  line-height: 1.55;
  color: var(--color-ink-light);
  margin: 0;
}

/* Feature Editorial Laudato Si' — Anti-Slop Craftsman Layout */
.laudato-feature {
  margin-top: 4rem;
  background: linear-gradient(145deg, #fbfdf9 0%, #f4f8f2 100%);
  border: 1px solid #d1fae5;
  border-radius: var(--radius-lg, 1.25rem);
  padding: 2.5rem;
  box-shadow: 0 10px 30px -8px rgba(6, 95, 70, 0.06);
  position: relative;
  overflow: hidden;
}

@media (max-width: 640px) {
  .laudato-feature {
    padding: 1.5rem;
  }
}

.laudato-header {
  margin-bottom: 2rem;
}

.laudato-badge-row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 0.75rem;
  margin-bottom: 1rem;
}

.laudato-kicker {
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  background: #ecfdf5;
  border: 1px solid #a7f3d0;
  color: #065f46;
  font-size: 0.75rem;
  font-weight: 700;
  padding: 0.25rem 0.65rem;
  border-radius: 9999px;
  letter-spacing: 0.02em;
}

.laudato-kicker-icon {
  color: #059669;
}

.laudato-origin {
  font-size: 0.75rem;
  color: #047857;
  font-weight: 600;
}

.laudato-headline {
  font-size: 1.5rem;
  font-weight: 800;
  color: #064e3b;
  letter-spacing: -0.02em;
  line-height: 1.25;
  margin-bottom: 1.25rem;
}

@media (min-width: 640px) {
  .laudato-headline {
    font-size: 1.75rem;
  }
}

.laudato-quote {
  position: relative;
  margin: 0;
  padding: 1.25rem 1.5rem 1.25rem 2.25rem;
  background: rgba(255, 255, 255, 0.75);
  border-left: 3px solid #059669;
  border-radius: 0 0.75rem 0.75rem 0;
}

.laudato-quote-mark {
  position: absolute;
  top: 1rem;
  left: 0.75rem;
  color: #10b981;
  opacity: 0.4;
}

.laudato-quote p {
  margin: 0 0 0.5rem 0;
  font-size: 0.95rem;
  line-height: 1.65;
  color: #1f2937;
  font-style: italic;
}

.laudato-cite {
  display: block;
  font-size: 0.75rem;
  font-weight: 700;
  color: #047857;
  font-style: normal;
  text-transform: uppercase;
  letter-spacing: 0.04em;
}

.laudato-pillars-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 1rem;
  padding-top: 1.5rem;
  border-top: 1px solid rgba(16, 185, 129, 0.2);
}

@media (min-width: 768px) {
  .laudato-pillars-grid {
    grid-template-columns: repeat(3, 1fr);
    gap: 1.25rem;
  }
}

.laudato-pillar-card {
  background: #ffffff;
  border: 1px solid #e2e8f0;
  border-radius: 0.75rem;
  padding: 1.25rem;
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
  transition: transform 0.2s ease, box-shadow 0.2s ease;
}

.laudato-pillar-card:hover {
  transform: translateY(-2px);
  box-shadow: 0 6px 16px -4px rgba(6, 95, 70, 0.08);
  border-color: #a7f3d0;
}

.laudato-pillar-icon-box {
  width: 2.5rem;
  height: 2.5rem;
  border-radius: 0.5rem;
  background: #ecfdf5;
  border: 1px solid #a7f3d0;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.laudato-pillar-icon {
  color: #059669;
}

.laudato-pillar-title {
  font-size: 0.95rem;
  font-weight: 700;
  color: #0f172a;
  line-height: 1.3;
  margin: 0 0 0.35rem 0;
}

.laudato-pillar-desc {
  font-size: 0.8125rem;
  color: #475569;
  line-height: 1.5;
  margin: 0;
}
</style>
