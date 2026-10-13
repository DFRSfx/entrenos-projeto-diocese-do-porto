<script setup lang="ts">
import { RouterLink } from 'vue-router'
import SectionTitle from '@/components/SectionTitle.vue'
import OdsGrid from '@/components/OdsGrid.vue'
import { PILOT_METRICS } from '@/data/siteContent'
import {
  TrendingUp,
  Heart,
  BookOpen,
  Package,
  CheckCircle2,
  ArrowRight
} from '@lucide/vue'

const qualitativeIndicators = [
  {
    title: 'Menos Solidão, Mais Pertença',
    desc: 'Os mais velhos sentem-se escutados, recordados e acolhidos com carinho pela comunidade onde vivem.'
  },
  {
    title: 'Autonomia no Telemóvel',
    desc: 'Capacidade de falar com familiares distantes por videochamada e ver fotos dos netos com facilidade.'
  },
  {
    title: 'Crescimento Pessoal dos Jovens',
    desc: 'Os voluntários desenvolvem paciência, empatia, escuta ativa e responsabilidade social.'
  },
  {
    title: 'Comunidade Mais Unida',
    desc: 'Aproximação entre gerações, fortalecendo a vida da paróquia e a cooperação vicinal em Sermonde.'
  }
]

const kitElements = [
  'Guia prático para grupos de jovens paroquiais darem início ao projeto',
  'Manual de segurança e regras de salvaguarda de voluntários e idosos',
  'Fichas simples em letra grande para ensinar a usar o telemóvel',
  'Modelos de consentimento e proteção de dados pessoais',
  'Folhas de registo e acompanhamento amigável das visitas',
  'Guião para reuniões mensais de partilha entre os voluntários'
]
</script>

<template>
  <div class="impact-page">
    <!-- Cabeçalho -->
    <section class="page-hero">
      <div class="container">
        <span class="badge-clean">Metas e Sustentabilidade · Sermonde</span>
        <h1 class="page-title">Pequenos gestos com impacto verdadeiro.</h1>
        <p class="page-intro">
          O piloto de 3 meses em Sermonde foi desenhado para criar laços duradouros e demonstrar
          como uma paróquia pode mobilizar os seus jovens para cuidar de quem vive sozinho.
        </p>
      </div>
    </section>

    <!-- Metas Quantitativas -->
    <section class="goals-section">
      <div class="container">
        <SectionTitle
          kicker="Metas do Piloto"
          title="Resultados esperados nos primeiros 3 meses"
          subtitle="Números realistas e focados na qualidade da relação humana, sem pressas nem estatísticas vazias."
        />

        <div class="goals-grid">
          <div
            v-for="metric in PILOT_METRICS"
            :key="metric.id"
            class="card-clean goal-card"
          >
            <div class="goal-number-line">
              <span class="goal-number">{{ metric.value }}</span>
              <span v-if="metric.target" class="goal-unit">{{ metric.target }}</span>
            </div>
            <h3 class="goal-label">{{ metric.label }}</h3>
            <p class="goal-desc">{{ metric.description }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Indicadores Qualitativos -->
    <section class="qualitative-section">
      <div class="container">
        <SectionTitle
          kicker="Impacto Humano"
          title="O que muda na vida das pessoas?"
          subtitle="O verdadeiro sucesso mede-se na alegria partilhada e na tranquilidade de saber que alguém está presente."
        />

        <div class="qualitative-grid">
          <div
            v-for="item in qualitativeIndicators"
            :key="item.title"
            class="card-clean qualitative-card"
          >
            <h3 class="qualitative-title">{{ item.title }}</h3>
            <p class="qualitative-desc">{{ item.desc }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Kit de Replicação -->
    <section class="kit-section">
      <div class="container">
        <div class="card-clean kit-box">
          <div class="kit-header">
            <Package :size="24" class="kit-icon" aria-hidden="true" />
            <h2 class="kit-title">O "Kit EntreNós" para Outras Paróquias</h2>
          </div>
          <p class="kit-intro">
            No final do projeto-piloto em Sermonde, todos os materiais e metodologias serão compilados num guia aberto para que qualquer paróquia da Diocese do Porto possa replicar a iniciativa:
          </p>

          <div class="kit-elements-grid">
            <div v-for="element in kitElements" :key="element" class="kit-item">
              <CheckCircle2 :size="18" class="kit-check" aria-hidden="true" />
              <span>{{ element }}</span>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Alinhamento ODS -->
    <OdsGrid />
  </div>
</template>

<style scoped>
.impact-page {
  padding-bottom: 4rem;
}

.page-hero {
  background-color: var(--color-bg);
  padding: 3.5rem 0 3rem 0;
  border-bottom: 1px solid var(--color-border);
}

.page-title {
  margin-top: 0.75rem;
  margin-bottom: 1rem;
}

.page-intro {
  font-size: 1.15rem;
  color: var(--color-text-muted);
  max-width: 760px;
  margin: 0;
  line-height: 1.6;
}

/* Metas */
.goals-section {
  padding: 4rem 0;
  background-color: var(--color-bg-alt);
  border-bottom: 1px solid var(--color-border);
}

.goals-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 1.25rem;
}

@media (min-width: 640px) {
  .goals-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (min-width: 1024px) {
  .goals-grid {
    grid-template-columns: repeat(3, 1fr);
  }
}

.goal-card {
  display: flex;
  flex-direction: column;
}

.goal-number-line {
  display: flex;
  align-items: baseline;
  gap: 0.35rem;
  margin-bottom: 0.5rem;
}

.goal-number {
  font-size: 2.25rem;
  font-weight: 800;
  color: var(--color-brand);
  line-height: 1;
}

.goal-unit {
  font-size: 1rem;
  color: var(--color-text-muted);
  font-weight: 600;
}

.goal-label {
  font-size: 1.05rem;
  color: var(--color-text);
  margin-bottom: 0.35rem;
}

.goal-desc {
  font-size: 0.875rem;
  color: var(--color-text-muted);
  line-height: 1.5;
  margin: 0;
}

/* Qualitativo */
.qualitative-section {
  padding: 4rem 0;
  background-color: var(--color-bg);
  border-bottom: 1px solid var(--color-border);
}

.qualitative-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 1.5rem;
}

@media (min-width: 640px) {
  .qualitative-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

.qualitative-card {
  display: flex;
  flex-direction: column;
}

.qualitative-title {
  font-size: 1.15rem;
  color: var(--color-text);
  margin-bottom: 0.5rem;
}

.qualitative-desc {
  font-size: 0.95rem;
  color: var(--color-text-muted);
  line-height: 1.55;
  margin: 0;
}

/* Kit */
.kit-section {
  padding: 4rem 0;
  background-color: var(--color-bg-alt);
  border-bottom: 1px solid var(--color-border);
}

.kit-box {
  padding: 2.5rem 2rem;
}

.kit-header {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  margin-bottom: 0.75rem;
}

.kit-icon {
  color: var(--color-brand);
}

.kit-title {
  font-size: 1.35rem;
  color: var(--color-text);
  margin: 0;
}

.kit-intro {
  font-size: 1rem;
  color: var(--color-text-muted);
  line-height: 1.6;
  margin-bottom: 1.5rem;
}

.kit-elements-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 1rem;
}

@media (min-width: 768px) {
  .kit-elements-grid {
    grid-template-columns: 1fr 1fr;
  }
}

.kit-item {
  display: flex;
  align-items: flex-start;
  gap: 0.65rem;
  font-size: 0.95rem;
  color: var(--color-text);
  line-height: 1.5;
}

.kit-check {
  color: var(--color-success);
  flex-shrink: 0;
  margin-top: 0.2rem;
}
</style>
