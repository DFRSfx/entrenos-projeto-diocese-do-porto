<script setup lang="ts">
import { RouterLink } from 'vue-router'
import SectionTitle from '@/components/SectionTitle.vue'
import OdsGrid from '@/components/OdsGrid.vue'
import { Badge } from '@/components/ui/badge'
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
  Users,
  ShieldCheck,
  CalendarCheck
} from 'lucide-vue-next'

// Indicadores Oficiais de Avaliação (Secção 17 do PDF Oficial)
const evaluationIndicators = [
  {
    title: '12 Workshops Realizados no Total',
    desc: 'Registo do cumprimento do plano de 4 sessões mensais durante 3 meses no Centro Social de Sermonde.'
  },
  {
    title: 'Presenças Acumuladas (Meta: ≥ 120)',
    desc: 'Registo de assiduidade em folha de presenças em cada sessão (estimativa de 10 a 15 presenças por workshop).'
  },
  {
    title: 'Participantes Únicos (Meta: ≥ 20)',
    desc: 'Número de pessoas distintas envolvidas no ciclo, assegurando um mínimo de 10 pessoas idosas únicas.'
  },
  {
    title: 'Continuidade Relacional (Meta: ≥ 5 Idosos)',
    desc: 'Pessoas idosas que participam com continuidade em 3 ou mais workshops, consolidando laços de amizade.'
  },
  {
    title: '3 Oficinas Práticas de Telemóvel',
    desc: 'Oficinas mensais orientadas pelo Grupo de Jovens, focadas na autonomia com chamadas, mensagens e segurança.'
  },
  {
    title: 'Balanço Conjunto com os Parceiros',
    desc: 'Reunião de reflexão com as entidades dinamizadoras e a Junta de Freguesia para balanço e sustentabilidade.'
  }
]
</script>

<template>
  <div class="impact-page">
    <!-- Cabeçalho Institucional Padronizado -->
    <header class="bg-slate-50 border-b border-slate-200 py-12 md:py-16">
      <div class="content-wrap space-y-4">
        <div class="flex items-center gap-2 flex-wrap">
          <Badge variant="brand">Impacto & Metas</Badge>
          <Badge variant="outline">Secções 10, 11, 17 e 18 da Candidatura Oficial · Sermonde</Badge>
        </div>
        <h1 class="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight leading-tight">
          Metas propostas e avaliação do impacto comunitário.
        </h1>
        <p class="text-base sm:text-lg text-slate-600 max-w-3xl leading-relaxed">
          O EntreNós estabelece metas de planeamento transparentes para o piloto de 3 meses em Sermonde, conjugando indicadores de participação nos workshops, avaliação de satisfação e uso responsável de recursos.
        </p>
      </div>
    </header>

    <!-- Metas Quantitativas do Piloto (Secção 10 do PDF) -->
    <section class="goals-section">
      <div class="content-wrap">
        <SectionTitle
          kicker="Secção 10 do PDF"
          title="Metas Oficiais Propostas para Aprovação (3 Meses)"
          subtitle="Indicadores de referência submetidos ao concurso «Atreve-te a Sonhar!», articulados com as entidades locais."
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

    <!-- Indicadores Oficiais de Avaliação (Secção 17 do PDF) -->
    <section class="qualitative-section">
      <div class="content-wrap">
        <SectionTitle
          kicker="Secção 17 do PDF"
          title="Indicadores de Avaliação de Impacto"
          subtitle="Acompanhamento focado na assiduidade, na criação de relações de confiança e na autonomia no uso do telemóvel."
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

    <!-- Orçamento Oficial do Prémio (Secção 11 do PDF) -->
    <section class="budget-section">
      <div class="content-wrap">
        <SectionTitle
          kicker="Secção 11 do PDF"
          title="Orçamento Proposto para o Prémio (1.500 €)"
          subtitle="Proposta de aplicação do prémio do concurso «Atreve-te a Sonhar!», focada em materiais consumíveis e recursos reutilizáveis."
        />

        <div class="budget-card card-clean">
          <div class="budget-header">
            <div class="budget-badge-wrap">
              <Euro :size="22" class="budget-icon" />
              <span class="budget-badge">Planeamento Orçamental</span>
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
            <strong>Nota de Rigor Financeiro:</strong> A atribuição do prémio não está garantida nesta fase de candidatura. O orçamento não contempla aquisição supérflua de computadores ou tablets (os participantes usam os seus próprios telemóveis), nem despesas com rendas de espaço ou salários, garantindo um investimento comunitário direto e sustentável.
          </p>
        </div>
      </div>
    </section>

    <!-- Kit EntreNós Oficial (Secções 4, 18 e 19 do PDF) -->
    <section class="kit-section">
      <div class="content-wrap">
        <div class="card-clean kit-box">
          <div class="kit-header">
            <Package :size="24" class="kit-icon" aria-hidden="true" />
            <div>
              <h2 class="kit-title">A Pasta «Kit EntreNós» para Sustentabilidade</h2>
              <span class="kit-sub">Documentação interna do grupo concebida para replicação e partilha diocesana</span>
            </div>
          </div>
          <p class="kit-intro">
            O Kit EntreNós é uma pasta documental estruturada pelo Grupo de Jovens (sem custos comerciais associados) que reúne os modelos e métodos testados ao longo do piloto:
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
  gap: 0.5rem;
  margin-bottom: 0.75rem;
}

.goal-number {
  font-size: 2.75rem;
  font-weight: 800;
  line-height: 1;
  color: var(--color-brand);
}

.goal-unit {
  font-size: 0.85rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  color: var(--color-ink-light);
}

.goal-label {
  font-size: 1.15rem;
  font-weight: 700;
  margin-bottom: 0.5rem;
}

.goal-desc {
  font-size: 0.875rem;
  line-height: 1.5;
  color: var(--color-ink-light);
  margin: 0;
}

.qualitative-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 1.5rem;
  margin-top: 3rem;
}

.qualitative-card {
  padding: 1.75rem;
}

.qualitative-title {
  font-size: 1.05rem;
  font-weight: 700;
  margin-bottom: 0.5rem;
  color: var(--color-brand-dark);
}

.qualitative-desc {
  font-size: 0.875rem;
  line-height: 1.55;
  color: var(--color-ink-light);
  margin: 0;
}

.budget-card {
  max-width: 48rem;
  margin: 3rem auto 0 auto;
  padding: 2rem;
}

.budget-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 1.5rem;
  padding-bottom: 1rem;
  border-bottom: 2px solid var(--color-border);
}

.budget-badge-wrap {
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.budget-icon {
  color: var(--color-brand);
}

.budget-badge {
  font-size: 0.85rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  color: var(--color-brand-dark);
}

.budget-total {
  font-size: 1.25rem;
  font-weight: 800;
  color: var(--color-ink);
}

.budget-table {
  display: flex;
  flex-direction: column;
  gap: 1rem;
  margin-bottom: 1.5rem;
}

.budget-row {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 1rem;
  padding-bottom: 1rem;
  border-bottom: 1px dashed var(--color-border);
}

.budget-row:last-child {
  border-bottom: none;
  padding-bottom: 0;
}

.budget-info {
  display: flex;
  flex-direction: column;
}

.budget-phase {
  font-weight: 700;
  font-size: 0.95rem;
  color: var(--color-ink);
}

.budget-desc {
  font-size: 0.85rem;
  color: var(--color-ink-light);
  line-height: 1.4;
}

.budget-amount {
  font-weight: 800;
  font-size: 1.05rem;
  color: var(--color-brand);
  white-space: nowrap;
}

.budget-note {
  font-size: 0.8rem;
  line-height: 1.5;
  color: var(--color-ink-light);
  margin: 1.5rem 0 0 0;
  padding-top: 1rem;
  border-top: 1px solid var(--color-border);
}

.kit-box {
  padding: 2.5rem;
  background-color: var(--color-bg-subtle);
  border-left: 4px solid var(--color-brand);
}

.kit-header {
  display: flex;
  align-items: center;
  gap: 1rem;
  margin-bottom: 1rem;
}

.kit-icon {
  color: var(--color-brand);
}

.kit-title {
  margin: 0;
  font-size: 1.35rem;
}

.kit-sub {
  font-size: 0.85rem;
  color: var(--color-ink-light);
}

.kit-intro {
  font-size: 0.95rem;
  line-height: 1.6;
  color: var(--color-ink);
  margin-bottom: 1.5rem;
}

.kit-elements-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
  gap: 1rem;
}

.kit-item {
  display: flex;
  align-items: flex-start;
  gap: 0.75rem;
  font-size: 0.875rem;
  line-height: 1.4;
  color: var(--color-ink);
}

.kit-check {
  color: var(--color-brand);
  flex-shrink: 0;
  margin-top: 0.15rem;
}
</style>
