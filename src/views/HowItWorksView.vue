<script setup lang="ts">
import { RouterLink } from 'vue-router'
import SectionTitle from '@/components/SectionTitle.vue'
import { SUPPORT_TYPES } from '@/data/siteContent'
import {
  Search,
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
  AlertCircle
} from '@lucide/vue'

const iconMap: Record<string, unknown> = {
  MessageCircle,
  Users,
  Smartphone,
  PhoneCall,
  BookOpen,
  Sparkles
}

const detailedSteps = [
  {
    step: 1,
    title: '1. Identificar a necessidade com respeito e dignidade',
    description:
      'A sinalização de uma necessidade de apoio de proximidade é feita de modo discreto: pelo próprio idoso, por um familiar, vizinho ou pela comunidade paroquial.',
    points: [
      'Acolhimento empático sem qualquer julgamento ou burocracia excessiva',
      'Compreensão do que a pessoa realmente deseja (conversar, passear ou aprender no telemóvel)',
      'Garantia total de confidencialidade e privacidade'
    ]
  },
  {
    step: 2,
    title: '2. Avaliação pela equipa responsável',
    description:
      'Antes de qualquer interação, o pedido é analisado pela equipa da paróquia e pelos adultos de referência para assegurar que a resposta é segura e oportuna.',
    points: [
      'Confirmação de que a situação se enquadra no âmbito de voluntariado e companhia',
      'Definição do formato ideal (visita em dupla, conversa ou chamada telefónica)',
      'Casos de saúde ou emergência são prontamente reencaminhados para os serviços competentes'
    ]
  },
  {
    step: 3,
    title: '3. Encontro entre jovens e seniores',
    description:
      'Voluntários com formação prévia iniciam os momentos de proximidade. O foco está na partilha mútua: a juventude traz energia e literacia digital; os mais velhos partilham histórias e sabedoria.',
    points: [
      'Menores de idade participam sempre em duplas ou acompanhados por adultos',
      'Atividades simples, sem pressas, adaptadas ao ritmo natural de cada pessoa',
      'Respeito absoluto pelos limites e regras do lar'
    ]
  },
  {
    step: 4,
    title: '4. Acompanhamento e avaliação contínua',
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
    <!-- Cabeçalho -->
    <section class="page-hero">
      <div class="container">
        <span class="badge-clean">Metodologia e Percurso · Sermonde</span>
        <h1 class="page-title">Proximidade organizada e acompanhada.</h1>
        <p class="page-intro">
          O projeto <strong>EntreNós</strong> segue um método simples e transparente.
          Garantimos a segurança dos voluntários e a tranquilidade das famílias em cada etapa.
        </p>
      </div>
    </section>

    <!-- 4 Passos Detalhados -->
    <section class="steps-detail-section">
      <div class="container">
        <SectionTitle
          kicker="Percurso Operacional"
          title="O processo passo a passo"
          subtitle="Conheça as quatro fases essenciais que asseguram a confiança e o sucesso das nossas atividades de voluntariado."
        />

        <div class="steps-flow">
          <div
            v-for="st in detailedSteps"
            :key="st.step"
            class="card-clean step-flow-card"
          >
            <div class="step-card-header">
              <span class="step-number-badge">Passo {{ st.step }}</span>
              <h2 class="step-flow-title">{{ st.title }}</h2>
            </div>
            <p class="step-flow-desc">{{ st.description }}</p>

            <div class="step-points-box">
              <h3 class="points-heading">Garantias deste passo:</h3>
              <ul class="clean-list">
                <li v-for="pt in st.points" :key="pt" class="clean-list-item">
                  <CheckCircle2 :size="18" class="point-check" aria-hidden="true" />
                  <span>{{ pt }}</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Tipologias de Apoio -->
    <section class="support-types-section">
      <div class="container">
        <SectionTitle
          kicker="Atividades Concretas"
          title="Que tipo de apoio prestamos?"
          subtitle="Atividades simples e calorosas focadas no diálogo, na entreajuda e na inclusão digital."
        />

        <div class="support-grid">
          <div
            v-for="st in SUPPORT_TYPES"
            :key="st.title"
            class="card-clean support-item-card"
          >
            <div class="support-icon-box">
              <component :is="iconMap[st.icon]" :size="22" class="support-icon" aria-hidden="true" />
            </div>
            <h3 class="support-item-title">{{ st.title }}</h3>
            <p class="support-item-desc">{{ st.description }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Limites do Projeto -->
    <section class="boundaries-section">
      <div class="container">
        <div class="card-clean boundaries-box">
          <div class="boundary-header">
            <AlertCircle :size="24" class="boundary-icon" aria-hidden="true" />
            <h2 class="boundary-title">O que o projeto EntreNós NÃO faz:</h2>
          </div>
          <p class="boundary-intro">
            Para total proteção e segurança de todos os envolvidos, definimos limites estritos de atuação:
          </p>

          <ul class="clean-list boundary-list">
            <li class="clean-list-item">
              <span class="x-mark" aria-hidden="true">✕</span>
              <span><strong>Cuidados Médicos ou de Enfermagem:</strong> Não administramos medicamentos nem realizamos tratamentos clínicos.</span>
            </li>
            <li class="clean-list-item">
              <span class="x-mark" aria-hidden="true">✕</span>
              <span><strong>Gestão de Dinheiro ou Bens:</strong> Voluntários nunca lidam com cartões bancários, compras em dinheiro ou documentos financeiros.</span>
            </li>
            <li class="clean-list-item">
              <span class="x-mark" aria-hidden="true">✕</span>
              <span><strong>Substituição de Apoio Domiciliário Formal:</strong> Não substituímos os serviços sociais profissionais de alimentação ou higiene pessoal.</span>
            </li>
          </ul>

          <div class="boundary-cta">
            <RouterLink to="/seguranca" class="btn btn-secondary">
              Ver regulamento e normas de segurança completas →
            </RouterLink>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped>
.how-it-works-page {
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

/* Fluxo de Passos */
.steps-detail-section {
  padding: 4rem 0;
  background-color: var(--color-bg-alt);
  border-bottom: 1px solid var(--color-border);
}

.steps-flow {
  display: flex;
  flex-direction: column;
  gap: 1.75rem;
}

.step-flow-card {
  padding: 2rem;
}

.step-card-header {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  margin-bottom: 0.75rem;
}

.step-number-badge {
  display: inline-block;
  align-self: flex-start;
  font-size: 0.8125rem;
  font-weight: 700;
  color: var(--color-brand);
  background-color: var(--color-brand-subtle);
  padding: 0.25rem 0.65rem;
  border-radius: var(--radius-sm);
}

.step-flow-title {
  font-size: 1.35rem;
  color: var(--color-text);
  margin: 0;
}

.step-flow-desc {
  font-size: 1rem;
  color: var(--color-text-muted);
  line-height: 1.6;
  margin-bottom: 1.25rem;
}

.step-points-box {
  background-color: var(--color-bg-alt);
  border-radius: var(--radius-sm);
  padding: 1.25rem;
  border: 1px solid var(--color-border);
}

.points-heading {
  font-size: 0.925rem;
  color: var(--color-text);
  margin-bottom: 0.75rem;
}

.point-check {
  color: var(--color-success);
}

/* Tipos de Apoio */
.support-types-section {
  padding: 4rem 0;
  background-color: var(--color-bg);
  border-bottom: 1px solid var(--color-border);
}

.support-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 1.5rem;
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
  display: flex;
  flex-direction: column;
}

.support-icon-box {
  width: 44px;
  height: 44px;
  border-radius: var(--radius-md);
  background-color: var(--color-brand-subtle);
  color: var(--color-brand);
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 1rem;
}

.support-item-title {
  font-size: 1.15rem;
  font-weight: 700;
  color: var(--color-text);
  margin-bottom: 0.5rem;
}

.support-item-desc {
  font-size: 0.925rem;
  color: var(--color-text-muted);
  line-height: 1.55;
  margin: 0;
}

/* Limites */
.boundaries-section {
  padding: 4rem 0;
  background-color: var(--color-bg-alt);
}

.boundaries-box {
  padding: 2.25rem 2rem;
  border-left: 4px solid var(--color-brand);
}

.boundary-header {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  margin-bottom: 0.75rem;
}

.boundary-icon {
  color: var(--color-brand);
}

.boundary-title {
  font-size: 1.35rem;
  color: var(--color-text);
  margin: 0;
}

.boundary-intro {
  font-size: 1rem;
  color: var(--color-text-muted);
  line-height: 1.6;
  margin-bottom: 1.25rem;
}

.x-mark {
  color: #dc2626;
  font-weight: bold;
  font-size: 1.1rem;
  line-height: 1;
}

.boundary-cta {
  margin-top: 1.5rem;
  padding-top: 1.25rem;
  border-top: 1px solid var(--color-border);
}
</style>
