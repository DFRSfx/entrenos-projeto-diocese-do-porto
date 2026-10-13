<script setup lang="ts">
import { type Component } from 'vue'
import { RouterLink } from 'vue-router'
import SectionTitle from '@/components/SectionTitle.vue'
import { SUPPORT_TYPES } from '@/data/siteContent'
import {
  MessageCircle,
  Users,
  Smartphone,
  PhoneCall,
  BookOpen,
  Sparkles,
  ArrowRight,
  CheckCircle2,
  AlertTriangle,
  XCircle,
  Heart
} from 'lucide-vue-next'

const iconMap: Record<string, Component> = {
  MessageCircle,
  Users,
  Smartphone,
  PhoneCall,
  BookOpen,
  Sparkles
}

const detailedSteps = [
  {
    step: '01',
    title: 'Identificar a necessidade com respeito e dignidade',
    description:
      'A sinalização de uma necessidade de apoio de proximidade é feita de modo discreto: pelo próprio idoso, por um familiar, vizinho ou pela comunidade paroquial.',
    points: [
      'Acolhimento empático sem qualquer julgamento ou burocracia excessiva',
      'Compreensão do que a pessoa realmente deseja (conversar, passear ou aprender no telemóvel)',
      'Garantia total de confidencialidade e privacidade'
    ]
  },
  {
    step: '02',
    title: 'Avaliação pela equipa responsável',
    description:
      'Antes de qualquer interação, o pedido é analisado pela equipa da paróquia e pelos adultos de referência para assegurar que a resposta é segura e oportuna.',
    points: [
      'Confirmação de que a situação se enquadra no âmbito de voluntariado e companhia',
      'Definição do formato ideal (visita em dupla, conversa ou chamada telefónica)',
      'Casos de saúde ou emergência são prontamente reencaminhados para os serviços competentes'
    ]
  },
  {
    step: '03',
    title: 'Encontro entre jovens e seniores',
    description:
      'Voluntários com formação prévia iniciam os momentos de proximidade. O foco está na partilha mútua: a juventude traz energia e literacia digital; os mais velhos partilham histórias e sabedoria.',
    points: [
      'Menores de idade participam sempre em duplas ou acompanhados por adultos',
      'Atividades simples, sem pressas, adaptadas ao ritmo natural de cada pessoa',
      'Respeito absoluto pelos limites e regras do lar'
    ]
  },
  {
    step: '04',
    title: 'Acompanhamento e avaliação contínua',
    description:
      'O percurso não termina no primeiro contacto. Mantemos reuniões regulares de equipa para avaliar a evolução, apoiar os jovens voluntários e garantir o bem-estar de todos.',
    points: [
      'Reuniões periódicas de reflexão entre os jovens e os animadores da paróquia',
      'Espaço de partilha e entreajuda entre os voluntários',
      'Avaliação contínua do impacto positivo no combate ao isolamento'
    ]
  }
]
</script>

<template>
  <div class="how-it-works-page">
    <!-- Cabeçalho Hero Minimalista (2026) -->
    <section class="page-hero">
      <div class="container hero-container">
        <div class="hero-badge">
          <span class="badge-dot"></span>
          <span>Metodologia e Percurso · Sermonde</span>
        </div>

        <h1 class="page-title">Proximidade organizada e acompanhada.</h1>
        <p class="page-intro">
          O projeto <strong>EntreNós</strong> segue um método simples e transparente. Garantimos a segurança dos voluntários e a tranquilidade das famílias em cada etapa do processo.
        </p>
      </div>
    </section>

    <!-- 4 Passos Detalhados (Percurso Operacional) -->
    <section class="steps-detail-section">
      <div class="container">
        <SectionTitle
          kicker="Percurso Operacional"
          title="O processo passo a passo"
          subtitle="Conheça as quatro fases essenciais que asseguram a confiança e o sucesso das nossas atividades de voluntariado."
        />

        <div class="steps-flow">
          <article
            v-for="st in detailedSteps"
            :key="st.step"
            class="step-flow-card"
          >
            <div class="step-card-body">
              <div class="step-card-header">
                <span class="step-number-pill">Fase {{ st.step }}</span>
                <h2 class="step-flow-title">{{ st.title }}</h2>
              </div>

              <p class="step-flow-desc">{{ st.description }}</p>

              <!-- Caixa de Garantias da Fase -->
              <div class="step-points-box">
                <h3 class="points-heading">Garantias deste passo:</h3>
                <ul class="points-list">
                  <li v-for="pt in st.points" :key="pt" class="point-item">
                    <CheckCircle2 :size="16" class="point-check" aria-hidden="true" />
                    <span>{{ pt }}</span>
                  </li>
                </ul>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>

    <!-- Tipologias de Apoio Prestado (Cards Minimalistas 21st.dev) -->
    <section class="support-types-section">
      <div class="container">
        <SectionTitle
          kicker="Atividades Concretas"
          title="Que tipo de apoio prestamos?"
          subtitle="Ações simples e calorosas focadas no diálogo, na companhia humana e na inclusão digital."
        />

        <div class="support-grid">
          <article
            v-for="st in SUPPORT_TYPES"
            :key="st.title"
            class="support-item-card"
          >
            <div class="support-icon-box">
              <component
                :is="iconMap[st.icon] || Heart"
                :size="20"
                class="support-icon"
                aria-hidden="true"
              />
            </div>
            <h3 class="support-item-title">{{ st.title }}</h3>
            <p class="support-item-desc">{{ st.description }}</p>
          </article>
        </div>
      </div>
    </section>

    <!-- Limites do Projeto (Guardrails / Card shadcn/ui) -->
    <section class="boundaries-section">
      <div class="container">
        <div class="boundaries-box">
          <div class="boundary-header">
            <div class="boundary-icon-box" aria-hidden="true">
              <AlertTriangle :size="22" />
            </div>
            <div>
              <h2 class="boundary-title">O que o projeto EntreNós NÃO faz</h2>
              <span class="boundary-sub">Limites claros de atuação para total segurança</span>
            </div>
          </div>

          <p class="boundary-intro">
            Para total proteção dos idosos, das famílias e dos voluntários jovens, definimos regras de atuação estritas:
          </p>

          <div class="boundary-cards-grid">
            <div class="boundary-card">
              <div class="boundary-card-head">
                <XCircle :size="17" class="x-icon" />
                <strong>Cuidados Médicos ou Enfermagem</strong>
              </div>
              <p>Os voluntários não administram medicamentos, tratamentos clínicos ou procedimentos de saúde.</p>
            </div>

            <div class="boundary-card">
              <div class="boundary-card-head">
                <XCircle :size="17" class="x-icon" />
                <strong>Gestão de Dinheiro ou Bens</strong>
              </div>
              <p>Não lidamos com dinheiro líquido, compras de valor, cartões bancários nem documentos financeiros.</p>
            </div>

            <div class="boundary-card">
              <div class="boundary-card-head">
                <XCircle :size="17" class="x-icon" />
                <strong>Apoio Domiciliário Profissional</strong>
              </div>
              <p>Não substituímos serviços formais de higiene pessoal, alimentação ou cuidados continuados.</p>
            </div>
          </div>

          <div class="boundary-cta">
            <RouterLink to="/seguranca" class="action-pill-secondary">
              <span>Consultar regulamento e normas de segurança completas</span>
              <ArrowRight :size="15" aria-hidden="true" />
            </RouterLink>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped>
/* ==========================================================================
   Base e Layout da Página (Design 2026 Minimalista & Editorial)
   ========================================================================== */
.how-it-works-page {
  background-color: transparent;
  color: var(--color-text);
}

.container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 1.25rem;
}

/* ==========================================================================
   Page Hero
   ========================================================================== */
.page-hero {
  padding: 4.5rem 0 3.5rem 0;
  border-bottom: 1px solid var(--color-border);
}

.hero-container {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
}

.hero-badge {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  background-color: var(--color-brand-subtle);
  color: var(--color-brand);
  font-size: 0.8125rem;
  font-weight: 700;
  padding: 0.35rem 0.85rem;
  border-radius: 9999px;
  border: 1px solid var(--color-brand-border);
  margin-bottom: 1.25rem;
}

.badge-dot {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background-color: var(--color-brand);
}

.page-title {
  font-family: var(--font-sans);
  font-size: clamp(2rem, 3.8vw, 3.25rem);
  font-weight: 800;
  color: var(--color-text);
  line-height: 1.15;
  letter-spacing: -0.03em;
  margin: 0 0 1rem 0;
}

.page-intro {
  font-size: 1.125rem;
  color: var(--color-text-muted);
  max-width: 740px;
  margin: 0;
  line-height: 1.65;
}

.page-intro strong {
  color: var(--color-brand);
  font-weight: 700;
}

/* ==========================================================================
   4 Passos Detalhados (Percurso Operacional)
   ========================================================================== */
.steps-detail-section {
  padding: 5rem 0;
  border-bottom: 1px solid var(--color-border);
}

.steps-flow {
  display: flex;
  flex-direction: column;
  gap: 1.75rem;
  margin-top: 3rem;
}

.step-flow-card {
  background-color: rgba(255, 255, 255, 0.95);
  backdrop-filter: blur(16px);
  -webkit-backdrop-filter: blur(16px);
  border: 1px solid var(--color-border);
  border-radius: 1.5rem;
  overflow: hidden;
  box-shadow: 0 4px 20px rgba(15, 23, 42, 0.03);
  transition: transform 0.25s cubic-bezier(0.16, 1, 0.3, 1),
              box-shadow 0.25s cubic-bezier(0.16, 1, 0.3, 1),
              border-color 0.2s ease;
}

.step-flow-card:hover {
  transform: translateY(-2px);
  border-color: var(--color-brand-border);
  box-shadow: 0 16px 32px -8px rgba(76, 29, 149, 0.08);
}

.step-card-body {
  padding: 2.25rem 2rem;
  display: flex;
  flex-direction: column;
  gap: 1.25rem;
}

@media (min-width: 768px) {
  .step-card-body {
    padding: 2.5rem 2.5rem;
  }
}

.step-card-header {
  display: flex;
  flex-direction: column;
  gap: 0.65rem;
  align-items: flex-start;
}

@media (min-width: 640px) {
  .step-card-header {
    flex-direction: row;
    align-items: center;
    gap: 1rem;
  }
}

.step-number-pill {
  font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
  font-size: 0.8125rem;
  font-weight: 800;
  color: var(--color-brand);
  background-color: var(--color-brand-subtle);
  border: 1px solid var(--color-brand-border);
  padding: 0.3rem 0.85rem;
  border-radius: 9999px;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  flex-shrink: 0;
}

.step-flow-title {
  font-size: 1.35rem;
  font-weight: 800;
  color: var(--color-text);
  margin: 0;
  line-height: 1.25;
}

.step-flow-desc {
  font-size: 1rem;
  color: #475569;
  line-height: 1.65;
  margin: 0;
}

.step-points-box {
  background-color: var(--color-bg);
  border: 1px solid var(--color-border);
  border-radius: 1rem;
  padding: 1.25rem 1.35rem;
}

.points-heading {
  font-size: 0.8125rem;
  font-weight: 700;
  color: var(--color-brand);
  text-transform: uppercase;
  letter-spacing: 0.05em;
  margin: 0 0 0.75rem 0;
}

.points-list {
  list-style: none;
  padding: 0;
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: 0.65rem;
}

.point-item {
  display: flex;
  align-items: flex-start;
  gap: 0.65rem;
  font-size: 0.875rem;
  color: #334155;
  line-height: 1.5;
}

.point-check {
  color: #10b981;
  flex-shrink: 0;
  margin-top: 0.2rem;
}

/* ==========================================================================
   Tipologias de Apoio (Cards Minimalistas 21st.dev)
   ========================================================================== */
.support-types-section {
  padding: 5rem 0;
  border-bottom: 1px solid var(--color-border);
}

.support-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 1.25rem;
  margin-top: 2.75rem;
}

@media (min-width: 640px) {
  .support-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (min-width: 1024px) {
  .support-grid {
    grid-template-columns: repeat(3, 1fr);
  }
}

.support-item-card {
  background-color: rgba(255, 255, 255, 0.94);
  backdrop-filter: blur(14px);
  -webkit-backdrop-filter: blur(14px);
  border: 1px solid var(--color-border);
  border-radius: 1.5rem;
  padding: 2rem 1.75rem;
  display: flex;
  flex-direction: column;
  box-shadow: 0 4px 16px rgba(15, 23, 42, 0.03);
  transition: transform 0.25s cubic-bezier(0.16, 1, 0.3, 1),
              box-shadow 0.25s cubic-bezier(0.16, 1, 0.3, 1),
              border-color 0.2s ease;
}

.support-item-card:hover {
  transform: translateY(-3px);
  border-color: var(--color-brand-border);
  box-shadow: 0 14px 30px -8px rgba(76, 29, 149, 0.08);
}

.support-icon-box {
  width: 42px;
  height: 42px;
  border-radius: 12px;
  background-color: var(--color-brand-subtle);
  border: 1px solid var(--color-brand-border);
  color: var(--color-brand);
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 1.25rem;
  flex-shrink: 0;
}

.support-item-title {
  font-size: 1.05rem;
  font-weight: 700;
  color: var(--color-text);
  margin: 0 0 0.5rem 0;
  line-height: 1.35;
}

.support-item-desc {
  font-size: 0.875rem;
  color: var(--color-text-muted);
  line-height: 1.6;
  margin: 0;
}

/* ==========================================================================
   Limites do Projeto (Card shadcn/ui)
   ========================================================================== */
.boundaries-section {
  padding: 5rem 0 6rem 0;
}

.boundaries-box {
  background-color: rgba(255, 255, 255, 0.95);
  backdrop-filter: blur(16px);
  -webkit-backdrop-filter: blur(16px);
  border: 1px solid var(--color-border);
  border-radius: 1.75rem;
  padding: 2.25rem 2rem;
  box-shadow: 0 20px 40px -15px rgba(15, 23, 42, 0.05);
}

@media (min-width: 768px) {
  .boundaries-box {
    padding: 3rem 2.75rem;
  }
}

.boundary-header {
  display: flex;
  align-items: center;
  gap: 1rem;
  margin-bottom: 1.25rem;
}

.boundary-icon-box {
  width: 44px;
  height: 44px;
  border-radius: 12px;
  background-color: #fef3c7;
  color: #d97706;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.boundary-title {
  font-size: 1.35rem;
  font-weight: 800;
  color: var(--color-text);
  margin: 0;
  line-height: 1.25;
}

.boundary-sub {
  font-size: 0.75rem;
  color: var(--color-text-muted);
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.04em;
}

.boundary-intro {
  font-size: 0.95rem;
  color: var(--color-text-muted);
  line-height: 1.6;
  margin: 0 0 1.75rem 0;
}

.boundary-cards-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 1rem;
  margin-bottom: 2rem;
}

@media (min-width: 768px) {
  .boundary-cards-grid {
    grid-template-columns: repeat(3, 1fr);
  }
}

.boundary-card {
  background-color: var(--color-bg);
  border: 1px solid var(--color-border);
  border-radius: 1rem;
  padding: 1.25rem;
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.boundary-card-head {
  display: flex;
  align-items: center;
  gap: 0.55rem;
  color: #b91c1c;
  font-size: 0.9rem;
}

.x-icon {
  flex-shrink: 0;
}

.boundary-card p {
  font-size: 0.8125rem;
  color: #64748b;
  line-height: 1.55;
  margin: 0;
}

.boundary-cta {
  display: flex;
  justify-content: flex-start;
}

.action-pill-secondary {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.75rem 1.4rem;
  border-radius: 9999px;
  background-color: #ffffff;
  color: var(--color-text);
  border: 1px solid var(--color-border);
  font-size: 0.875rem;
  font-weight: 600;
  text-decoration: none;
  transition: all 0.2s cubic-bezier(0.16, 1, 0.3, 1);
}

.action-pill-secondary:hover {
  background-color: var(--color-bg);
  border-color: var(--color-brand-border);
  color: var(--color-brand);
  transform: translateY(-1px);
}
</style>
