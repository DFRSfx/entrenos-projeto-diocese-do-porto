<script setup lang="ts">
import { RouterLink } from 'vue-router'
import SectionTitle from '@/components/SectionTitle.vue'
import { SAFETY_RULES } from '@/data/siteContent'
import {
  ShieldCheck,
  Users,
  Lock,
  PhoneCall,
  CheckCircle2,
  AlertTriangle,
  Sparkles,
  ShieldAlert,
  ArrowRight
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
    <!-- Cabeçalho da Página -->
    <section class="page-hero">
      <div class="container">
        <div class="hero-badge">
          <ShieldCheck :size="14" class="badge-icon" />
          <span>Segurança e Salvaguarda · Sermonde</span>
        </div>

        <h1 class="page-title">Normas de segurança e proteção de todos</h1>
        <p class="page-intro">
          A confiança das famílias e dos voluntários constrói-se com responsabilidade e transparência. Definimos regras claras para que cada visita decorra com serenidade e respeito mútuo.
        </p>
      </div>
    </section>

    <!-- Regras por Categoria -->
    <section class="rules-section">
      <div class="container">
        <SectionTitle
          kicker="Normas de Conduta"
          title="Princípios fundamentais do EntreNós"
          subtitle="Regras inegociáveis que orientam a participação dos jovens e o acompanhamento dos mais velhos."
        />

        <div class="rules-grid">
          <!-- Categoria: Menores -->
          <article class="rule-card card-minor">
            <div class="card-accent-line line-emerald" aria-hidden="true"></div>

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
          <article class="rule-card card-procedure">
            <div class="card-accent-line line-purple" aria-hidden="true"></div>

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
          <article class="rule-card card-boundaries">
            <div class="card-accent-line line-amber" aria-hidden="true"></div>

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

    <!-- Lista de Pré-requisitos Operacionais -->
    <section class="prerequisites-section">
      <div class="container">
        <div class="prereq-box">
          <div class="prereq-header">
            <span class="prereq-badge">
              <Sparkles :size="14" />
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
                <CheckCircle2 :size="18" class="prereq-check" aria-hidden="true" />
              </div>
              <span>{{ item }}</span>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Painel de Linhas de Emergência -->
    <section class="emergency-contacts-section">
      <div class="container">
        <div class="emergency-panel">
          <div class="emergency-header-row">
            <div class="emergency-icon-wrapper">
              <ShieldAlert :size="24" />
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
              <span class="contact-name">Linha de Saúde SNS 24</span>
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
   Base e Layout da Página
   ========================================================================== */
.safety-page {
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
  background-color: #f0fdf4;
  color: #166534;
  font-size: 0.8125rem;
  font-weight: 700;
  padding: 0.35rem 0.85rem;
  border-radius: 9999px;
  border: 1px solid #bbf7d0;
  margin-bottom: 1.25rem;
}

.badge-icon {
  color: #16a34a;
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

/* ==========================================================================
   Regras por Categoria
   ========================================================================== */
.rules-section {
  padding: 4.5rem 0;
  border-bottom: 1px solid #e7e5e4;
}

.rules-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 1.5rem;
  margin-top: 2.75rem;
}

@media (min-width: 900px) {
  .rules-grid {
    grid-template-columns: repeat(3, 1fr);
    gap: 1.25rem;
  }
}

.rule-card {
  position: relative;
  background-color: #ffffff;
  border: 1px solid #e7e5e4;
  border-radius: 20px;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  transition: all 0.25s cubic-bezier(0.16, 1, 0.3, 1);
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.02);
}

.rule-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 12px 24px -6px rgba(0, 0, 0, 0.08);
}

.card-accent-line {
  height: 4px;
  width: 100%;
}

.line-emerald { background: linear-gradient(90deg, #16a34a, #22c55e); }
.line-purple { background: linear-gradient(90deg, #7c3aed, #a855f7); }
.line-amber { background: linear-gradient(90deg, #d97706, #f59e0b); }

.rule-card-body {
  padding: 1.75rem 1.5rem;
  display: flex;
  flex-direction: column;
  flex-grow: 1;
}

.rule-card-header {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  margin-bottom: 1.25rem;
  padding-bottom: 1rem;
  border-bottom: 1px solid #f5f5f4;
}

.rule-icon-box {
  width: 42px;
  height: 42px;
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.box-emerald { background-color: #f0fdf4; color: #16a34a; }
.box-purple { background-color: #f5f3ff; color: #7c3aed; }
.box-amber { background-color: #fffbeb; color: #d97706; }

.rule-title {
  font-size: 1.125rem;
  font-weight: 700;
  color: #1c1917;
  margin: 0;
  line-height: 1.25;
}

.rule-sub {
  font-size: 0.75rem;
  color: #78716c;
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
  font-size: 0.9rem;
  color: #44403c;
  line-height: 1.5;
}

.check-icon {
  flex-shrink: 0;
  margin-top: 0.2rem;
}

.icon-emerald { color: #16a34a; }
.icon-purple { color: #7c3aed; }
.icon-amber { color: #d97706; }

/* ==========================================================================
   Pré-requisitos Operacionais
   ========================================================================== */
.prerequisites-section {
  padding: 4.5rem 0;
  background-color: #ffffff;
  border-bottom: 1px solid #e7e5e4;
}

.prereq-box {
  background-color: #fafaf9;
  border: 1px solid #e7e5e4;
  border-radius: 24px;
  padding: 2.25rem 2rem;
}

.prereq-badge {
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  background-color: #f3e8ff;
  color: #6b21a8;
  font-size: 0.75rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  padding: 0.25rem 0.7rem;
  border-radius: 9999px;
  margin-bottom: 0.85rem;
}

.prereq-title {
  font-size: 1.4rem;
  font-weight: 800;
  color: #1c1917;
  margin: 0 0 0.4rem 0;
}

.prereq-intro {
  font-size: 0.975rem;
  color: #57534e;
  margin-bottom: 1.75rem;
}

.prereq-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 1rem;
}

@media (min-width: 768px) {
  .prereq-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

.prereq-item {
  display: flex;
  align-items: flex-start;
  gap: 0.75rem;
  font-size: 0.925rem;
  color: #292524;
  line-height: 1.5;
  background-color: #ffffff;
  padding: 0.85rem 1rem;
  border-radius: 12px;
  border: 1px solid #f0f0f0;
}

.prereq-icon-box {
  color: #16a34a;
  flex-shrink: 0;
  margin-top: 0.1rem;
}

/* ==========================================================================
   Contactos de Emergência
   ========================================================================== */
.emergency-contacts-section {
  padding: 4rem 0 5rem 0;
}

.emergency-panel {
  background-color: #ffffff;
  border: 1px solid #e7e5e4;
  border-left: 5px solid #dc2626;
  border-radius: 20px;
  padding: 2.25rem 2rem;
  box-shadow: 0 4px 16px rgba(220, 38, 38, 0.06);
}

.emergency-header-row {
  display: flex;
  align-items: flex-start;
  gap: 1rem;
  margin-bottom: 1.5rem;
}

.emergency-icon-wrapper {
  width: 46px;
  height: 46px;
  border-radius: 12px;
  background-color: #fef2f2;
  color: #dc2626;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.emergency-title {
  font-size: 1.25rem;
  font-weight: 800;
  color: #1c1917;
  margin: 0 0 0.35rem 0;
}

.emergency-text {
  font-size: 0.95rem;
  color: #57534e;
  line-height: 1.55;
  margin: 0;
}

.contacts-row {
  display: grid;
  grid-template-columns: 1fr;
  gap: 1rem;
}

@media (min-width: 640px) {
  .contacts-row {
    grid-template-columns: repeat(3, 1fr);
  }
}

.contact-pill {
  display: flex;
  flex-direction: column;
  padding: 1rem 1.25rem;
  border-radius: 14px;
  text-decoration: none;
  transition: all 0.2s ease;
  border: 1px solid transparent;
}

.contact-pill:hover {
  transform: translateY(-2px);
}

.pill-red {
  background-color: #fef2f2;
  border-color: #fecaca;
}

.pill-red .contact-number { color: #dc2626; }
.pill-red .contact-name { color: #991b1b; }

.pill-blue {
  background-color: #eff6ff;
  border-color: #bfdbfe;
}

.pill-blue .contact-number { color: #2563eb; }
.pill-blue .contact-name { color: #1e40af; }

.pill-purple {
  background-color: #f5f3ff;
  border-color: #ddd6fe;
}

.pill-purple .contact-number { color: #7c3aed; }
.pill-purple .contact-name { color: #5b21b6; }

.contact-number {
  font-size: 1.5rem;
  font-weight: 800;
  line-height: 1.1;
  letter-spacing: -0.02em;
}

.contact-name {
  font-size: 0.8125rem;
  font-weight: 600;
  margin-top: 0.25rem;
}
</style>