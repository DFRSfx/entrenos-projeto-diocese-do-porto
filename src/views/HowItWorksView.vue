<script setup lang="ts">
import { type Component } from 'vue'
import { RouterLink } from 'vue-router'
import SectionTitle from '@/components/SectionTitle.vue'
import { SUPPORT_TYPES } from '@/data/siteContent'
import {
  ShieldCheck,
  HeartHandshake,
  Sparkles,
  MessageCircle,
  Users,
  Smartphone,
  PhoneCall,
  BookOpen,
  ArrowRight,
  CheckCircle2,
  AlertTriangle,
  XCircle,
  Clock,
  Heart
} from 'lucide-vue-next'

// Mapeamento dinâmico de ícones para as tipologias de apoio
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
    <!-- Cabeçalho da Página (Hero Section) -->
    <section class="page-hero">
      <div class="container">
        <div class="hero-badge">
          <Clock :size="14" class="badge-icon" />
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
            <div class="card-accent-line" aria-hidden="true"></div>

            <div class="step-card-body">
              <div class="step-card-header">
                <div class="step-number-pill">Fase {{ st.step }}</div>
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

    <!-- Tipologias de Apoio Prestado -->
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
                :size="22"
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

    <!-- Limites do Projeto (Guardrails / O que Não Fazemos) -->
    <section class="boundaries-section">
      <div class="container">
        <div class="boundaries-box">
          <div class="boundary-header">
            <div class="boundary-icon-box" aria-hidden="true">
              <AlertTriangle :size="24" />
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
                <XCircle :size="18" class="x-icon" />
                <strong>Cuidados Médicos ou de Enfermagem</strong>
              </div>
              <p>Os voluntários não administram medicamentos, tratamentos clínicos ou procedimentos de saúde.</p>
            </div>

            <div class="boundary-card">
              <div class="boundary-card-head">
                <XCircle :size="18" class="x-icon" />
                <strong>Gestão de Dinheiro ou Bens</strong>
              </div>
              <p>Não lidamos com dinheiro líquido, compras de valor, cartões bancários nem documentos financeiros.</p>
            </div>

            <div class="boundary-card">
              <div class="boundary-card-head">
                <XCircle :size="18" class="x-icon" />
                <strong>Apoio Domiciliário Profissional</strong>
              </div>
              <p>Não substituímos serviços formais de higiene pessoal, alimentação ou cuidados continuados.</p>
            </div>
          </div>

          <div class="boundary-cta">
            <RouterLink to="/seguranca" class="btn btn-secondary">
              <span>Consultar regulamento e normas de segurança completas</span>
              <ArrowRight :size="16" aria-hidden="true" />
            </RouterLink>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped>
/* ==========================================================================
   Base e Layout da Página
   ========================================================================== */
.how-it-works-page {
  background-color: #fafaf9; /* Stone-50 */
}

.container {
  max-width: 1240px;
  margin: 0 auto;
  padding: 0 1.25rem;
}

/* ==========================================================================
   Page Hero
   ========================================================================== */
.page-hero {
  background-color: #ffffff;
  padding: 4rem 0 3.5rem 0;
  border-bottom: 1px solid #e7e5e4;
}

.hero-badge {
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
  background-color: #f3e8ff;
  color: #6b21a8;
  font-size: 0.8125rem;
  font-weight: 700;
  padding: 0.35rem 0.85rem;
  border-radius: 9999px;
  border: 1px solid #e9d5ff;
  margin-bottom: 1.25rem;
}

.badge-icon {
  color: #7c3aed;
}

.page-title {
  font-size: 2.25rem;
  font-weight: 800;
  color: #1c1917;
  line-height: 1.2;
  letter-spacing: -0.025em;
  margin: 0 0 1rem 0;
}

@media (min-width: 768px) {
  .page-title {
    font-size: 2.85rem;
  }
}

.page-intro {
  font-size: 1.15rem;
  color: #57534e;
  max-width: 780px;
  margin: 0;
  line-height: 1.65;
}

.page-intro strong {
  color: #7c3aed;
  font-weight: 700;
}

/* ==========================================================================
   Fluxo dos 4 Passos Detalhados
   ========================================================================== */
.steps-detail-section {
  padding: 4.5rem 0;
  border-bottom: 1px solid #e7e5e4;
}

.steps-flow {
  display: flex;
  flex-direction: column;
  gap: 1.75rem;
  margin-top: 2.75rem;
}

.step-flow-card {
  position: relative;
  background-color: #ffffff;
  border: 1px solid #e7e5e4;
  border-radius: 20px;
  overflow: hidden;
  transition: all 0.25s cubic-bezier(0.16, 1, 0.3, 1);
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.02);
}

.step-flow-card:hover {
  border-color: #ddd6fe;
  box-shadow: 0 12px 24px -6px rgba(124, 58, 237, 0.1);
}

.card-accent-line {
  height: 4px;
  width: 100%;
  background: linear-gradient(90deg, #7c3aed 0%, #c084fc 100%);
}

.step-card-body {
  padding: 2rem;
}

.step-card-header {
  display: flex;
  flex-direction: column;
  gap: 0.6rem;
  margin-bottom: 0.85rem;
}

.step-number-pill {
  display: inline-flex;
  align-self: flex-start;
  font-size: 0.75rem;
  font-weight: 800;
  color: #7c3aed;
  background-color: #f3e8ff;
  padding: 0.25rem 0.7rem;
  border-radius: 8px;
  letter-spacing: 0.05em;
  text-transform: uppercase;
}

.step-flow-title {
  font-size: 1.35rem;
  font-weight: 800;
  color: #1c1917;
  margin: 0;
  line-height: 1.3;
}

.step-flow-desc {
  font-size: 1rem;
  color: #57534e;
  line-height: 1.65;
  margin: 0 0 1.5rem 0;
}

/* Caixa de Garantias do Passo */
.step-points-box {
  background-color: #fafaf9;
  border: 1px solid #e7e5e4;
  border-radius: 14px;
  padding: 1.25rem 1.5rem;
}

.points-heading {
  font-size: 0.875rem;
  font-weight: 700;
  color: #1c1917;
  margin: 0 0 0.85rem 0;
  text-transform: uppercase;
  letter-spacing: 0.03em;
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
  font-size: 0.925rem;
  color: #44403c;
  line-height: 1.5;
}

.point-check {
  color: #16a34a;
  flex-shrink: 0;
  margin-top: 0.15rem;
}

/* ==========================================================================
   Tipologias de Apoio
   ========================================================================== */
.support-types-section {
  padding: 4.5rem 0;
  background-color: #ffffff;
  border-bottom: 1px solid #e7e5e4;
}

.support-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 1.5rem;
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
  background-color: #fafaf9;
  border: 1px solid #e7e5e4;
  border-radius: 20px;
  padding: 1.75rem 1.5rem;
  display: flex;
  flex-direction: column;
  transition: all 0.25s cubic-bezier(0.16, 1, 0.3, 1);
}

.support-item-card:hover {
  transform: translateY(-4px);
  background-color: #ffffff;
  border-color: #ddd6fe;
  box-shadow: 0 12px 24px -6px rgba(124, 58, 237, 0.1);
}

.support-icon-box {
  width: 44px;
  height: 44px;
  border-radius: 12px;
  background-color: #f5f3ff;
  border: 1px solid #ede9fe;
  color: #7c3aed;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 1.25rem;
  flex-shrink: 0;
}

.support-item-title {
  font-size: 1.15rem;
  font-weight: 700;
  color: #1c1917;
  margin: 0 0 0.5rem 0;
  line-height: 1.3;
}

.support-item-desc {
  font-size: 0.9rem;
  color: #57534e;
  line-height: 1.6;
  margin: 0;
}

/* ==========================================================================
   Limites do Projeto (Guardrails)
   ========================================================================== */
.boundaries-section {
  padding: 4.5rem 0 5.5rem 0;
}

.boundaries-box {
  background-color: #ffffff;
  border: 1px solid #e7e5e4;
  border-left: 5px solid #d97706;
  border-radius: 24px;
  padding: 2.25rem 2rem;
  box-shadow: 0 4px 16px rgba(217, 119, 6, 0.05);
}

.boundary-header {
  display: flex;
  align-items: center;
  gap: 1rem;
  margin-bottom: 1.25rem;
}

.boundary-icon-box {
  width: 46px;
  height: 46px;
  border-radius: 12px;
  background-color: #fffbeb;
  color: #d97706;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.boundary-title {
  font-size: 1.35rem;
  font-weight: 800;
  color: #1c1917;
  margin: 0;
  line-height: 1.25;
}

.boundary-sub {
  font-size: 0.8125rem;
  color: #78716c;
}

.boundary-intro {
  font-size: 1rem;
  color: #57534e;
  line-height: 1.6;
  margin-bottom: 1.75rem;
}

.boundary-cards-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 1rem;
}

@media (min-width: 768px) {
  .boundary-cards-grid {
    grid-template-columns: repeat(3, 1fr);
  }
}

.boundary-card {
  background-color: #fafaf9;
  border: 1px solid #e7e5e4;
  border-radius: 16px;
  padding: 1.25rem;
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.boundary-card-head {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  color: #991b1b;
  font-size: 0.925rem;
}

.x-icon {
  color: #dc2626;
  flex-shrink: 0;
}

.boundary-card p {
  font-size: 0.875rem;
  color: #57534e;
  line-height: 1.5;
  margin: 0;
}

.boundary-cta {
  margin-top: 1.75rem;
  padding-top: 1.25rem;
  border-top: 1px solid #f5f5f4;
  display: flex;
}

.btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  font-weight: 600;
  border-radius: 12px;
  text-decoration: none;
  transition: all 0.2s cubic-bezier(0.16, 1, 0.3, 1);
  cursor: pointer;
  padding: 0.75rem 1.35rem;
  font-size: 0.9rem;
}

.btn-secondary {
  background-color: #ffffff;
  color: #334155;
  border: 1px solid #cbd5e1;
}

.btn-secondary:hover {
  background-color: #f8fafc;
  border-color: #7c3aed;
  color: #7c3aed;
}
</style>