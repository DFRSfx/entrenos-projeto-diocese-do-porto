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
  Info
} from '@lucide/vue'

const minorRules = SAFETY_RULES.filter(r => r.category === 'menores')
const procedureRules = SAFETY_RULES.filter(r => r.category === 'procedimento')
const boundaryRules = SAFETY_RULES.filter(r => r.category === 'limites')

const operationalPrerequisites = [
  'Entidade parceira local formalmente confirmada',
  'Adulto de referência identificado e responsável pela coordenação',
  'Procedimento rigoroso de triagem social e critérios de integração',
  'Formação e capacitação prévia de todos os voluntários',
  'Código de conduta e compromisso de confidencialidade assinado',
  'Consentimentos informados e fichas de privacidade em conformidade com o RGPD',
  'Procedimento imediato para incidentes e reencaminhamento de risco',
  'Verificação dos requisitos legais de idoneidade dos adultos intervenientes'
]
</script>

<template>
  <div class="safety-page">
    <!-- Header Banner -->
    <section class="page-hero">
      <div class="container">
        <span class="badge-pill">Compromisso e Salvaguarda</span>
        <h1 class="page-title">Cuidar também é garantir segurança.</h1>
        <p class="page-intro">
          A confiança é o alicerce fundamental do EntreNós. Criámos regras rigorosas de proteção,
          acompanhamento institucional e privacidade para que cada jovem, cada família e cada pessoa idosa
          se sintam plenamente protegidos.
        </p>
      </div>
    </section>

    <!-- Main Safety Rules by Category -->
    <section class="rules-section">
      <div class="container">
        <SectionTitle
          kicker="Normas de Participação"
          title="Regras claras e inegociáveis do projeto"
          subtitle="Princípios estruturais que regem todas as ações, sem exceções."
        />

        <div class="rules-categories-grid">
          <!-- Categoria: Menores -->
          <div class="card-base category-card">
            <div class="category-header">
              <div class="category-icon-box" aria-hidden="true">
                <Users2 :size="24" />
              </div>
              <h2 class="category-title">Proteção de Jovens Menores</h2>
            </div>
            <ul class="rules-list">
              <li v-for="rule in minorRules" :key="rule.id" class="rule-item">
                <span class="rule-badge" aria-hidden="true">✓</span>
                <span class="rule-text">{{ rule.text }}</span>
              </li>
            </ul>
          </div>

          <!-- Categoria: Procedimento -->
          <div class="card-base category-card">
            <div class="category-header">
              <div class="category-icon-box" aria-hidden="true">
                <FileCheck :size="24" />
              </div>
              <h2 class="category-title">Validação & Acompanhamento</h2>
            </div>
            <ul class="rules-list">
              <li v-for="rule in procedureRules" :key="rule.id" class="rule-item">
                <span class="rule-badge" aria-hidden="true">✓</span>
                <span class="rule-text">{{ rule.text }}</span>
              </li>
            </ul>
          </div>

          <!-- Categoria: Limites -->
          <div class="card-base category-card">
            <div class="category-header">
              <div class="category-icon-box alert-box" aria-hidden="true">
                <AlertOctagon :size="24" />
              </div>
              <h2 class="category-title">Limites de Intervenção</h2>
            </div>
            <ul class="rules-list">
              <li v-for="rule in boundaryRules" :key="rule.id" class="rule-item">
                <span class="rule-badge boundary-badge" aria-hidden="true">!</span>
                <span class="rule-text">{{ rule.text }}</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>

    <!-- RGPD and Data Protection Policy -->
    <section class="rgpd-section">
      <div class="container">
        <div class="rgpd-card">
          <div class="rgpd-header">
            <div class="rgpd-icon-box" aria-hidden="true">
              <Lock :size="28" />
            </div>
            <div>
              <span class="badge-pill">Privacidade & RGPD</span>
              <h2 class="rgpd-title">Proteção de dados por defeito e desde a conceção</h2>
            </div>
          </div>

          <div class="rgpd-notice-callout">
            <Info :size="22" class="callout-icon" aria-hidden="true" />
            <p class="callout-text">
              <strong>Nota durante a fase de candidatura e protótipo:</strong>
              Este website é estritamente demonstrativo. Não recolhe nomes, emails, telefones,
              moradas, dados de saúde nem qualquer informação identificativa de pessoas reais.
            </p>
          </div>

          <div class="rgpd-body">
            <h3 class="rgpd-subtitle">Compromisso com o futuro enquadramento legal:</h3>
            <p>
              Quando o projeto transitar da fase de demonstração para a execução piloto com a comunidade de Sermonde,
              serão formalizados com a entidade parceira os seguintes pilares:
            </p>
            <ol class="rgpd-steps-list">
              <li><strong>Responsável pelo tratamento:</strong> Designação formal da instituição gestora dos dados.</li>
              <li><strong>Minimização de dados:</strong> Recolha apenas dos contactos estritamente necessários ao acompanhamento.</li>
              <li><strong>Base de licitude e consentimento:</strong> Informação clara e consentimento prévio documentado.</li>
              <li><strong>Acesso restrito:</strong> Apenas os coordenadores responsáveis terão acesso à informação de contacto.</li>
              <li><strong>Conservação e eliminação:</strong> Definição de prazos curtos de conservação e destruição segura dos dados.</li>
              <li><strong>Direitos dos titulares:</strong> Garantia plena de acesso, retificação ou apagamento dos dados a qualquer momento.</li>
            </ol>
          </div>
        </div>
      </div>
    </section>

    <!-- Operational Prerequisites -->
    <section class="prerequisites-section">
      <div class="container">
        <SectionTitle
          kicker="Antes de qualquer visita"
          title="Requisitos para a futura fase operacional"
          subtitle="O EntreNós recusa o amadorismo na intervenção social: estas condições são obrigatórias antes do arranque com pessoas reais."
        />

        <div class="prerequisites-grid">
          <div
            v-for="(prereq, index) in operationalPrerequisites"
            :key="prereq"
            class="prereq-item card-base"
          >
            <div class="prereq-num">{{ index + 1 }}</div>
            <p class="prereq-text">{{ prereq }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Emergency Contacts Callout -->
    <section class="emergency-section">
      <div class="container">
        <div class="emergency-card">
          <div class="emergency-top">
            <PhoneCall :size="28" class="emergency-icon" aria-hidden="true" />
            <div>
              <h2 class="emergency-heading">Em caso de emergência ou necessidade de saúde</h2>
              <p class="emergency-desc">
                O EntreNós é uma iniciativa comunitária de afeto e proximidade vicinal. Não dispõe de meios nem substitui
                os canais oficiais e de socorro.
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
              <span class="contact-label">Linha Nacional de Emergência Social</span>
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

.rules-section {
  padding: 5rem 0;
  background-color: var(--color-bg);
}

.rules-categories-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 1.75rem;
}

@media (min-width: 900px) {
  .rules-categories-grid {
    grid-template-columns: repeat(3, 1fr);
  }
}

.category-card {
  display: flex;
  flex-direction: column;
  height: 100%;
}

.category-header {
  display: flex;
  align-items: center;
  gap: 0.85rem;
  margin-bottom: 1.5rem;
  padding-bottom: 1rem;
  border-bottom: 2px solid var(--color-border);
}

.category-icon-box {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 44px;
  height: 44px;
  border-radius: var(--radius-sm);
  background-color: var(--color-primary-subtle);
  color: var(--color-primary);
  flex-shrink: 0;
}

.category-icon-box.alert-box {
  background-color: var(--color-accent-subtle);
  color: var(--color-accent-dark);
}

.category-title {
  font-size: 1.2rem;
  font-weight: 800;
  color: var(--color-primary-dark);
  margin: 0;
  line-height: 1.25;
}

.rules-list {
  list-style: none;
  padding: 0;
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.rule-item {
  display: flex;
  align-items: baseline;
  gap: 0.75rem;
}

.rule-badge {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 20px;
  height: 20px;
  border-radius: 50%;
  background-color: var(--color-success);
  color: #ffffff;
  font-size: 0.75rem;
  font-weight: 800;
  flex-shrink: 0;
}

.rule-badge.boundary-badge {
  background-color: var(--color-accent);
}

.rule-text {
  font-size: 0.95rem;
  color: var(--color-text);
  line-height: 1.5;
}

.rgpd-section {
  padding: 5rem 0;
  background-color: var(--color-surface);
  border-top: 1px solid var(--color-border);
  border-bottom: 1px solid var(--color-border);
}

.rgpd-card {
  max-width: 900px;
  margin: 0 auto;
}

.rgpd-header {
  display: flex;
  align-items: flex-start;
  gap: 1.25rem;
  margin-bottom: 1.5rem;
}

.rgpd-icon-box {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 56px;
  height: 56px;
  border-radius: 14px;
  background-color: var(--color-primary-subtle);
  color: var(--color-primary);
  flex-shrink: 0;
}

.rgpd-title {
  font-size: 1.5rem;
  font-weight: 800;
  color: var(--color-primary-dark);
  margin-top: 0.35rem;
  margin-bottom: 0;
}

.rgpd-notice-callout {
  display: flex;
  align-items: flex-start;
  gap: 1rem;
  background-color: var(--color-warning-bg);
  border: 1px solid var(--color-warning-border);
  border-radius: var(--radius-sm);
  padding: 1.25rem 1.5rem;
  margin-bottom: 2rem;
}

.callout-icon {
  color: var(--color-warning);
  flex-shrink: 0;
  margin-top: 0.2rem;
}

.callout-text {
  margin: 0;
  font-size: 0.95rem;
  color: #553303;
  line-height: 1.55;
}

.rgpd-subtitle {
  font-size: 1.15rem;
  font-weight: 700;
  color: var(--color-primary-dark);
  margin-bottom: 0.85rem;
}

.rgpd-body p {
  font-size: 1rem;
  color: var(--color-text-muted);
}

.rgpd-steps-list {
  padding-left: 1.25rem;
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
}

.rgpd-steps-list li {
  font-size: 0.95rem;
  color: var(--color-text);
  line-height: 1.55;
}

.prerequisites-section {
  padding: 5rem 0;
  background-color: var(--color-bg);
}

.prerequisites-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 1rem;
}

@media (min-width: 640px) {
  .prerequisites-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (min-width: 1024px) {
  .prerequisites-grid {
    grid-template-columns: repeat(4, 1fr);
  }
}

.prereq-item {
  display: flex;
  align-items: flex-start;
  gap: 1rem;
  padding: 1.25rem;
}

.prereq-num {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 32px;
  height: 32px;
  border-radius: 8px;
  background-color: var(--color-primary);
  color: #ffffff;
  font-family: var(--font-display);
  font-weight: 800;
  font-size: 0.9rem;
  flex-shrink: 0;
}

.prereq-text {
  font-size: 0.9rem;
  font-weight: 600;
  color: var(--color-text);
  line-height: 1.45;
  margin: 0;
}

.emergency-section {
  padding: 2rem 0 3.5rem 0;
}

.emergency-card {
  background: linear-gradient(135deg, #25192d 0%, #3f194e 100%);
  color: #ffffff;
  border-radius: var(--radius-md);
  padding: 2.25rem;
}

.emergency-top {
  display: flex;
  align-items: flex-start;
  gap: 1.25rem;
  margin-bottom: 2rem;
}

.emergency-icon {
  color: #ffccd5;
  flex-shrink: 0;
  margin-top: 0.25rem;
}

.emergency-heading {
  color: #ffffff;
  font-size: 1.4rem;
  font-weight: 800;
  margin-bottom: 0.5rem;
}

.emergency-desc {
  color: #d8cce0;
  font-size: 0.95rem;
  margin: 0;
  line-height: 1.55;
  max-width: 800px;
}

.contacts-bar {
  display: flex;
  flex-wrap: wrap;
  gap: 1.25rem;
}

.contact-pill {
  flex: 1;
  min-width: 220px;
  background-color: rgba(255, 255, 255, 0.08);
  border: 1px solid rgba(255, 255, 255, 0.15);
  border-radius: var(--radius-sm);
  padding: 1rem 1.25rem;
  display: flex;
  flex-direction: column;
}

.contact-label {
  font-size: 0.8125rem;
  color: #ffccd5;
  text-transform: uppercase;
  letter-spacing: 0.04em;
  margin-bottom: 0.25rem;
}

.contact-number {
  font-family: var(--font-display);
  font-size: 1.5rem;
  color: #ffffff;
  letter-spacing: 0.03em;
}
</style>
