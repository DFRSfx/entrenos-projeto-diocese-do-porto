<script setup lang="ts">
import { RouterLink } from 'vue-router'
import SectionTitle from '@/components/SectionTitle.vue'
import OdsGrid from '@/components/OdsGrid.vue'
import { PILOT_METRICS, KIT_ENTRENOS_ELEMENTS, PRIZE_BUDGET_ITEMS } from '@/data/siteContent'
import {
  TrendingUp,
  Heart,
  BookOpen,
  Package,
  CheckCircle2,
  ArrowRight,
  Euro,
  FileCheck,
  Users
} from 'lucide-vue-next'

// Indicadores de Avaliação Oficiais (Páginas 5 e 6, Secção 13 do PDF Oficial)
const evaluationIndicators = [
  {
    title: 'Voluntários Inscritos e Ativos',
    desc: 'Meta de 15 jovens participantes, preferencialmente entre os 13 e os 30 anos, com acompanhamento adequado.'
  },
  {
    title: 'Pessoas Idosas Acompanhadas',
    desc: 'Meta de 10 pessoas idosas em situação de solidão, isolamento ou infoexclusão na comunidade de Sermonde.'
  },
  {
    title: '100 a 120 Momentos de Contacto',
    desc: 'Registo rigoroso de visitas, chamadas telefónicas, caminhadas e encontros intergeracionais ao longo de 3 meses.'
  },
  {
    title: '4 Sessões de Inclusão Digital',
    desc: 'Oficinas práticas de ajuda com telemóveis, chamadas com familiares, serviços online e segurança digital.'
  },
  {
    title: 'Avaliação de Solidão e Autonomia',
    desc: 'Questionário breve de bem-estar e ligação à comunidade, adaptado à idade e condições dos participantes.'
  },
  {
    title: 'Parcerias e Potencial de Replicação',
    desc: 'Articulação com pelo menos uma entidade local parceira e preparação da replicação via Kit EntreNós.'
  }
]
</script>

<template>
  <div class="impact-page">
    <!-- Cabeçalho -->
    <section class="page-hero">
      <div class="container">
        <span class="badge-clean">Secções 8, 12 e 13 do PDF Oficial · Sermonde</span>
        <h1 class="page-title">Metas claras e avaliação do impacto social.</h1>
        <p class="page-intro">
          O EntreNós estabelece metas mensuráveis para o projeto-piloto de 3 meses em Sermonde, conjugando indicadores quantitativos, avaliação do bem-estar e prestação de contas.
        </p>
      </div>
    </section>

    <!-- Metas Quantitativas do Piloto (Secção 8 do PDF) -->
    <section class="goals-section">
      <div class="container">
        <SectionTitle
          kicker="Secção 8 do PDF"
          title="Metas Oficiais do Projeto-Piloto (3 Meses)"
          subtitle="Resultados esperados definidos na candidatura submetida ao Secretariado da Pastoral Social da Diocese do Porto."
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

    <!-- Indicadores Oficiais de Avaliação (Secção 13 do PDF) -->
    <section class="qualitative-section">
      <div class="container">
        <SectionTitle
          kicker="Secção 13 do PDF"
          title="Indicadores de Avaliação de Impacto"
          subtitle="Recolha antes, durante e depois do projeto-piloto através de medidas quantitativas e questionários de bem-estar."
        />

        <div class="qualitative-grid">
          <div
            v-for="item in evaluationIndicators"
            :key="item.title"
            class="card-clean qualitative-card"
          >
            <h3 class="qualitative-title">{{ item.title }}</h3>
            <p class="qualitative-desc">{{ item.desc }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Orçamento Oficial do Prémio (Secção 12 do PDF) -->
    <section class="budget-section">
      <div class="container">
        <SectionTitle
          kicker="Secção 12 do PDF"
          title="Utilização do Prémio de 1.500 €"
          subtitle="Aplicação detalhada das verbas na implementação do projeto-piloto articulada com o Secretariado da Pastoral Social."
        />

        <div class="budget-card card-clean">
          <div class="budget-header">
            <div class="budget-badge-wrap">
              <Euro :size="22" class="budget-icon" />
              <span class="budget-badge">Orçamento Previsto</span>
            </div>
            <span class="budget-total">Total: 1.500 €</span>
          </div>

          <div class="budget-table">
            <div
              v-for="b in PRIZE_BUDGET_ITEMS"
              :key="b.phase"
              class="budget-row"
            >
              <div class="budget-info">
                <span class="budget-phase">{{ b.phase }}</span>
                <span class="budget-desc">{{ b.description }}</span>
              </div>
              <span class="budget-amount">{{ b.amount }}</span>
            </div>
          </div>

          <p class="budget-note">
            Os 450 € de inclusão digital destinam-se à aquisição de aproximadamente 3 equipamentos recondicionados (portáteis ou tablets) segundo as necessidades da entidade parceira.
          </p>
        </div>
      </div>
    </section>

    <!-- Kit EntreNós Oficial (Secções 4 e 13 do PDF) -->
    <section class="kit-section">
      <div class="container">
        <div class="card-clean kit-box">
          <div class="kit-header">
            <Package :size="24" class="kit-icon" aria-hidden="true" />
            <div>
              <h2 class="kit-title">O «Kit EntreNós» para Replicação Comunitária</h2>
              <span class="kit-sub">Previsto na proposta oficial para partilha com outras paróquias e freguesias</span>
            </div>
          </div>
          <p class="kit-intro">
            No final do projeto-piloto será preparado o Kit EntreNós com os 5 componentes oficiais definidos no PDF, permitindo a adaptação por outras comunidades:
          </p>

          <div class="kit-elements-grid">
            <div v-for="element in KIT_ENTRENOS_ELEMENTS" :key="element" class="kit-item">
              <CheckCircle2 :size="18" class="kit-check" aria-hidden="true" />
              <span>{{ element }}</span>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Alinhamento ODS Oficial -->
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
  line-height: 1.6;
  color: var(--color-ink-light);
  max-width: 65ch;
  margin: 0;
}

.goals-section,
.qualitative-section,
.budget-section,
.kit-section {
  padding: 4.5rem 0;
  border-bottom: 1px solid var(--color-border);
}

.goals-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
  gap: 1.5rem;
  margin-top: 3rem;
}

.goal-card {
  padding: 2rem 1.5rem;
  display: flex;
  flex-direction: column;
}

.goal-number-line {
  display: flex;
  align-items: baseline;
  gap: 0.35rem;
  margin-bottom: 0.75rem;
}

.goal-number {
  font-family: var(--font-display);
  font-size: 2.75rem;
  font-weight: 800;
  line-height: 1;
  color: var(--color-primary);
}

.goal-unit {
  font-size: 0.95rem;
  font-weight: 600;
  color: var(--color-ink-muted);
}

.goal-label {
  font-size: 1.1rem;
  margin-bottom: 0.5rem;
}

.goal-desc {
  font-size: 0.9rem;
  line-height: 1.5;
  color: var(--color-ink-light);
  margin: 0;
}

.qualitative-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 1.5rem;
  margin-top: 3rem;
}

.qualitative-card {
  padding: 2rem;
}

.qualitative-title {
  font-size: 1.15rem;
  margin-bottom: 0.6rem;
  color: var(--color-ink);
}

.qualitative-desc {
  font-size: 0.925rem;
  line-height: 1.55;
  color: var(--color-ink-light);
  margin: 0;
}

/* Orçamento */
.budget-card {
  margin-top: 3rem;
  padding: 2.5rem;
  background-color: var(--color-surface);
}

.budget-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 1rem;
  padding-bottom: 1.5rem;
  border-bottom: 1px solid var(--color-border);
}

.budget-badge-wrap {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  color: var(--color-primary);
}

.budget-badge {
  font-weight: 700;
  font-size: 1rem;
  color: var(--color-ink);
}

.budget-total {
  font-family: monospace;
  font-weight: 800;
  font-size: 1.1rem;
  background-color: rgba(142, 60, 204, 0.1);
  color: var(--color-primary);
  padding: 0.35rem 0.75rem;
  border-radius: 6px;
}

.budget-table {
  display: flex;
  flex-direction: column;
  divide-y: 1px solid var(--color-border);
}

.budget-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  padding: 1.25rem 0;
}

.budget-info {
  display: flex;
  flex-direction: column;
  gap: 0.2rem;
}

.budget-phase {
  font-weight: 700;
  font-size: 0.95rem;
  color: var(--color-ink);
}

.budget-desc {
  font-size: 0.85rem;
  color: var(--color-ink-light);
}

.budget-amount {
  font-family: monospace;
  font-weight: 700;
  font-size: 1rem;
  color: var(--color-ink);
  white-space: nowrap;
}

.budget-note {
  font-size: 0.825rem;
  color: var(--color-ink-muted);
  margin-top: 1.5rem;
  padding-top: 1.5rem;
  border-top: 1px solid var(--color-border);
}

.kit-box {
  background-color: var(--color-surface);
  padding: 3rem;
}

.kit-header {
  display: flex;
  align-items: center;
  gap: 1rem;
  margin-bottom: 1rem;
}

.kit-icon {
  color: var(--color-primary);
  flex-shrink: 0;
}

.kit-title {
  margin: 0;
  font-size: 1.5rem;
}

.kit-sub {
  display: block;
  font-size: 0.875rem;
  color: var(--color-ink-muted);
  margin-top: 0.25rem;
}

.kit-intro {
  font-size: 1.05rem;
  line-height: 1.6;
  color: var(--color-ink-light);
  max-width: 65ch;
  margin-bottom: 2rem;
}

.kit-elements-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 1rem;
}

.kit-item {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  padding: 1rem 1.25rem;
  background-color: var(--color-bg);
  border: 1px solid var(--color-border);
  border-radius: 6px;
  font-size: 0.95rem;
  font-weight: 500;
  color: var(--color-ink);
}

.kit-check {
  color: var(--color-primary);
  flex-shrink: 0;
}
</style>
