<script setup lang="ts">
import { RouterLink } from 'vue-router'
import SectionTitle from '@/components/SectionTitle.vue'
import { SAFETY_RULES } from '@/data/siteContent'
import {
  ShieldCheck,
  Users2,
  Lock,
  PhoneCall,
  FileCheck,
  AlertOctagon,
  Sparkles,
  Info,
  CheckCircle2
} from '@lucide/vue'

const minorRules = SAFETY_RULES.filter(r => r.category === 'menores')
const procedureRules = SAFETY_RULES.filter(r => r.category === 'procedimento')
const boundaryRules = SAFETY_RULES.filter(r => r.category === 'limites')

const operationalPrerequisites = [
  'Entidade parceira local formalmente confirmada em protocolo',
  'Adulto de referência identificado e responsável pela coordenação',
  'Procedimento rigoroso de triagem social e critérios de integração',
  'Formação e capacitação prévia de todos os jovens voluntários',
  'Código de conduta e compromisso ético de confidencialidade assinado',
  'Consentimentos informados e fichas de privacidade em estrita conformidade com o RGPD',
  'Procedimento imediato para incidentes e reencaminhamento de risco clínico/social',
  'Verificação dos requisitos legais de idoneidade dos adultos intervenientes'
]
</script>

<template>
  <div class="safety-page">
    <!-- Header Institucional -->
    <section class="page-hero">
      <div class="container">
        <div class="hero-kicker-row">
          <span class="badge-pill">Regulamento de Salvaguarda</span>
          <span class="kicker-sep" aria-hidden="true">|</span>
          <span class="kicker-sub">Diocese do Porto · Paróquia de Sermonde</span>
        </div>
        <h1 class="page-title">Cuidar também é garantir segurança.</h1>
        <p class="page-intro">
          A confiança é o alicerce fundamental do <strong>EntreNós</strong>. Estabelecemos diretrizes
          estritas de salvaguarda de pessoas vulneráveis, proteção de voluntários menores e confidencialidade,
          para que as famílias de Sermonde tenham total tranquilidade.
        </p>
      </div>
    </section>

    <!-- Main Safety Rules by Category -->
    <section class="rules-section">
      <div class="container">
        <SectionTitle
          kicker="Diretrizes Estruturantes"
          title="Regras claras e inegociáveis do projeto"
          subtitle="Princípios estruturais que regem todas as ações comunitárias sem qualquer exceção."
        />

        <div class="rules-categories-grid">
          <!-- Categoria: Menores -->
          <div class="rule-group-card">
            <div class="category-header">
              <span class="group-code">CAP. I</span>
              <h2 class="category-title">Proteção de Jovens Menores</h2>
            </div>
            <ul class="rules-list">
              <li v-for="rule in minorRules" :key="rule.id" class="rule-item">
                <CheckCircle2 :size="16" class="check-bullet" aria-hidden="true" />
                <span class="rule-text">{{ rule.text }}</span>
              </li>
            </ul>
          </div>

          <!-- Categoria: Procedimento -->
          <div class="rule-group-card">
            <div class="category-header">
              <span class="group-code">CAP. II</span>
              <h2 class="category-title">Validação & Acompanhamento</h2>
            </div>
            <ul class="rules-list">
              <li v-for="rule in procedureRules" :key="rule.id" class="rule-item">
                <CheckCircle2 :size="16" class="check-bullet" aria-hidden="true" />
                <span class="rule-text">{{ rule.text }}</span>
              </li>
            </ul>
          </div>

          <!-- Categoria: Limites -->
          <div class="rule-group-card">
            <div class="category-header">
              <span class="group-code">CAP. III</span>
              <h2 class="category-title">Fronteiras de Atuação</h2>
            </div>
            <ul class="rules-list">
              <li v-for="rule in boundaryRules" :key="rule.id" class="rule-item">
                <CheckCircle2 :size="16" class="check-bullet" aria-hidden="true" />
                <span class="rule-text">{{ rule.text }}</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>

    <!-- Operational Prerequisites Checklist -->
    <section class="prerequisites-section">
      <div class="container">
        <div class="prereq-card">
          <div class="prereq-header">
            <ShieldCheck :size="24" class="prereq-icon" aria-hidden="true" />
            <div>
              <span class="badge-pill">Critérios de Homologação</span>
              <h2 class="prereq-title">8 Pré-requisitos para a Fase Operacional</h2>
            </div>
          </div>

          <p class="prereq-intro">
            Para transitar da fase de concurso para a intervenção no terreno, o projeto terá de
            cumprir escrupulosamente a seguinte lista de verificação com a paróquia e os parceiros sociais:
          </p>

          <div class="prereq-grid">
            <div
              v-for="(prereq, index) in operationalPrerequisites"
              :key="prereq"
              class="prereq-item"
            >
              <span class="prereq-number">0{{ index + 1 }}</span>
              <span class="prereq-text">{{ prereq }}</span>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Emergency Protocol -->
    <section class="emergency-section">
      <div class="container">
        <div class="emergency-box">
          <div class="emergency-head">
            <AlertOctagon :size="24" class="emergency-icon" aria-hidden="true" />
            <div>
              <h2 class="emergency-title">Protocolo em Situações de Emergência</h2>
              <p class="emergency-desc">
                O EntreNós é uma iniciativa comunitária de afeto e proximidade vicinal. Não dispõe de meios nem substitui
                os canais oficiais de socorro e assistência médica.
              </p>
            </div>
          </div>

          <div class="contacts-bar">
            <div class="contact-pill">
              <span class="contact-label">Emergência Nacional</span>
              <strong class="contact-number">112</strong>
            </div>
            <div class="contact-pill">
              <span class="contact-label">SNS 24 (Saúde)</span>
              <strong class="contact-number">808 24 24 24</strong>
            </div>
            <div class="contact-pill">
              <span class="contact-label">Linha de Emergência Social</span>
              <strong class="contact-number">144</strong>
            </div>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped>
.safety-page {
  padding-bottom: 3.5rem;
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

.rules-section {
  padding: 4.5rem 0;
  background-color: var(--color-bg);
}

.rules-categories-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 1.5rem;
}

@media (min-width: 900px) {
  .rules-categories-grid {
    grid-template-columns: repeat(3, 1fr);
  }
}

.rule-group-card {
  background-color: #ffffff;
  border: 1px solid var(--color-border);
  border-top: 3px solid var(--color-primary);
  border-radius: var(--radius-xs);
  padding: 1.75rem 1.5rem;
  display: flex;
  flex-direction: column;
}

.category-header {
  margin-bottom: 1.25rem;
  padding-bottom: 0.65rem;
  border-bottom: 1px solid var(--color-border-subtle);
}

.group-code {
  font-family: var(--font-sans);
  font-size: 0.72rem;
  font-weight: 800;
  color: var(--color-accent);
  text-transform: uppercase;
  letter-spacing: 0.05em;
  display: block;
  margin-bottom: 0.25rem;
}

.category-title {
  font-family: var(--font-serif);
  font-size: 1.25rem;
  font-weight: 600;
  color: var(--color-primary-dark);
  margin: 0;
}

.rules-list {
  list-style: none;
  padding: 0;
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
}

.rule-item {
  display: flex;
  align-items: flex-start;
  gap: 0.65rem;
}

.check-bullet {
  color: var(--color-success);
  flex-shrink: 0;
  margin-top: 0.2rem;
}

.rule-text {
  font-size: 0.885rem;
  color: var(--color-text-muted);
  line-height: 1.55;
}

/* Pré-requisitos */
.prerequisites-section {
  padding: 3rem 0;
  background-color: #ffffff;
  border-top: 1px solid var(--color-border);
  border-bottom: 1px solid var(--color-border);
}

.prereq-card {
  max-width: 960px;
  margin: 0 auto;
}

.prereq-header {
  display: flex;
  align-items: flex-start;
  gap: 1rem;
  margin-bottom: 1.25rem;
}

.prereq-icon {
  color: var(--color-primary);
  flex-shrink: 0;
  margin-top: 0.2rem;
}

.prereq-title {
  font-family: var(--font-serif);
  font-size: 1.45rem;
  font-weight: 600;
  color: var(--color-primary-dark);
  margin-top: 0.35rem;
  margin-bottom: 0;
}

.prereq-intro {
  font-size: 0.95rem;
  color: var(--color-text-muted);
  margin-bottom: 2rem;
  line-height: 1.6;
}

.prereq-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 1rem;
}

@media (min-width: 640px) {
  .prereq-grid {
    grid-template-columns: 1fr 1fr;
  }
}

.prereq-item {
  background-color: var(--color-bg);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-xs);
  padding: 1rem 1.25rem;
  display: flex;
  align-items: baseline;
  gap: 0.85rem;
}

.prereq-number {
  font-family: var(--font-sans);
  font-size: 0.75rem;
  font-weight: 800;
  color: var(--color-primary);
}

.prereq-text {
  font-size: 0.885rem;
  color: var(--color-text);
  line-height: 1.5;
}

/* Emergência */
.emergency-section {
  padding: 4rem 0 2rem 0;
  background-color: var(--color-bg);
}

.emergency-box {
  background-color: #ffffff;
  border: 1px solid var(--color-gold-border);
  border-left: 4px solid var(--color-gold);
  border-radius: var(--radius-xs);
  padding: 2.25rem 2rem;
  max-width: 960px;
  margin: 0 auto;
}

.emergency-head {
  display: flex;
  align-items: flex-start;
  gap: 1rem;
  margin-bottom: 1.5rem;
}

.emergency-icon {
  color: var(--color-gold);
  flex-shrink: 0;
  margin-top: 0.2rem;
}

.emergency-title {
  font-family: var(--font-serif);
  font-size: 1.35rem;
  font-weight: 600;
  color: var(--color-primary-dark);
  margin-bottom: 0.35rem;
}

.emergency-desc {
  font-size: 0.925rem;
  color: var(--color-text-muted);
  line-height: 1.6;
  margin: 0;
}

.contacts-bar {
  display: flex;
  flex-wrap: wrap;
  gap: 1rem;
  padding-top: 1.25rem;
  border-top: 1px solid var(--color-border-subtle);
}

.contact-pill {
  background-color: var(--color-bg);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-xs);
  padding: 0.65rem 1.25rem;
  display: flex;
  flex-direction: column;
  min-width: 170px;
}

.contact-label {
  font-family: var(--font-sans);
  font-size: 0.72rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.04em;
  color: var(--color-text-light);
}

.contact-number {
  font-family: var(--font-serif);
  font-size: 1.45rem;
  font-weight: 700;
  color: var(--color-primary-dark);
}
</style>
