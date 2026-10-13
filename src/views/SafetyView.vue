<script setup lang="ts">
import { RouterLink } from 'vue-router'
import SectionTitle from '@/components/SectionTitle.vue'
import { SAFETY_RULES } from '@/data/siteContent'
import {
  ShieldCheck,
  Users,
  Lock,
  CheckCircle2,
  Sparkles,
  ShieldAlert
} from 'lucide-vue-next'

const minorRules = SAFETY_RULES.filter(r => r.category === 'menores')
const procedureRules = SAFETY_RULES.filter(r => r.category === 'procedimento')
const boundaryRules = SAFETY_RULES.filter(r => r.category === 'limites')

const operationalPrerequisites = [
  'Entidade parceira local formalmente confirmada em protocolo',
  'Adultos de referência responsáveis pela coordenação das atividades',
  'Processo transparente de triagem social das necessidades dos idosos',
  'Formação prévia e preparação de todos os voluntários antes das visitas',
  'Compromisso ético de confidencialidade e respeito pela privacidade',
  'Autorização formal escrita dos encarregados de educação para menores de 18 anos',
  'Contacto direto com a paróquia para esclarecimento de quaisquer dúvidas'
]
</script>

<template>
  <div class="safety-page">
    <!-- Cabeçalho Hero Minimalista (2026) -->
    <section class="page-hero">
      <div class="container hero-container">
        <div class="hero-badge">
          <span class="badge-dot"></span>
          <span>Segurança e Salvaguarda · Paróquia de Sermonde</span>
        </div>

        <h1 class="page-title">Normas de segurança e proteção de todos</h1>
        <p class="page-intro">
          A confiança das famílias e dos voluntários constrói-se com responsabilidade e transparência. Definimos regras claras para que cada visita decorra com serenidade e respeito mútuo.
        </p>
      </div>
    </section>

    <!-- Regras por Categoria (Cards Minimalistas 21st.dev) -->
    <section class="rules-section">
      <div class="container">
        <SectionTitle
          kicker="Normas de Conduta"
          title="Princípios fundamentais do EntreNós"
          subtitle="Regras inegociáveis que orientam a participação dos jovens e o acompanhamento dos mais velhos."
        />

        <div class="rules-grid">
          <!-- Categoria: Menores -->
          <article class="rule-card">
            <div class="rule-card-body">
              <div class="rule-card-header">
                <div class="rule-icon-box box-emerald" aria-hidden="true">
                  <Users :size="20" />
                </div>
                <div>
                  <h2 class="rule-title">Proteção de Jovens Menores</h2>
                  <span class="rule-sub">Acompanhamento obrigatório</span>
                </div>
              </div>

              <ul class="rule-list">
                <li v-for="rule in minorRules" :key="rule.id" class="rule-item">
                  <CheckCircle2 :size="16" class="check-icon icon-emerald" aria-hidden="true" />
                  <span>{{ rule.text }}</span>
                </li>
              </ul>
            </div>
          </article>

          <!-- Categoria: Procedimento -->
          <article class="rule-card">
            <div class="rule-card-body">
              <div class="rule-card-header">
                <div class="rule-icon-box box-purple" aria-hidden="true">
                  <ShieldCheck :size="20" />
                </div>
                <div>
                  <h2 class="rule-title">Validação e Triagem Prévia</h2>
                  <span class="rule-sub">Supervisão da Paróquia</span>
                </div>
              </div>

              <ul class="rule-list">
                <li v-for="rule in procedureRules" :key="rule.id" class="rule-item">
                  <CheckCircle2 :size="16" class="check-icon icon-purple" aria-hidden="true" />
                  <span>{{ rule.text }}</span>
                </li>
              </ul>
            </div>
          </article>

          <!-- Categoria: Limites -->
          <article class="rule-card">
            <div class="rule-card-body">
              <div class="rule-card-header">
                <div class="rule-icon-box box-amber" aria-hidden="true">
                  <Lock :size="20" />
                </div>
                <div>
                  <h2 class="rule-title">Limites Claros e Privacidade</h2>
                  <span class="rule-sub">Respeito e Sigilo RGPD</span>
                </div>
              </div>

              <ul class="rule-list">
                <li v-for="rule in boundaryRules" :key="rule.id" class="rule-item">
                  <CheckCircle2 :size="16" class="check-icon icon-amber" aria-hidden="true" />
                  <span>{{ rule.text }}</span>
                </li>
              </ul>
            </div>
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
              <Sparkles :size="13" />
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

    <!-- Painel de Linhas de Emergência (Pílulas Rápidas) -->
    <section class="emergency-contacts-section">
      <div class="container">
        <div class="emergency-panel">
          <div class="emergency-header-row">
            <div class="emergency-icon-wrapper" aria-hidden="true">
              <ShieldAlert :size="22" />
            </div>
            <div>
              <h2 class="emergency-title">Contactos Nacionais de Apoio e Socorro</h2>
              <p class="emergency-text">
                Em qualquer situação de emergência de saúde, apoio psicológico ou socorro social urgente, recorra sempre aos contactos oficiais em Portugal:
              </p>
            </div>
          </div>

          <div class="contacts-row">
            <a href="tel:112" class="contact-pill pill-red">
              <span class="contact-number">112</span>
              <span class="contact-name">Número Nacional de Emergência</span>
            </a>

            <a href="tel:808242424" class="contact-pill pill-blue">
              <span class="contact-number">808 24 24 24</span>
              <span class="contact-name">Linha SNS 24</span>
            </a>

            <a href="tel:144" class="contact-pill pill-purple">
              <span class="contact-number">144</span>
              <span class="contact-name">Emergência Social (Linha Nacional)</span>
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

/* ==========================================================================
   Regras por Categoria (Cards Minimalistas 21st.dev)
   ========================================================================== */
.rules-section {
  padding: 5rem 0;
  border-bottom: 1px solid var(--color-border);
}

.rules-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 1.5rem;
  margin-top: 2.75rem;
}

@media (min-width: 768px) {
  .rules-grid {
    grid-template-columns: repeat(3, 1fr);
  }
}

.rule-card {
  background-color: rgba(255, 255, 255, 0.94);
  backdrop-filter: blur(14px);
  -webkit-backdrop-filter: blur(14px);
  border: 1px solid var(--color-border);
  border-radius: 1.5rem;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  box-shadow: 0 4px 16px rgba(15, 23, 42, 0.03);
  transition: transform 0.25s cubic-bezier(0.16, 1, 0.3, 1),
              box-shadow 0.25s cubic-bezier(0.16, 1, 0.3, 1),
              border-color 0.2s ease;
}

.rule-card:hover {
  transform: translateY(-3px);
  border-color: var(--color-brand-border);
  box-shadow: 0 14px 30px -8px rgba(76, 29, 149, 0.08);
}

.rule-card-body {
  padding: 2rem 1.75rem;
  display: flex;
  flex-direction: column;
  flex-grow: 1;
}

.rule-card-header {
  display: flex;
  align-items: center;
  gap: 0.85rem;
  margin-bottom: 1.5rem;
}

.rule-icon-box {
  width: 44px;
  height: 44px;
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.box-emerald {
  background-color: #ecfdf5;
  color: #059669;
  border: 1px solid #a7f3d0;
}

.box-purple {
  background-color: #f5f3ff;
  color: #7c3aed;
  border: 1px solid #ddd6fe;
}

.box-amber {
  background-color: #fffbeb;
  color: #d97706;
  border: 1px solid #fde68a;
}

.rule-title {
  font-size: 1.125rem;
  font-weight: 700;
  color: var(--color-text);
  margin: 0;
  line-height: 1.25;
}

.rule-sub {
  font-size: 0.75rem;
  color: var(--color-text-muted);
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.04em;
}

.rule-list {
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
  font-size: 0.875rem;
  color: #475569;
  line-height: 1.55;
}

.check-icon {
  flex-shrink: 0;
  margin-top: 0.2rem;
}

.icon-emerald {
  color: #10b981;
}

.icon-purple {
  color: #8b5cf6;
}

.icon-amber {
  color: #f59e0b;
}

/* ==========================================================================
   Pré-requisitos Operacionais (Card shadcn/ui)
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
  padding: 2.5rem 2rem;
  box-shadow: 0 20px 40px -15px rgba(15, 23, 42, 0.05);
}

@media (min-width: 768px) {
  .prereq-box {
    padding: 3.25rem 3rem;
  }
}

.prereq-header {
  margin-bottom: 2.25rem;
}

.prereq-badge {
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  font-size: 0.75rem;
  font-weight: 800;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: var(--color-brand);
  background-color: var(--color-brand-subtle);
  border: 1px solid var(--color-brand-border);
  padding: 0.25rem 0.75rem;
  border-radius: 9999px;
  margin-bottom: 0.75rem;
}

.prereq-title {
  font-size: 1.85rem;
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
  gap: 0.85rem;
}

@media (min-width: 640px) {
  .prereq-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

.prereq-item {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  padding: 0.85rem 1rem;
  background-color: var(--color-bg);
  border: 1px solid var(--color-border);
  border-radius: 0.85rem;
  transition: border-color 0.15s ease;
}

.prereq-item:hover {
  border-color: var(--color-brand-border);
}

.prereq-icon-box {
  width: 28px;
  height: 28px;
  border-radius: 50%;
  background-color: #ecfdf5;
  color: #10b981;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.prereq-check {
  color: #10b981;
}

.prereq-text {
  font-size: 0.875rem;
  font-weight: 600;
  color: #334155;
  line-height: 1.4;
}

/* ==========================================================================
   Painel de Linhas de Emergência (Pílulas Rápidas)
   ========================================================================== */
.emergency-contacts-section {
  padding: 4.5rem 0 5.5rem 0;
}

.emergency-panel {
  background-color: rgba(255, 255, 255, 0.9);
  backdrop-filter: blur(10px);
  border: 1px solid var(--color-border);
  border-radius: 1.5rem;
  padding: 2rem 1.75rem;
  display: flex;
  flex-direction: column;
  gap: 1.75rem;
}

@media (min-width: 768px) {
  .emergency-panel {
    padding: 2.25rem 2.5rem;
  }
}

.emergency-header-row {
  display: flex;
  gap: 1.25rem;
  align-items: flex-start;
}

.emergency-icon-wrapper {
  width: 44px;
  height: 44px;
  border-radius: 12px;
  background-color: #fee2e2;
  color: #dc2626;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.emergency-title {
  font-size: 1.15rem;
  font-weight: 700;
  color: var(--color-text);
  margin: 0 0 0.35rem 0;
}

.emergency-text {
  font-size: 0.875rem;
  color: var(--color-text-muted);
  line-height: 1.6;
  margin: 0;
}

.contacts-row {
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
}

.contact-pill {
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

.contact-number {
  font-weight: 800;
  font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
}

.contact-name {
  font-weight: 500;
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
