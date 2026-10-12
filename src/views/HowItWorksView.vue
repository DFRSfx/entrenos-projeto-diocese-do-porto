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
  ArrowRight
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
      'Acolhimento empático sem estigmatização',
      'Compreensão do que a pessoa realmente deseja (conversar, passear ou aprender no telemóvel)',
      'Sem registo público ou exposição da privacidade'
    ],
    icon: 'Search'
  },
  {
    step: 2,
    title: 'Validar com a entidade de referência',
    description:
      'Antes de qualquer interação, o pedido é criteriosamente analisado pela entidade parceira ou adulto de referência da paróquia, garantindo que a resposta do EntreNós é segura e adequada àquela pessoa.',
    points: [
      'Triagem de adequação: situações de emergência ou saúde são de imediato reencaminhadas',
      'Definição do formato ideal (em grupo, dupla de voluntários ou chamada telefónica)',
      'Consentimento informado e planeamento seguro'
    ],
    icon: 'ShieldCheck'
  },
  {
    step: 3,
    title: 'Aproximar jovens e seniores com afeto',
    description:
      'Voluntários com orientação prévia iniciam os momentos de proximidade. O foco está na partilha recíproca: a juventude traz energia e literacia digital; os mais velhos partilham sabedoria e memórias.',
    points: [
      'Menores sempre acompanhados ou em duplas/grupos com supervisão',
      'Atividades práticas e divertidas no ritmo da pessoa',
      'Respeito absoluto pelos limites e espaço de cada um'
    ],
    icon: 'HeartHandshake'
  },
  {
    step: 4,
    title: 'Acompanhar, avaliar e cuidar do caminho',
    description:
      'O percurso não termina no primeiro contacto. A equipa do projeto e a entidade de referência mantêm monitorização contínua das atividades, garantindo satisfação, bem-estar e melhoria contínua.',
    points: [
      'Registo de presenças e momentos de contacto em reuniões de equipa',
      'Espaço de reflexão e apoio emocional para os voluntários',
      'Avaliação de impacto no bem-estar e sentimento de pertença'
    ],
    icon: 'Sparkles'
  }
]
</script>

<template>
  <div class="how-it-works-page">
    <!-- Header Banner -->
    <section class="page-hero">
      <div class="container">
        <span class="badge-pill">Percurso de proximidade</span>
        <h1 class="page-title">Proximidade organizada, apoio acompanhado.</h1>
        <p class="page-intro">
          O EntreNós foi pensado para começar de forma pequena, segura e realista em Sermonde.
          A nossa prioridade é criar relações sólidas de confiança, sempre com a orientação de uma entidade local de referência.
        </p>
      </div>
    </section>

    <!-- 4 Detailed Steps -->
    <section class="steps-detail-section">
      <div class="container">
        <SectionTitle
          kicker="As 4 Fases do Acompanhamento"
          title="Como transformamos boas intenções em impacto seguro"
          subtitle="Cada passo foi desenhado para assegurar salvaguarda, transparência e acolhimento humano autêntico."
        />

        <div class="steps-flow">
          <article
            v-for="item in detailedSteps"
            :key="item.step"
            class="step-flow-item"
          >
            <div class="flow-marker-col">
              <div class="flow-number">Passo {{ item.step }}</div>
              <div class="flow-line" aria-hidden="true"></div>
            </div>

            <div class="flow-body card-base">
              <div class="flow-icon-title">
                <div class="step-icon-box" aria-hidden="true">
                  <component :is="iconMap[item.icon]" :size="26" />
                </div>
                <div>
                  <span class="step-label">Etapa {{ item.step }}</span>
                  <h2 class="flow-heading">{{ item.title }}</h2>
                </div>
              </div>

              <p class="flow-desc">{{ item.description }}</p>

              <div class="flow-points">
                <h3 class="points-heading">Garantias deste passo:</h3>
                <ul class="points-list">
                  <li v-for="point in item.points" :key="point">
                    <span class="point-bullet">✓</span>
                    <span>{{ point }}</span>
                  </li>
                </ul>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>

    <!-- Support Modalities -->
    <section class="modalities-section">
      <div class="container">
        <SectionTitle
          kicker="Tipos de apoio previstos"
          title="Atividades práticas planeadas para o piloto"
          subtitle="Apoios simples e calorosos pensados para quebrar a solidão e aproximar gerações no dia a dia."
        />

        <div class="modalities-grid">
          <div
            v-for="item in SUPPORT_TYPES"
            :key="item.title"
            class="card-base modality-card"
          >
            <div class="modality-icon-box" aria-hidden="true">
              <component :is="iconMap[item.icon]" :size="24" />
            </div>
            <h3 class="modality-title">{{ item.title }}</h3>
            <p class="modality-desc">{{ item.description }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Critical Notice & Boundaries -->
    <section class="boundaries-section">
      <div class="container">
        <div class="boundary-card">
          <div class="boundary-icon-box" aria-hidden="true">
            <AlertTriangle :size="32" />
          </div>
          <div class="boundary-content">
            <h2 class="boundary-title">Nota importante sobre os limites do projeto</h2>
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
.how-it-works-page {
  padding-bottom: 3rem;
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
  max-width: 780px;
  margin-bottom: 0;
  line-height: 1.6;
}

.steps-detail-section {
  padding: 5rem 0;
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
  font-family: var(--font-display);
  font-weight: 800;
  font-size: 0.8125rem;
  padding: 0.4rem 0.85rem;
  border-radius: var(--radius-full);
  text-transform: uppercase;
  letter-spacing: 0.05em;
  white-space: nowrap;
}

.flow-line {
  width: 2px;
  background-color: var(--color-border);
  flex: 1;
  margin-top: 0.75rem;
}

.flow-body {
  flex: 1;
  border-left: 4px solid var(--color-accent);
}

.flow-icon-title {
  display: flex;
  align-items: center;
  gap: 1.25rem;
  margin-bottom: 1rem;
}

.step-icon-box {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 52px;
  height: 52px;
  border-radius: 12px;
  background-color: var(--color-accent-subtle);
  color: var(--color-accent-dark);
  flex-shrink: 0;
}

.step-label {
  font-size: 0.8rem;
  font-weight: 700;
  color: var(--color-accent-dark);
  text-transform: uppercase;
  letter-spacing: 0.04em;
  display: block;
}

.flow-heading {
  font-size: 1.35rem;
  font-weight: 800;
  color: var(--color-primary-dark);
  margin: 0;
  line-height: 1.3;
}

.flow-desc {
  font-size: 1.05rem;
  color: var(--color-text);
  line-height: 1.6;
  margin-bottom: 1.5rem;
}

.flow-points {
  background-color: var(--color-surface-subtle);
  border-radius: var(--radius-sm);
  padding: 1.25rem;
  border: 1px solid var(--color-border-subtle);
}

.points-heading {
  font-size: 0.9rem;
  font-weight: 700;
  color: var(--color-primary-dark);
  margin-bottom: 0.75rem;
  text-transform: uppercase;
  letter-spacing: 0.03em;
}

.points-list {
  list-style: none;
  padding: 0;
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: 0.6rem;
}

.points-list li {
  display: flex;
  align-items: baseline;
  gap: 0.65rem;
  font-size: 0.95rem;
  color: var(--color-text-muted);
}

.point-bullet {
  color: var(--color-success);
  font-weight: 800;
}

.modalities-section {
  padding: 5rem 0;
  background-color: var(--color-surface);
  border-top: 1px solid var(--color-border);
  border-bottom: 1px solid var(--color-border);
}

.modalities-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 1.5rem;
}

@media (min-width: 640px) {
  .modalities-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (min-width: 1024px) {
  .modalities-grid {
    grid-template-columns: repeat(3, 1fr);
  }
}

.modality-card {
  display: flex;
  flex-direction: column;
  height: 100%;
}

.modality-icon-box {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 48px;
  height: 48px;
  border-radius: 12px;
  background-color: var(--color-primary-subtle);
  color: var(--color-primary);
  margin-bottom: 1.25rem;
}

.modality-title {
  font-size: 1.2rem;
  font-weight: 700;
  color: var(--color-primary-dark);
  margin-bottom: 0.65rem;
}

.modality-desc {
  font-size: 0.95rem;
  color: var(--color-text-muted);
  line-height: 1.55;
  margin: 0;
}

.boundaries-section {
  padding: 5rem 0 3rem 0;
  background-color: var(--color-bg);
}

.boundary-card {
  display: flex;
  flex-direction: column;
  gap: 1.75rem;
  background-color: var(--color-warning-bg);
  border: 2px solid var(--color-warning-border);
  border-radius: var(--radius-lg);
  padding: 2.5rem;
  max-width: 950px;
  margin: 0 auto;
}

@media (min-width: 768px) {
  .boundary-card {
    flex-direction: row;
    align-items: flex-start;
  }
}

.boundary-icon-box {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 60px;
  height: 60px;
  border-radius: 16px;
  background-color: #fdead3;
  color: var(--color-warning);
  flex-shrink: 0;
}

.boundary-content {
  flex: 1;
}

.boundary-title {
  font-size: 1.35rem;
  font-weight: 800;
  color: #784400;
  margin-bottom: 0.75rem;
}

.boundary-text {
  font-size: 1.05rem;
  color: #553303;
  line-height: 1.6;
  margin-bottom: 1.75rem;
}

.boundary-actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 1rem;
}

@media (max-width: 640px) {
  .step-flow-item {
    flex-direction: column;
    gap: 0.75rem;
  }

  .flow-line {
    display: none;
  }
}
</style>
