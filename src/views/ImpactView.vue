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
  CheckCircle2
} from '@lucide/vue'

const qualitativeIndicators = [
  {
    title: 'Redução do Isolamento Subjetivo',
    desc: 'Medição da perceção de solidão e aumento do sentimento de pertença à comunidade paroquial e vicinal.'
  },
  {
    title: 'Autonomia no Telemóvel e Digital',
    desc: 'Capacidade adquirida de fazer chamadas de vídeo com netos, ler mensagens ou aceder a serviços essenciais.'
  },
  {
    title: 'Enriquecimento Intergeracional Mútuo',
    desc: 'Valorização da história de vida dos mais velhos e desenvolvimento da empatia e cidadania ativa nos jovens.'
  },
  {
    title: 'Fortalecimento da Rede Local',
    desc: 'Cooperação institucional entre paróquia, grupo de jovens, conferências vicentinas e junta de freguesia.'
  }
]

const kitElements = [
  'Guia prático de implementação e arranque para grupos de jovens',
  'Manual de salvaguarda de menores e adultos vulneráveis',
  'Fichas ilustradas em letra grande para apoio no telemóvel',
  'Modelos de consentimento e código de conduta compatíveis com RGPD',
  'Folhas de acompanhamento de atividades e avaliação qualitativa',
  'Metodologia para reuniões de partilha e balanço da equipa'
]
</script>

<template>
  <div class="impact-page">
    <!-- Header Banner -->
    <section class="page-hero">
      <div class="container">
        <span class="badge-pill">Métricas & Transformação Social</span>
        <h1 class="page-title">Pequenos gestos, impacto real.</h1>
        <p class="page-intro">
          O projeto-piloto em Sermonde será acompanhado através de indicadores simples, rigorosos e humanos,
          para perceber o que funciona no terreno, o que pode melhorar e como este modelo poderá ser partilhado com outras comunidades.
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
            class="card-base metric-card"
          >
            <div class="metric-top">
              <span class="metric-num">{{ metric.value }}</span>
              <span v-if="metric.target" class="metric-unit">{{ metric.target }}</span>
            </div>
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
            class="card-base qualitative-card"
          >
            <div class="qualitative-icon-box" aria-hidden="true">
              <Heart :size="24" />
            </div>
            <h3 class="qualitative-title">{{ item.title }}</h3>
            <p class="qualitative-desc">{{ item.desc }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- ODS & Laudato Si -->
    <OdsGrid />

    <!-- Kit EntreNós Replication Section -->
    <section class="kit-section">
      <div class="container">
        <div class="kit-card">
          <div class="kit-visual" aria-hidden="true">
            <div class="kit-icon-badge">
              <Package :size="48" />
            </div>
          </div>

          <div class="kit-content">
            <span class="badge-pill">Replicação e Escalabilidade</span>
            <h2 class="kit-title">O futuro: "Kit EntreNós"</h2>
            <p class="kit-lead">
              A ambição do EntreNós não se esgota em Sermonde. No final do piloto, todas as metodologias,
              materiais e aprendizagens serão condensados num kit aberto e gratuito para qualquer grupo de jovens ou paróquia da Diocese do Porto.
            </p>

            <div class="kit-items-list">
              <div v-for="elem in kitElements" :key="elem" class="kit-item">
                <CheckCircle2 :size="18" class="check-icon" aria-hidden="true" />
                <span>{{ elem }}</span>
              </div>
            </div>

            <div class="kit-actions">
              <RouterLink to="/demo" class="btn btn-primary">
                <span>Ver demonstração de funcionamento</span>
                <ArrowRight :size="18" aria-hidden="true" />
              </RouterLink>
            </div>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped>
.impact-page {
  padding-bottom: 3.5rem;
}

.page-hero {
  background: radial-gradient(circle at 10% 20%, rgba(248, 231, 240, 0.6) 0%, transparent 60%),
              radial-gradient(circle at 90% 80%, rgba(243, 235, 248, 0.7) 0%, transparent 60%);
  padding: 4rem 0 3.5rem 0;
  border-bottom: 1px solid var(--color-border);
}

.page-title {
  font-size: clamp(2.2rem, 4vw, 3.2rem);
  font-weight: 800;
  color: var(--color-primary-dark);
  margin-top: 1rem;
  margin-bottom: 1.25rem;
  line-height: 1.15;
}

.page-intro {
  font-size: clamp(1.05rem, 1.8vw, 1.25rem);
  color: var(--color-text);
  max-width: 800px;
  margin-bottom: 0;
  line-height: 1.6;
}

.pilot-goals-section {
  padding: 5rem 0;
  background-color: var(--color-bg);
}

.metrics-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 1.5rem;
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
  display: flex;
  flex-direction: column;
}

.metric-top {
  display: flex;
  align-items: baseline;
  gap: 0.5rem;
  margin-bottom: 0.5rem;
}

.metric-num {
  font-family: var(--font-display);
  font-size: clamp(2.2rem, 3.5vw, 2.75rem);
  font-weight: 800;
  color: var(--color-accent);
  line-height: 1;
}

.metric-unit {
  font-family: var(--font-display);
  font-size: 1.25rem;
  font-weight: 700;
  color: var(--color-primary);
}

.metric-title {
  font-size: 1.15rem;
  font-weight: 700;
  color: var(--color-primary-dark);
  margin-bottom: 0.5rem;
}

.metric-desc {
  font-size: 0.95rem;
  color: var(--color-text-muted);
  line-height: 1.5;
  margin: 0;
}

.qualitative-section {
  padding: 5rem 0;
  background-color: var(--color-surface);
  border-top: 1px solid var(--color-border);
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

.qualitative-icon-box {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 48px;
  height: 48px;
  border-radius: 12px;
  background-color: var(--color-accent-subtle);
  color: var(--color-accent-dark);
  margin-bottom: 1.25rem;
}

.qualitative-title {
  font-size: 1.2rem;
  font-weight: 700;
  color: var(--color-primary-dark);
  margin-bottom: 0.65rem;
}

.qualitative-desc {
  font-size: 0.95rem;
  color: var(--color-text-muted);
  line-height: 1.55;
  margin: 0;
}

.kit-section {
  padding: 5rem 0 2rem 0;
  background-color: var(--color-bg);
}

.kit-card {
  display: flex;
  flex-direction: column;
  gap: 2.5rem;
  background: linear-gradient(135deg, var(--color-surface) 0%, var(--color-primary-subtle) 100%);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-lg);
  padding: 2.5rem 2rem;
  box-shadow: var(--shadow-md);
}

@media (min-width: 900px) {
  .kit-card {
    flex-direction: row;
    align-items: center;
    padding: 3.5rem 3rem;
  }
}

.kit-visual {
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.kit-icon-badge {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100px;
  height: 100px;
  border-radius: 28px;
  background: linear-gradient(135deg, var(--color-primary), var(--color-accent));
  color: #ffffff;
  box-shadow: 0 12px 28px rgba(91, 42, 134, 0.25);
}

.kit-content {
  flex: 1;
}

.kit-title {
  font-size: clamp(1.6rem, 3vw, 2.2rem);
  font-weight: 800;
  color: var(--color-primary-dark);
  margin-top: 0.75rem;
  margin-bottom: 1rem;
}

.kit-lead {
  font-size: 1.05rem;
  color: var(--color-text);
  line-height: 1.6;
  margin-bottom: 1.75rem;
}

.kit-items-list {
  display: grid;
  grid-template-columns: 1fr;
  gap: 0.85rem;
  margin-bottom: 2rem;
}

@media (min-width: 768px) {
  .kit-items-list {
    grid-template-columns: 1fr 1fr;
  }
}

.kit-item {
  display: flex;
  align-items: center;
  gap: 0.65rem;
  font-size: 0.95rem;
  color: var(--color-text);
  font-weight: 600;
}

.check-icon {
  color: var(--color-success);
  flex-shrink: 0;
}

.kit-actions {
  display: flex;
}
</style>
