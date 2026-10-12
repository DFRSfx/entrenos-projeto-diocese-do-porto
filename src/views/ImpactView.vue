<script setup lang="ts">
import { RouterLink } from 'vue-router'
import SectionTitle from '@/components/SectionTitle.vue'
import OdsGrid from '@/components/OdsGrid.vue'
import { PILOT_METRICS } from '@/data/siteContent'
import {
  TrendingUp,
  Heart,
  BookMarked,
  Package,
  Layers,
  ArrowRight,
  CheckCircle2,
  FileSpreadsheet
} from '@lucide/vue'

const qualitativeIndicators = [
  {
    num: '01',
    title: 'Redução do Isolamento Subjetivo',
    desc: 'Medição da perceção de solidão e aumento do sentimento de pertença à comunidade paroquial e vicinal de Sermonde.'
  },
  {
    num: '02',
    title: 'Autonomia no Telemóvel e Digital',
    desc: 'Capacidade adquirida de realizar videochamadas com familiares distantes, ler mensagens ou aceder a serviços essenciais.'
  },
  {
    num: '03',
    title: 'Enriquecimento Intergeracional Mútuo',
    desc: 'Valorização da história de vida dos mais velhos e desenvolvimento da maturidade, empatia e cidadania ativa nos jovens.'
  },
  {
    num: '04',
    title: 'Fortalecimento da Rede Paroquial',
    desc: 'Cooperação institucional entre paróquia, grupo de jovens, conferências vicentinas e entidades de solidariedade social.'
  }
]

const kitElements = [
  'Guia prático de implementação e arranque para grupos de jovens paroquiais',
  'Manual de salvaguarda de menores e adultos em situação de vulnerabilidade',
  'Fichas pedagógicas ilustradas em letra ampliada para apoio no telemóvel',
  'Modelos de consentimento e código ético compatíveis com o RGPD',
  'Folhas de acompanhamento de atividades e avaliação qualitativa pastoral',
  'Metodologia para reuniões regulares de partilha e balanço comunitário'
]
</script>

<template>
  <div class="impact-page">
    <!-- Header Institucional -->
    <section class="page-hero">
      <div class="container">
        <div class="hero-kicker-row">
          <span class="badge-pill">Avaliação e Sustentabilidade</span>
          <span class="kicker-sep" aria-hidden="true">|</span>
          <span class="kicker-sub">Diocese do Porto · Concurso "Atreve-te a Sonhar!"</span>
        </div>
        <h1 class="page-title">Pequenos gestos, impacto real.</h1>
        <p class="page-intro">
          O projeto-piloto em Sermonde é monitorizado através de indicadores quantitativos e qualitativos rigorosos,
          orientados para assegurar profundidade relacional e gerar um modelo sólido passível de replicação futura.
        </p>
      </div>
    </section>

    <!-- Pilot Quantitative Goals -->
    <section class="pilot-goals-section">
      <div class="container">
        <SectionTitle
          kicker="Metas do Projeto-Piloto (3 Meses)"
          title="Objetivos concretos para Sermonde"
          subtitle="Uma resposta ponderada e realista, focada na profundidade da relação humana e não em números artificiais."
        />

        <div class="metrics-grid">
          <div
            v-for="metric in PILOT_METRICS"
            :key="metric.id"
            class="metric-card"
          >
            <div class="metric-top-bar">
              <span class="metric-badge">Meta 0{{ metric.id }}</span>
              <span v-if="metric.target" class="metric-target">{{ metric.target }}</span>
            </div>
            <div class="metric-value-line">{{ metric.value }}</div>
            <h3 class="metric-title">{{ metric.label }}</h3>
            <p class="metric-desc">{{ metric.description }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Qualitative Evaluation Pillars -->
    <section class="qualitative-section">
      <div class="container">
        <SectionTitle
          kicker="Avaliação Qualitativa"
          title="O que nos propomos transformar além dos números"
          subtitle="Medir o impacto social significa avaliar a dignidade restaurada, o sorriso reencontrado e os laços reconstruídos."
        />

        <div class="qualitative-grid">
          <div
            v-for="item in qualitativeIndicators"
            :key="item.title"
            class="qualitative-card"
          >
            <div class="qualitative-card-top">
              <span class="qual-index">{{ item.num }}</span>
            </div>
            <h3 class="qualitative-title">{{ item.title }}</h3>
            <p class="qualitative-desc">{{ item.desc }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Replication Kit Section -->
    <section class="kit-section">
      <div class="container">
        <div class="kit-card">
          <div class="kit-header">
            <Package :size="24" class="kit-icon" aria-hidden="true" />
            <div>
              <span class="badge-pill">Escalabilidade Pastoral</span>
              <h2 class="kit-title">O futuro "Kit EntreNós" para a Diocese do Porto</h2>
            </div>
          </div>

          <p class="kit-intro">
            A ambição do projeto ultrapassa as fronteiras da freguesia de Sermonde. No final do piloto,
            todos os instrumentos desenvolvidos serão consolidados num conjunto documental aberto para que
            outras paróquias e grupos de jovens da Diocese do Porto possam implementar a mesma resposta:
          </p>

          <div class="kit-items-grid">
            <div v-for="elem in kitElements" :key="elem" class="kit-item">
              <CheckCircle2 :size="16" class="check-icon" aria-hidden="true" />
              <span>{{ elem }}</span>
            </div>
          </div>

          <div class="kit-actions">
            <RouterLink to="/demo" class="btn btn-primary">
              Ver demonstração da grelha de atividades
              <ArrowRight :size="16" aria-hidden="true" />
            </RouterLink>
            <RouterLink to="/sobre" class="btn btn-secondary">
              Conhecer os promotores do projeto
            </RouterLink>
          </div>
        </div>
      </div>
    </section>

    <!-- ODS & Laudato Si' Inclusion -->
    <OdsGrid />
  </div>
</template>

<style scoped>
.impact-page {
  padding-bottom: 4rem;
}

.page-hero {
  background-color: #ffffff;
  padding: 3.5rem 0 3rem 0;
  border-bottom: 1px solid var(--color-border);
}

.hero-kicker-row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.65rem;
  margin-bottom: 1rem;
}

.kicker-sep {
  color: var(--color-border);
}

.kicker-sub {
  font-family: var(--font-sans);
  font-size: 0.8125rem;
  font-weight: 600;
  color: var(--color-text-light);
  text-transform: uppercase;
  letter-spacing: 0.04em;
}

.page-title {
  font-family: var(--font-serif);
  font-size: clamp(2rem, 3.8vw, 3rem);
  font-weight: 600;
  color: var(--color-primary-dark);
  margin-top: 0.5rem;
  margin-bottom: 1rem;
  line-height: 1.2;
}

.page-intro {
  font-size: clamp(1.05rem, 1.8vw, 1.2rem);
  color: var(--color-text-muted);
  max-width: 820px;
  margin-bottom: 0;
  line-height: 1.68;
}

.pilot-goals-section {
  padding: 4.5rem 0;
  background-color: var(--color-bg);
}

.metrics-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 1.25rem;
}

@media (min-width: 640px) {
  .metrics-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (min-width: 1024px) {
  .metrics-grid {
    grid-template-columns: repeat(3, 1fr);
  }
}

.metric-card {
  background-color: #ffffff;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-xs);
  padding: 1.5rem 1.4rem;
  display: flex;
  flex-direction: column;
}

.metric-top-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 0.75rem;
  padding-bottom: 0.5rem;
  border-bottom: 1px solid var(--color-border-subtle);
}

.metric-badge {
  font-family: var(--font-sans);
  font-size: 0.72rem;
  font-weight: 800;
  color: var(--color-accent);
  text-transform: uppercase;
  letter-spacing: 0.05em;
}

.metric-target {
  font-family: var(--font-sans);
  font-size: 0.72rem;
  font-weight: 700;
  color: var(--color-primary);
  background-color: var(--color-primary-subtle);
  padding: 0.15rem 0.5rem;
  border-radius: var(--radius-xs);
}

.metric-value-line {
  font-family: var(--font-serif);
  font-size: 2.2rem;
  font-weight: 700;
  color: var(--color-primary-dark);
  line-height: 1.1;
  margin-bottom: 0.35rem;
}

.metric-title {
  font-family: var(--font-sans);
  font-size: 0.95rem;
  font-weight: 700;
  color: var(--color-primary-dark);
  margin-bottom: 0.35rem;
}

.metric-desc {
  font-size: 0.85rem;
  color: var(--color-text-muted);
  line-height: 1.5;
  margin: 0;
}

/* Avaliação Qualitativa */
.qualitative-section {
  padding: 4.5rem 0;
  background-color: #ffffff;
  border-top: 1px solid var(--color-border);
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

@media (min-width: 1024px) {
  .qualitative-grid {
    grid-template-columns: repeat(4, 1fr);
  }
}

.qualitative-card {
  background-color: var(--color-bg);
  border: 1px solid var(--color-border);
  border-top: 3px solid var(--color-primary);
  border-radius: var(--radius-xs);
  padding: 1.5rem 1.35rem;
  display: flex;
  flex-direction: column;
}

.qualitative-card-top {
  margin-bottom: 0.75rem;
}

.qual-index {
  font-family: var(--font-sans);
  font-size: 0.75rem;
  font-weight: 800;
  color: var(--color-primary);
  letter-spacing: 0.05em;
}

.qualitative-title {
  font-family: var(--font-serif);
  font-size: 1.1rem;
  font-weight: 600;
  color: var(--color-primary-dark);
  margin-bottom: 0.5rem;
  line-height: 1.3;
}

.qualitative-desc {
  font-size: 0.885rem;
  color: var(--color-text-muted);
  line-height: 1.55;
  margin: 0;
}

/* Kit de Replicação */
.kit-section {
  padding: 4.5rem 0;
  background-color: var(--color-bg);
}

.kit-card {
  background-color: #ffffff;
  border: 1px solid var(--color-border);
  border-left: 4px solid var(--color-primary);
  border-radius: var(--radius-xs);
  padding: 2.5rem 2.25rem;
  max-width: 960px;
  margin: 0 auto;
  box-shadow: var(--shadow-sm);
}

.kit-header {
  display: flex;
  align-items: flex-start;
  gap: 1rem;
  margin-bottom: 1.25rem;
}

.kit-icon {
  color: var(--color-primary);
  flex-shrink: 0;
  margin-top: 0.2rem;
}

.kit-title {
  font-family: var(--font-serif);
  font-size: 1.45rem;
  font-weight: 600;
  color: var(--color-primary-dark);
  margin-top: 0.35rem;
  margin-bottom: 0;
}

.kit-intro {
  font-size: 0.95rem;
  color: var(--color-text-muted);
  line-height: 1.65;
  margin-bottom: 1.75rem;
}

.kit-items-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 0.85rem;
  margin-bottom: 2rem;
  padding: 1.25rem;
  background-color: var(--color-bg);
  border: 1px solid var(--color-border-subtle);
  border-radius: var(--radius-xs);
}

@media (min-width: 640px) {
  .kit-items-grid {
    grid-template-columns: 1fr 1fr;
  }
}

.kit-item {
  display: flex;
  align-items: baseline;
  gap: 0.65rem;
  font-size: 0.885rem;
  color: var(--color-text);
  line-height: 1.5;
}

.check-icon {
  color: var(--color-success);
  flex-shrink: 0;
  margin-top: 0.15rem;
}

.kit-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 1rem;
}
</style>
