<script setup lang="ts">
import { RouterLink } from 'vue-router'
import SectionTitle from '@/components/SectionTitle.vue'
import {
  Church,
  Users2,
  Building2,
  PhoneCall,
  AlertTriangle,
  Lock,
  HeartHandshake,
  ShieldCheck,
  Info
} from '@lucide/vue'

const channels = [
  {
    icon: Church,
    title: 'Presencialmente na Paróquia de Sermonde',
    desc: 'No cartório ou junto da equipa pastoral e catequese, num ambiente sereno, confidencial e acolhedor.'
  },
  {
    icon: Users2,
    title: 'Através de familiares, cuidadores ou vizinhos',
    desc: 'Familiares ou vizinhos atentos podem sinalizar uma pessoa idosa que beneficiaria de companhia ou apoio digital.'
  },
  {
    icon: Building2,
    title: 'Articulação social e conferências vicentinas',
    desc: 'Encaminhamento realizado pelas instituições locais de solidariedade social que já conhecem a realidade vicinal.'
  },
  {
    icon: PhoneCall,
    title: 'Contacto telefónico institucional',
    desc: 'Linha direta de atendimento coordenada pelo adulto de referência e pela instituição parceira local.'
  }
]
</script>

<template>
  <div class="request-support-page">
    <!-- Header Banner -->
    <section class="page-hero">
      <div class="container">
        <span class="badge-pill">Canais de Acesso</span>
        <h1 class="page-title">Pedir apoio deve ser simples e seguro.</h1>
        <p class="page-intro">
          No futuro, os pedidos poderão ser apresentados presencialmente, por telefone, por familiares ou através
          de entidades locais. Cada situação será criteriosamente analisada por uma entidade de referência antes de qualquer atividade.
        </p>
      </div>
    </section>

    <!-- Channels Grid -->
    <section class="channels-section">
      <div class="container">
        <SectionTitle
          kicker="Como chegará o apoio"
          title="Canais futuros de sinalização e acolhimento"
          subtitle="Privilegiamos o contacto direto, a palavra falada e a proximidade humana em vez de formulários burocráticos."
        />

        <div class="channels-grid">
          <div
            v-for="ch in channels"
            :key="ch.title"
            class="card-base channel-card"
          >
            <div class="channel-icon-box" aria-hidden="true">
              <component :is="ch.icon" :size="24" />
            </div>
            <h3 class="channel-title">{{ ch.title }}</h3>
            <p class="channel-desc">{{ ch.desc }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Current State Simulation Card -->
    <section class="state-notice-section">
      <div class="container">
        <div class="state-card">
          <div class="state-badge-row">
            <span class="badge-pill">Website Demonstrativo</span>
          </div>

          <h2 class="state-title">Pedidos de apoio durante a candidatura</h2>
          <p class="state-text">
            Durante a fase de concurso e validação do projeto, este sítio <strong>não recolhe nem recebe pedidos reais de apoio</strong>.
            Esta medida visa proteger as pessoas mais vulneráveis e assegurar que nenhum pedido fica sem resposta enquanto
            a parceria social e a equipa de acompanhamento não estão formalmente homologadas no terreno.
          </p>

          <!-- Form Visual Placeholder (Disabled) -->
          <div class="disabled-request-box">
            <div class="box-note">
              <Lock :size="20" class="note-icon" aria-hidden="true" />
              <span>Formulário de sinalização inativo durante a fase de protótipo</span>
            </div>

            <div class="form-preview-grid">
              <div class="preview-field">
                <span class="preview-label">Tipo de apoio pretendido (exemplo)</span>
                <span class="preview-value">Conversa, telemóvel ou caminhada</span>
              </div>
              <div class="preview-field">
                <span class="preview-label">Localização (exemplo)</span>
                <span class="preview-value">Sermonde (S. Pedro)</span>
              </div>
            </div>

            <div class="actions-row">
              <button
                type="button"
                class="btn btn-primary"
                disabled
                aria-disabled="true"
                title="Funcionalidade ativa após implementação oficial"
              >
                Pedidos disponíveis numa fase posterior
              </button>

              <RouterLink to="/como-funciona" class="btn btn-secondary">
                Conhecer os 4 passos do processo
              </RouterLink>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Emergency Boundary Callout -->
    <section class="emergency-notice-section">
      <div class="container">
        <div class="emergency-alert-card">
          <div class="alert-icon-box" aria-hidden="true">
            <AlertTriangle :size="30" />
          </div>
          <div class="alert-content">
            <h2 class="alert-heading">Precisa de apoio urgente de saúde ou emergência?</h2>
            <p class="alert-desc">
              O EntreNós não substitui cuidados médicos, enfermagem domiciliária, apoio social continuado
              ou proteção civil. Em qualquer situação de emergência médica ou perigo imediato,
              contacte diretamente os serviços de socorro:
            </p>
            <div class="quick-contacts">
              <div class="contact-box">
                <span class="c-title">Emergência Nacional</span>
                <span class="c-val">112</span>
              </div>
              <div class="contact-box">
                <span class="c-title">SNS 24</span>
                <span class="c-val">808 24 24 24</span>
              </div>
              <div class="contact-box">
                <span class="c-title">Emergência Social</span>
                <span class="c-val">144</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped>
.request-support-page {
  padding-bottom: 4rem;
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

.channels-section {
  padding: 5rem 0;
  background-color: var(--color-bg);
}

.channels-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 1.5rem;
}

@media (min-width: 640px) {
  .channels-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

.channel-card {
  display: flex;
  flex-direction: column;
}

.channel-icon-box {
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

.channel-title {
  font-size: 1.2rem;
  font-weight: 700;
  color: var(--color-primary-dark);
  margin-bottom: 0.65rem;
}

.channel-desc {
  font-size: 0.95rem;
  color: var(--color-text-muted);
  line-height: 1.55;
  margin: 0;
}

.state-notice-section {
  padding: 2rem 0 4rem 0;
}

.state-card {
  background-color: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-lg);
  padding: 3rem 2.25rem;
  max-width: 900px;
  margin: 0 auto;
  box-shadow: var(--shadow-sm);
}

.state-badge-row {
  margin-bottom: 1rem;
}

.state-title {
  font-size: 1.75rem;
  font-weight: 800;
  color: var(--color-primary-dark);
  margin-bottom: 0.75rem;
}

.state-text {
  font-size: 1.05rem;
  color: var(--color-text-muted);
  line-height: 1.6;
  margin-bottom: 2rem;
}

.disabled-request-box {
  background-color: var(--color-bg);
  border: 1px dashed var(--color-border);
  border-radius: var(--radius-md);
  padding: 1.75rem;
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}

.box-note {
  display: flex;
  align-items: center;
  gap: 0.65rem;
  font-size: 0.9rem;
  font-weight: 700;
  color: var(--color-text-muted);
}

.note-icon {
  color: var(--color-accent);
}

.form-preview-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 1rem;
}

@media (min-width: 640px) {
  .form-preview-grid {
    grid-template-columns: 1fr 1fr;
  }
}

.preview-field {
  background-color: var(--color-surface);
  border: 1px solid var(--color-border-subtle);
  border-radius: var(--radius-sm);
  padding: 0.85rem 1rem;
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
}

.preview-label {
  font-size: 0.75rem;
  text-transform: uppercase;
  letter-spacing: 0.04em;
  color: var(--color-text-light);
  font-weight: 700;
}

.preview-value {
  font-size: 0.95rem;
  color: var(--color-text-muted);
  font-style: italic;
}

.actions-row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 1rem;
}

.emergency-notice-section {
  padding: 1rem 0 3rem 0;
}

.emergency-alert-card {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
  background-color: var(--color-warning-bg);
  border: 2px solid var(--color-warning-border);
  border-radius: var(--radius-md);
  padding: 2.25rem;
  max-width: 900px;
  margin: 0 auto;
}

@media (min-width: 768px) {
  .emergency-alert-card {
    flex-direction: row;
    align-items: flex-start;
  }
}

.alert-icon-box {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 54px;
  height: 54px;
  border-radius: 14px;
  background-color: #fdead3;
  color: var(--color-warning);
  flex-shrink: 0;
}

.alert-content {
  flex: 1;
}

.alert-heading {
  font-size: 1.35rem;
  font-weight: 800;
  color: #784400;
  margin-bottom: 0.5rem;
}

.alert-desc {
  font-size: 1rem;
  color: #553303;
  line-height: 1.55;
  margin-bottom: 1.5rem;
}

.quick-contacts {
  display: flex;
  flex-wrap: wrap;
  gap: 1rem;
}

.contact-box {
  background-color: #ffffff;
  border: 1px solid var(--color-warning-border);
  border-radius: var(--radius-sm);
  padding: 0.75rem 1.25rem;
  display: flex;
  flex-direction: column;
  min-width: 160px;
}

.c-title {
  font-size: 0.75rem;
  text-transform: uppercase;
  letter-spacing: 0.03em;
  color: #784400;
  font-weight: 700;
}

.c-val {
  font-family: var(--font-display);
  font-size: 1.35rem;
  font-weight: 800;
  color: #25192d;
}
</style>
