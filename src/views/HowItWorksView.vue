<script setup lang="ts">
import { RouterLink } from 'vue-router'
import SectionTitle from '@/components/SectionTitle.vue'
import { HOW_IT_WORKS_STEPS, SUPPORT_TYPES } from '@/data/siteContent'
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
  AlertTriangle,
  ArrowRight,
  FileCheck2
} from '@lucide/vue'

const iconMap: Record<string, unknown> = {
  Search,
  ShieldCheck,
  HeartHandshake,
  Sparkles,
  MessageCircle,
  Users,
  Smartphone,
  PhoneCall,
  BookOpen
}

const detailedSteps = [
  {
    step: 1,
    title: 'Identificar a necessidade com respeito e dignidade',
    description:
      'A sinalização de uma necessidade de apoio de proximidade é feita de modo discreto e respeitoso: pela própria pessoa idosa, por um familiar, por um vizinho atento ou por uma instituição comunitária ou paroquial.',
    points: [
      'Acolhimento empático sem qualquer estigmatização',
      'Compreensão do que a pessoa realmente deseja (conversar, passear ou aprender no telemóvel)',
      'Sem registo público ou exposição indevida da privacidade'
    ],
    icon: 'Search'
  },
  {
    step: 2,
    title: 'Validar com a entidade de referência e coordenação',
    description:
      'Antes de qualquer interação, o pedido é criteriosamente analisado pela entidade parceira ou adulto de referência da paróquia, garantindo que a resposta do EntreNós é segura e adequada àquela pessoa.',
    points: [
      'Triagem de adequação: situações de emergência ou saúde são de imediato reencaminhadas para as vias oficiais',
      'Definição do formato ideal (em grupo, dupla de voluntários ou chamada telefónica)',
      'Consentimento informado e planeamento seguro'
    ],
    icon: 'ShieldCheck'
  },
  {
    step: 3,
    title: 'Aproximar jovens e seniores com afeto e responsabilidade',
    description:
      'Voluntários com formação prévia iniciam os momentos de proximidade. O foco está na partilha recíproca: a juventude traz energia e literacia digital; os mais velhos partilham sabedoria e memórias.',
    points: [
      'Menores de idade sempre acompanhados ou em duplas supervisionadas',
      'Atividades práticas e compassivas no ritmo natural da pessoa',
      'Respeito absoluto pelos limites e espaço de cada lar'
    ],
    icon: 'HeartHandshake'
  },
  {
    step: 4,
    title: 'Acompanhar, avaliar e cuidar do caminho',
    description:
      'O percurso não termina no primeiro contacto. A equipa do projeto e a entidade de referência mantêm monitorização contínua das atividades, garantindo satisfação, bem-estar e melhoria contínua.',
    points: [
      'Registo interno de presenças e momentos de contacto em reuniões regulares de equipa',
      'Espaço de reflexão e apoio emocional para os voluntários',
      'Avaliação de impacto no sentimento de pertença e diminuição do isolamento'
    ],
    icon: 'Sparkles'
  }
]
</script>

<template>
  <div class="how-it-works-page">
    <!-- Header Institucional -->
    <section class="page-hero">
      <div class="container">
        <div class="hero-kicker-row">
          <span class="badge-pill">Metodologia Operacional</span>
          <span class="kicker-sep" aria-hidden="true">|</span>
          <span class="kicker-sub">Paróquia de Sermonde · Diocese do Porto</span>
        </div>
        <h1 class="page-title">Proximidade organizada, apoio acompanhado.</h1>
        <p class="page-intro">
          O <strong>EntreNós</strong> assenta num modelo estruturado de intervenção em Sermonde.
          A nossa prioridade é a criação de relações sólidas de confiança e afeto,
          sempre sob a supervisão de uma entidade local de referência e de adultos responsáveis.
        </p>
      </div>
    </section>

    <!-- 4 Detailed Steps -->
    <section class="steps-detail-section">
      <div class="container">
        <SectionTitle
          kicker="Circuito Protocolar"
          title="O percurso passo a passo"
          subtitle="Cada situação percorre quatro fases indispensáveis para assegurar a tranquilidade das famílias e dos participantes."
        />

        <div class="steps-flow">
          <div
            v-for="st in detailedSteps"
            :key="st.step"
            class="step-flow-item"
          >
            <div class="flow-marker-col">
              <div class="flow-number">0{{ st.step }}</div>
              <div v-if="st.step < 4" class="flow-line"></div>
            </div>

            <div class="flow-card">
              <div class="flow-card-head">
                <span class="phase-tag">Fase 0{{ st.step }}</span>
                <h2 class="flow-step-title">{{ st.title }}</h2>
              </div>
              <p class="flow-step-desc">{{ st.description }}</p>

              <div class="flow-points-box">
                <span class="points-label">Garantias e Procedimentos da Fase:</span>
                <ul class="flow-points-list">
                  <li v-for="pt in st.points" :key="pt">
                    <FileCheck2 :size="15" class="pt-icon" aria-hidden="true" />
                    <span>{{ pt }}</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Support Types Overview -->
    <section class="support-types-section">
      <div class="container">
        <SectionTitle
          kicker="Tipologias de Encontro"
          title="Que tipo de apoio o projeto prevê?"
          subtitle="Apoios simples e calorosos centrados no diálogo, no acompanhamento amigável e na inclusão digital."
        />

        <div class="support-grid">
          <div
            v-for="(st, idx) in SUPPORT_TYPES"
            :key="st.title"
            class="support-card"
          >
            <div class="support-card-head">
              <span class="support-code">MOD-0{{ idx + 1 }}</span>
              <component :is="iconMap[st.icon]" :size="18" class="support-icon" aria-hidden="true" />
            </div>
            <h3 class="support-title">{{ st.title }}</h3>
            <p class="support-desc">{{ st.description }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Boundary Callout -->
    <section class="boundary-section">
      <div class="container">
        <div class="boundary-callout">
          <div class="boundary-icon-box" aria-hidden="true">
            <AlertTriangle :size="26" />
          </div>
          <div class="boundary-content">
            <span class="badge-pill">Fronteiras de Atuação</span>
            <h2 class="boundary-title">O que o EntreNós não faz</h2>
            <p class="boundary-text">
              O <strong>EntreNós</strong> não substitui cuidados de saúde, apoio social profissional,
              proteção civil ou serviços de emergência médica. Sempre que for identificada uma situação
              de vulnerabilidade clínica, negligência ou carência alimentar, a situação será
              imediatamente articulada e reencaminhada para os profissionais competentes da freguesia e do município.
            </p>
            <div class="boundary-actions">
              <RouterLink to="/seguranca" class="btn btn-secondary">
                Ver procedimentos de segurança
              </RouterLink>
              <RouterLink to="/participar" class="btn btn-primary">
                Como os jovens podem participar
                <ArrowRight :size="16" aria-hidden="true" />
              </RouterLink>
            </div>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped>
.how-it-works-page {
  padding-bottom: 3rem;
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

.steps-detail-section {
  padding: 4.5rem 0;
  background-color: var(--color-bg);
}

.steps-flow {
  display: flex;
  flex-direction: column;
  gap: 2rem;
  max-width: 900px;
  margin: 0 auto;
}

.step-flow-item {
  display: flex;
  gap: 1.75rem;
}

.flow-marker-col {
  display: flex;
  flex-direction: column;
  align-items: center;
  flex-shrink: 0;
}

.flow-number {
  background-color: var(--color-primary);
  color: #ffffff;
  font-family: var(--font-sans);
  font-weight: 800;
  font-size: 0.8125rem;
  width: 38px;
  height: 38px;
  border-radius: var(--radius-xs);
  display: flex;
  align-items: center;
  justify-content: center;
  border: 2px solid #ffffff;
  box-shadow: var(--shadow-sm);
}

.flow-line {
  flex: 1;
  width: 2px;
  background-color: var(--color-border);
  margin: 0.5rem 0;
}

.flow-card {
  background-color: #ffffff;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-xs);
  padding: 2rem;
  flex: 1;
  box-shadow: var(--shadow-sm);
}

.flow-card-head {
  margin-bottom: 0.75rem;
}

.phase-tag {
  font-family: var(--font-sans);
  font-size: 0.72rem;
  font-weight: 800;
  color: var(--color-accent);
  text-transform: uppercase;
  letter-spacing: 0.05em;
  display: block;
  margin-bottom: 0.25rem;
}

.flow-step-title {
  font-family: var(--font-serif);
  font-size: 1.35rem;
  font-weight: 600;
  color: var(--color-primary-dark);
  margin: 0;
  line-height: 1.3;
}

.flow-step-desc {
  font-size: 0.95rem;
  color: var(--color-text-muted);
  line-height: 1.65;
  margin-bottom: 1.25rem;
}

.flow-points-box {
  background-color: var(--color-bg);
  border: 1px solid var(--color-border-subtle);
  border-radius: var(--radius-xs);
  padding: 1rem 1.25rem;
}

.points-label {
  display: block;
  font-family: var(--font-sans);
  font-size: 0.75rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  color: var(--color-text-light);
  margin-bottom: 0.65rem;
}

.flow-points-list {
  list-style: none;
  padding: 0;
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.flow-points-list li {
  display: flex;
  align-items: baseline;
  gap: 0.65rem;
  font-size: 0.885rem;
  color: var(--color-text);
  line-height: 1.5;
}

.pt-icon {
  color: var(--color-success);
  flex-shrink: 0;
  margin-top: 0.15rem;
}

/* Support Types */
.support-types-section {
  padding: 4.5rem 0;
  background-color: #ffffff;
  border-top: 1px solid var(--color-border);
  border-bottom: 1px solid var(--color-border);
}

.support-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 1.25rem;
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

.support-card {
  background-color: var(--color-bg);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-xs);
  padding: 1.5rem;
  display: flex;
  flex-direction: column;
}

.support-card-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 0.85rem;
  padding-bottom: 0.5rem;
  border-bottom: 1px dashed var(--color-border);
}

.support-code {
  font-family: var(--font-sans);
  font-size: 0.72rem;
  font-weight: 700;
  color: var(--color-accent);
}

.support-icon {
  color: var(--color-primary);
}

.support-title {
  font-family: var(--font-serif);
  font-size: 1.15rem;
  font-weight: 600;
  color: var(--color-primary-dark);
  margin-bottom: 0.45rem;
}

.support-desc {
  font-size: 0.885rem;
  color: var(--color-text-muted);
  line-height: 1.55;
  margin: 0;
}

/* Boundary Section */
.boundary-section {
  padding: 4.5rem 0 2rem 0;
  background-color: var(--color-bg);
}

.boundary-callout {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
  background-color: #ffffff;
  border: 1px solid var(--color-gold-border);
  border-left: 4px solid var(--color-gold);
  border-radius: var(--radius-xs);
  padding: 2.25rem 2rem;
  max-width: 900px;
  margin: 0 auto;
}

@media (min-width: 768px) {
  .boundary-callout {
    flex-direction: row;
    align-items: flex-start;
  }
}

.boundary-icon-box {
  color: var(--color-gold);
  flex-shrink: 0;
  margin-top: 0.25rem;
}

.boundary-content {
  flex: 1;
}

.boundary-title {
  font-family: var(--font-serif);
  font-size: 1.5rem;
  font-weight: 600;
  color: var(--color-primary-dark);
  margin-top: 0.65rem;
  margin-bottom: 0.75rem;
}

.boundary-text {
  font-size: 0.95rem;
  color: var(--color-text-muted);
  line-height: 1.65;
  margin-bottom: 1.5rem;
}

.boundary-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 1rem;
}
</style>
