<script setup lang="ts">
import { RouterLink } from 'vue-router'
import SectionTitle from '@/components/SectionTitle.vue'
import { SAFETY_RULES } from '@/data/siteContent'
import {
  ShieldCheck,
  Users,
  FileCheck,
  HeartHandshake,
  AlertTriangle,
  ArrowRight,
  ShieldAlert,
  CheckCircle2,
  Award
} from 'lucide-vue-next'

const categoryMeta = {
  menores: {
    title: 'Proteção de Jovens e Menores',
    icon: Users,
    colorClass: 'cat-purple'
  },
  procedimento: {
    title: 'Procedimentos e Validação Paroquial',
    icon: FileCheck,
    colorClass: 'cat-blue'
  },
  limites: {
    title: 'Limites de Atuação e Salvaguardas',
    icon: AlertTriangle,
    colorClass: 'cat-amber'
  }
}

const operationalPrerequisites = [
  'Reunião preparatória com os pais e encarregados de educação de todos os voluntários menores.',
  'Assinatura de termo de consentimento informado para participação no voluntariado paroquial.',
  'Registo e validação prévia de todos os seniores apoiados, com acolhimento pela coordenação.',
  'Realização de visitas exclusivamente em duplas ou em espaços comunitários visíveis.',
  'Supervisão e contacto permanente com adultos e animadores responsáveis da paróquia.',
  'Reuniões quinzenais de avaliação e reflexão com os voluntários e equipa pastoral.'
]
</script>

<template>
  <div class="safety-page">
    <!-- Cabeçalho Hero Minimalista (2026) -->
    <section class="page-hero">
      <div class="container hero-container">
        <div class="hero-badge">
          <span class="badge-dot"></span>
          <span>Salvaguarda e Confiança Comunitária · Sermonde</span>
        </div>

        <h1 class="page-title">
          Segurança, proteção e respeito absoluto.
        </h1>
        <p class="page-intro">
          O projeto <strong>EntreNós</strong> coloca o bem-estar dos idosos e dos jovens voluntários no centro de todas as decisões. Conheça as normas rigorosas que garantem a tranquilidade de todas as famílias da paróquia.
        </p>
      </div>
    </section>

    <!-- Regras e Normas de Segurança (Cards 21st.dev) -->
    <section class="safety-rules-section">
      <div class="container">
        <SectionTitle
          kicker="Diretrizes do Piloto"
          title="Regras operacionais claras"
          subtitle="Cada voluntário e cada família participante conhece de antemão os procedimentos que regem as nossas atividades."
        />

        <div class="rules-categories-grid">
          <!-- Categoria: Menores -->
          <article class="category-card">
            <div class="category-header">
              <div class="category-icon-box cat-purple" aria-hidden="true">
                <Users :size="20" />
              </div>
              <h2 class="category-title">{{ categoryMeta.menores.title }}</h2>
            </div>

            <ul class="rules-list">
              <li
                v-for="rule in SAFETY_RULES.filter(r => r.category === 'menores')"
                :key="rule.id"
                class="rule-item"
              >
                <CheckCircle2 :size="16" class="rule-check text-purple" aria-hidden="true" />
                <span>{{ rule.text }}</span>
              </li>
            </ul>
          </article>

          <!-- Categoria: Procedimento -->
          <article class="category-card">
            <div class="category-header">
              <div class="category-icon-box cat-blue" aria-hidden="true">
                <FileCheck :size="20" />
              </div>
              <h2 class="category-title">{{ categoryMeta.procedimento.title }}</h2>
            </div>

            <ul class="rules-list">
              <li
                v-for="rule in SAFETY_RULES.filter(r => r.category === 'procedimento')"
                :key="rule.id"
                class="rule-item"
              >
                <CheckCircle2 :size="16" class="rule-check text-blue" aria-hidden="true" />
                <span>{{ rule.text }}</span>
              </li>
            </ul>
          </article>

          <!-- Categoria: Limites -->
          <article class="category-card">
            <div class="category-header">
              <div class="category-icon-box cat-amber" aria-hidden="true">
                <AlertTriangle :size="20" />
              </div>
              <h2 class="category-title">{{ categoryMeta.limites.title }}</h2>
            </div>

            <ul class="rules-list">
              <li
                v-for="rule in SAFETY_RULES.filter(r => r.category === 'limites')"
                :key="rule.id"
                class="rule-item"
              >
                <CheckCircle2 :size="16" class="rule-check text-amber" aria-hidden="true" />
                <span>{{ rule.text }}</span>
              </li>
            </ul>
          </article>
        </div>
      </div>
    </section>

    <!-- Lista de Pré-requisitos Operacionais (Card Estilo shadcn/ui) -->
    <section class="prerequisites-section">
      <div class="container">
        <div class="prereq-box">
          <div class="prereq-header">
            <span class="prereq-badge">
              <Award :size="13" />
              Garantia de Qualidade
            </span>
            <h2 class="prereq-title">Condições do arranque do piloto</h2>
            <p class="prereq-intro">
              Para garantir que a iniciativa decorre com o máximo rigor em Sermonde, definimos esta lista de verificação prévia:
            </p>
          </div>

          <div class="prereq-grid">
            <div v-for="item in operationalPrerequisites" :key="item" class="prereq-item">
              <div class="prereq-icon-box">
                <CheckCircle2 :size="17" class="prereq-check" aria-hidden="true" />
              </div>
              <span class="prereq-text">{{ item }}</span>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Chamada para Ação e Esclarecimentos -->
    <section class="safety-cta-section">
      <div class="container">
        <div class="safety-banner">
          <div class="safety-banner-icon" aria-hidden="true">
            <HeartHandshake :size="28" />
          </div>

          <div class="safety-banner-content">
            <h2 class="banner-title">Tens dúvidas ou queres falar com os responsáveis?</h2>
            <p class="banner-desc">
              A equipa do projeto e o pároco de Sermonde estão disponíveis para esclarecer qualquer questão com pais, jovens ou seniores interessados.
            </p>
          </div>

          <div class="banner-actions">
            <RouterLink to="/pedir-apoio" class="action-pill-primary">
              <span>Falar com a equipa</span>
              <ArrowRight :size="15" aria-hidden="true" />
            </RouterLink>
            <RouterLink to="/sobre" class="action-pill-secondary">
              <span>Conhecer o projeto</span>
            </RouterLink>
          </div>
        </div>
      </div>
    </section>

    <!-- Contactos de Emergência Nacional (Pílulas Diretas de Ação) -->
    <section class="emergency-contacts-section">
      <div class="container">
        <div class="emergency-wrapper">
          <div class="emergency-header">
            <div class="alert-icon-circle" aria-hidden="true">
              <ShieldAlert :size="20" />
            </div>
            <div>
              <h3 class="emergency-box-title">Linhas Nacionais de Emergência</h3>
              <p class="emergency-box-desc">
                Em qualquer situação urgente de saúde ou proteção que ultrapasse o apoio voluntário comunitário:
              </p>
            </div>
          </div>

          <div class="emergency-pills-row">
            <a href="tel:112" class="emergency-pill pill-red">
              <span class="pill-bold">112</span>
              <span>Emergência Nacional</span>
            </a>
            <a href="tel:808242424" class="emergency-pill pill-blue">
              <span class="pill-bold">808 24 24 24</span>
              <span>Linha SNS 24</span>
            </a>
            <a href="tel:144" class="emergency-pill pill-purple">
              <span class="pill-bold">144</span>
              <span>Emergência Social</span>
            </a>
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
.safety-page {
  background-color: transparent;
  color: var(--color-text);
}

.container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 1.25rem;
}

/* ==========================================================================
   Page Hero Minimalista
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
   Regras de Segurança (Cards 21st.dev)
   ========================================================================== */
.safety-rules-section {
  padding: 5rem 0;
  border-bottom: 1px solid var(--color-border);
}

.rules-categories-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 1.5rem;
  margin-top: 2.75rem;
}

@media (min-width: 1024px) {
  .rules-categories-grid {
    grid-template-columns: repeat(3, 1fr);
  }
}

.category-card {
  position: relative;
  background-color: rgba(255, 255, 255, 0.94);
  backdrop-filter: blur(14px);
  -webkit-backdrop-filter: blur(14px);
  border: 1px solid var(--color-border);
  border-radius: 1.5rem;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  box-shadow: 0 4px 16px rgba(15, 23, 42, 0.03);
  padding: 2rem 1.75rem;
  transition: transform 0.25s cubic-bezier(0.16, 1, 0.3, 1),
              box-shadow 0.25s cubic-bezier(0.16, 1, 0.3, 1),
              border-color 0.2s ease;
}

.category-card:hover {
  transform: translateY(-3px);
  border-color: var(--color-brand-border);
  box-shadow: 0 14px 30px -8px rgba(76, 29, 149, 0.08);
}

.category-header {
  display: flex;
  align-items: center;
  gap: 0.85rem;
  margin-bottom: 1.75rem;
}

.category-icon-box {
  width: 42px;
  height: 42px;
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.cat-purple {
  background-color: #f5f3ff;
  color: #7c3aed;
  border: 1px solid #ddd6fe;
}

.cat-blue {
  background-color: #eff6ff;
  color: #2563eb;
  border: 1px solid #bfdbfe;
}

.cat-amber {
  background-color: #fffbeb;
  color: #d97706;
  border: 1px solid #fde68a;
}

.category-title {
  font-size: 1.1rem;
  font-weight: 700;
  color: var(--color-text);
  margin: 0;
  line-height: 1.3;
}

.rules-list {
  list-style: none;
  padding: 0;
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: 1.15rem;
}

.rule-item {
  display: flex;
  align-items: flex-start;
  gap: 0.65rem;
  font-size: 0.875rem;
  color: #475569;
  line-height: 1.55;
}

.rule-check {
  flex-shrink: 0;
  margin-top: 0.2rem;
}

.text-purple { color: #8b5cf6; }
.text-blue { color: #3b82f6; }
.text-amber { color: #f59e0b; }

/* ==========================================================================
   Pré-requisitos Operacionais (Card Estilo shadcn/ui)
   ========================================================================== */
.prerequisites-section {
  padding: 5rem 0;
  border-bottom: 1px solid var(--color-border);
}

.prereq-box {
  background-color: rgba(255, 255, 255, 0.95);
  backdrop-filter: blur(16px);
  -webkit-backdrop-filter: blur(16px);
  border: 1px solid var(--color-border);
  border-radius: 1.75rem;
  padding: 2.25rem 2rem;
  box-shadow: 0 20px 40px -15px rgba(15, 23, 42, 0.05);
}

@media (min-width: 768px) {
  .prereq-box {
    padding: 3rem 2.75rem;
  }
}

.prereq-header {
  margin-bottom: 2rem;
}

.prereq-badge {
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  font-size: 0.75rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  color: #059669;
  background-color: #ecfdf5;
  border: 1px solid #a7f3d0;
  padding: 0.25rem 0.7rem;
  border-radius: 9999px;
  margin-bottom: 0.75rem;
}

.prereq-title {
  font-size: 1.5rem;
  font-weight: 800;
  color: var(--color-text);
  letter-spacing: -0.02em;
  margin: 0 0 0.5rem 0;
}

.prereq-intro {
  font-size: 0.95rem;
  color: var(--color-text-muted);
  line-height: 1.6;
  margin: 0;
}

.prereq-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 1.25rem;
}

@media (min-width: 768px) {
  .prereq-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

.prereq-item {
  display: flex;
  align-items: flex-start;
  gap: 0.85rem;
  background-color: var(--color-bg);
  border: 1px solid var(--color-border);
  border-radius: 1rem;
  padding: 1.15rem 1.25rem;
}

.prereq-icon-box {
  color: #10b981;
  flex-shrink: 0;
  margin-top: 0.15rem;
}

.prereq-text {
  font-size: 0.875rem;
  color: #334155;
  line-height: 1.55;
}

/* ==========================================================================
   Banner CTA Minimalista
   ========================================================================== */
.safety-cta-section {
  padding: 4.5rem 0;
  border-bottom: 1px solid var(--color-border);
}

.safety-banner {
  background-color: rgba(255, 255, 255, 0.94);
  backdrop-filter: blur(14px);
  border: 1px solid var(--color-brand-border);
  border-radius: 1.75rem;
  padding: 2.25rem 2rem;
  display: flex;
  flex-direction: column;
  gap: 1.75rem;
  align-items: flex-start;
  box-shadow: 0 16px 36px -12px rgba(76, 29, 149, 0.08);
}

@media (min-width: 1024px) {
  .safety-banner {
    flex-direction: row;
    align-items: center;
    justify-content: space-between;
    padding: 2.5rem 3rem;
  }
}

.safety-banner-icon {
  width: 52px;
  height: 52px;
  border-radius: 14px;
  background-color: var(--color-brand-subtle);
  border: 1px solid var(--color-brand-border);
  color: var(--color-brand);
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.safety-banner-content {
  flex: 1;
}

.banner-title {
  font-size: 1.35rem;
  font-weight: 800;
  color: var(--color-text);
  letter-spacing: -0.02em;
  margin: 0 0 0.35rem 0;
}

.banner-desc {
  font-size: 0.95rem;
  color: var(--color-text-muted);
  line-height: 1.55;
  margin: 0;
}

.banner-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 0.85rem;
  align-items: center;
}

.action-pill-primary {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.75rem 1.4rem;
  border-radius: 9999px;
  background-color: var(--color-brand);
  color: #ffffff;
  font-size: 0.875rem;
  font-weight: 700;
  text-decoration: none;
  box-shadow: 0 4px 12px rgba(76, 29, 149, 0.2);
  transition: all 0.2s cubic-bezier(0.16, 1, 0.3, 1);
}

.action-pill-primary:hover {
  background-color: var(--color-brand-dark);
  transform: translateY(-1px);
}

.action-pill-secondary {
  display: inline-flex;
  align-items: center;
  padding: 0.75rem 1.25rem;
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
}

/* ==========================================================================
   Contactos de Emergência
   ========================================================================== */
.emergency-contacts-section {
  padding: 4.5rem 0 5.5rem 0;
}

.emergency-wrapper {
  background-color: rgba(255, 255, 255, 0.9);
  backdrop-filter: blur(10px);
  border: 1px solid var(--color-border);
  border-radius: 1.5rem;
  padding: 2rem 1.75rem;
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}

@media (min-width: 768px) {
  .emergency-wrapper {
    padding: 2.25rem 2.5rem;
  }
}

.emergency-header {
  display: flex;
  align-items: flex-start;
  gap: 1rem;
}

.alert-icon-circle {
  width: 42px;
  height: 42px;
  border-radius: 12px;
  background-color: #fee2e2;
  color: #dc2626;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.emergency-box-title {
  font-size: 1.15rem;
  font-weight: 700;
  color: var(--color-text);
  margin: 0 0 0.35rem 0;
}

.emergency-box-desc {
  font-size: 0.875rem;
  color: var(--color-text-muted);
  line-height: 1.6;
  margin: 0;
}

.emergency-pills-row {
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
}

.emergency-pill {
  display: inline-flex;
  align-items: center;
  gap: 0.6rem;
  padding: 0.55rem 1.15rem;
  border-radius: 9999px;
  font-size: 0.875rem;
  font-weight: 600;
  text-decoration: none;
  transition: all 0.2s cubic-bezier(0.16, 1, 0.3, 1);
}

.pill-bold {
  font-weight: 800;
  font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
}

.pill-red {
  background-color: #fef2f2;
  color: #b91c1c;
  border: 1px solid #fecaca;
}

.pill-red:hover {
  background-color: #fee2e2;
  transform: translateY(-1px);
}

.pill-blue {
  background-color: #f0f9ff;
  color: #0369a1;
  border: 1px solid #bae6fd;
}

.pill-blue:hover {
  background-color: #e0f2fe;
  transform: translateY(-1px);
}

.pill-purple {
  background-color: #faf5ff;
  color: #6b21a8;
  border: 1px solid #e9d5ff;
}

.pill-purple:hover {
  background-color: #f3e8ff;
  transform: translateY(-1px);
}
</style>
