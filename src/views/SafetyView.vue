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
  AlertCircle
} from '@lucide/vue'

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
    <!-- Cabeçalho -->
    <section class="page-hero">
      <div class="container">
        <span class="badge-clean">Segurança e Salvaguarda · Sermonde</span>
        <h1 class="page-title">Normas de segurança e proteção de todos</h1>
        <p class="page-intro">
          A confiança das famílias e dos voluntários constrói-se com responsabilidade e transparência.
          Definimos regras claras para que cada visita decorra com serenidade e respeito mútuo.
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
          <!-- Menores -->
          <div class="card-clean rule-card">
            <div class="rule-card-header">
              <Users :size="22" class="rule-icon" aria-hidden="true" />
              <h2 class="rule-title">Proteção de Jovens Menores</h2>
            </div>
            <ul class="clean-list">
              <li v-for="rule in minorRules" :key="rule.id" class="clean-list-item">
                <CheckCircle2 :size="18" class="check-icon" aria-hidden="true" />
                <span>{{ rule.text }}</span>
              </li>
            </ul>
          </div>

          <!-- Procedimento -->
          <div class="card-clean rule-card">
            <div class="rule-card-header">
              <ShieldCheck :size="22" class="rule-icon" aria-hidden="true" />
              <h2 class="rule-title">Validação e Triagem Prévia</h2>
            </div>
            <ul class="clean-list">
              <li v-for="rule in procedureRules" :key="rule.id" class="clean-list-item">
                <CheckCircle2 :size="18" class="check-icon" aria-hidden="true" />
                <span>{{ rule.text }}</span>
              </li>
            </ul>
          </div>

          <!-- Limites -->
          <div class="card-clean rule-card">
            <div class="rule-card-header">
              <Lock :size="22" class="rule-icon" aria-hidden="true" />
              <h2 class="rule-title">Limites Claros e Privacidade</h2>
            </div>
            <ul class="clean-list">
              <li v-for="rule in boundaryRules" :key="rule.id" class="clean-list-item">
                <CheckCircle2 :size="18" class="check-icon" aria-hidden="true" />
                <span>{{ rule.text }}</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>

    <!-- Pré-requisitos Operacionais -->
    <section class="prerequisites-section">
      <div class="container">
        <div class="card-clean prereq-box">
          <h2 class="prereq-title">Condições antes do arranque do projeto-piloto</h2>
          <p class="prereq-intro">
            Para garantir que a iniciativa decorre com o máximo rigor, definimos esta lista de verificação obrigatória:
          </p>

          <div class="prereq-grid">
            <div v-for="item in operationalPrerequisites" :key="item" class="prereq-item">
              <CheckCircle2 :size="18" class="prereq-check" aria-hidden="true" />
              <span>{{ item }}</span>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Linhas de Emergência -->
    <section class="emergency-contacts-section">
      <div class="container">
        <div class="card-clean emergency-panel">
          <div class="emergency-content">
            <h2 class="emergency-title">Contactos de Apoio e Socorro</h2>
            <p class="emergency-text">
              Em qualquer situação de emergência de saúde ou apoio social urgente, deve recorrer-se sempre aos contactos oficiais nacionais:
            </p>
            <div class="contacts-row">
              <div class="contact-pill">
                <span class="contact-number">112</span>
                <span class="contact-name">Número Nacional de Emergência</span>
              </div>
              <div class="contact-pill">
                <span class="contact-number">808 24 24 24</span>
                <span class="contact-name">Linha de Saúde SNS 24</span>
              </div>
              <div class="contact-pill">
                <span class="contact-number">144</span>
                <span class="contact-name">Linha Nacional de Emergência Social</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped>
.safety-page {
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

/* Regras */
.rules-section {
  padding: 4rem 0;
  background-color: var(--color-bg-alt);
  border-bottom: 1px solid var(--color-border);
}

.rules-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 1.5rem;
}

@media (min-width: 768px) {
  .rules-grid {
    grid-template-columns: repeat(3, 1fr);
  }
}

.rule-card {
  display: flex;
  flex-direction: column;
}

.rule-card-header {
  display: flex;
  align-items: center;
  gap: 0.65rem;
  margin-bottom: 1.25rem;
  padding-bottom: 0.75rem;
  border-bottom: 1px solid var(--color-border);
}

.rule-icon {
  color: var(--color-brand);
}

.rule-title {
  font-size: 1.15rem;
  color: var(--color-text);
  margin: 0;
}

.check-icon {
  color: var(--color-brand);
}

/* Pré-requisitos */
.prerequisites-section {
  padding: 4rem 0;
  background-color: var(--color-bg);
  border-bottom: 1px solid var(--color-border);
}

.prereq-box {
  padding: 2.5rem 2rem;
}

.prereq-title {
  font-size: 1.35rem;
  color: var(--color-text);
  margin-bottom: 0.5rem;
}

.prereq-intro {
  font-size: 1rem;
  color: var(--color-text-muted);
  margin-bottom: 1.5rem;
}

.prereq-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 1rem;
}

@media (min-width: 768px) {
  .prereq-grid {
    grid-template-columns: 1fr 1fr;
  }
}

.prereq-item {
  display: flex;
  align-items: flex-start;
  gap: 0.65rem;
  font-size: 0.95rem;
  color: var(--color-text);
  line-height: 1.5;
}

.prereq-check {
  color: var(--color-success);
  flex-shrink: 0;
  margin-top: 0.2rem;
}

/* Emergência */
.emergency-contacts-section {
  padding: 3.5rem 0;
  background-color: var(--color-bg-alt);
}

.emergency-panel {
  padding: 2rem;
  border-left: 4px solid var(--color-brand);
}

.emergency-title {
  font-size: 1.25rem;
  color: var(--color-text);
  margin-bottom: 0.5rem;
}

.emergency-text {
  font-size: 0.95rem;
  color: var(--color-text-muted);
  line-height: 1.6;
  margin-bottom: 1.25rem;
}

.contacts-row {
  display: flex;
  flex-wrap: wrap;
  gap: 1rem;
}

.contact-pill {
  background-color: var(--color-bg);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-sm);
  padding: 0.75rem 1.25rem;
  display: flex;
  flex-direction: column;
}

.contact-number {
  font-size: 1.25rem;
  font-weight: 800;
  color: var(--color-brand);
}

.contact-name {
  font-size: 0.8125rem;
  color: var(--color-text-muted);
}
</style>
