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
  Info,
  CheckCircle2
} from '@lucide/vue'

const channels = [
  {
    num: 'CANAL 01',
    icon: Church,
    title: 'Atendimento Presencial na Paróquia de Sermonde',
    desc: 'No cartório paroquial ou junto da equipa pastoral e catequese, num ambiente sereno, de total discrição e acolhimento humano.'
  },
  {
    num: 'CANAL 02',
    icon: Users2,
    title: 'Sinalização por Familiares, Cuidadores ou Vizinhos',
    desc: 'Familiares ou vizinhos atentos que identifiquem uma pessoa idosa em situação de isolamento ou com desejo de aprender no telemóvel.'
  },
  {
    num: 'CANAL 03',
    icon: Building2,
    title: 'Articulação Social e Conferências Vicentinas',
    desc: 'Encaminhamento institucional coordenado pelas instituições locais de solidariedade social que já conhecem a realidade familiar da freguesia.'
  },
  {
    num: 'CANAL 04',
    icon: PhoneCall,
    title: 'Contacto Telefónico Paroquial',
    desc: 'Linha direta de atendimento coordenada pelo adulto de referência e pela instituição parceira de Sermonde.'
  }
]
</script>

<template>
  <div class="request-support-page">
    <!-- Header Institucional -->
    <section class="page-hero">
      <div class="container">
        <div class="hero-kicker-row">
          <span class="badge-pill">Circuito de Acolhimento</span>
          <span class="kicker-sep" aria-hidden="true">|</span>
          <span class="kicker-sub">Paróquia de Sermonde · Diocese do Porto</span>
        </div>
        <h1 class="page-title">Pedir apoio deve ser simples e seguro.</h1>
        <p class="page-intro">
          Na fase operacional do projeto, os pedidos e sinalizações serão acolhidos presencialmente,
          por via telefónica, através de familiares ou por intermédio das entidades locais.
          Cada situação é avaliada com discrição por uma equipa responsável antes de qualquer intervenção.
        </p>
      </div>
    </section>

    <!-- Canais Institucionais -->
    <section class="channels-section">
      <div class="container">
        <SectionTitle
          kicker="Vias de Comunicação"
          title="Canais futuros de sinalização e acolhimento"
          subtitle="Privilegiamos o contacto direto, a palavra falada e a proximidade humana em vez de formulários burocráticos ou impessoais."
        />

        <div class="channels-grid">
          <article
            v-for="ch in channels"
            :key="ch.title"
            class="channel-card"
          >
            <div class="channel-card-head">
              <span class="channel-code">{{ ch.num }}</span>
              <component :is="ch.icon" :size="18" class="channel-icon" aria-hidden="true" />
            </div>
            <h3 class="channel-title">{{ ch.title }}</h3>
            <p class="channel-desc">{{ ch.desc }}</p>
          </article>
        </div>
      </div>
    </section>

    <!-- Estado Atual Demonstrativo -->
    <section class="state-notice-section">
      <div class="container">
        <div class="state-card">
          <div class="state-badge-row">
            <span class="badge-pill">Fase de Concurso — Demonstração</span>
          </div>

          <h2 class="state-title">Pedidos de apoio durante a candidatura</h2>
          <p class="state-text">
            Durante a fase de concurso e validação do projeto, este sítio <strong>não recolhe nem recebe pedidos reais de apoio</strong>.
            Esta medida visa proteger as pessoas mais vulneráveis e assegurar que nenhum pedido fica sem resposta enquanto
            a parceria social e a equipa de acompanhamento não estão formalmente homologadas no terreno.
          </p>

          <!-- Formulário Demonstrativo Bloqueado -->
          <div class="disabled-request-box">
            <div class="box-note">
              <Lock :size="16" class="note-icon" aria-hidden="true" />
              <span>Formulário de sinalização inativo durante a fase de protótipo</span>
            </div>

            <div class="form-preview-grid">
              <div class="preview-field">
                <span class="preview-label">Tipo de apoio pretendido (exemplo ilustrativo)</span>
                <span class="preview-value">Conversa, telemóvel ou caminhada no centro de Sermonde</span>
              </div>
              <div class="preview-field">
                <span class="preview-label">Localização (exemplo ilustrativo)</span>
                <span class="preview-value">Sermonde (S. Pedro), Vila Nova de Gaia</span>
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

    <!-- Linhas de Emergência e Limites Oficiais -->
    <section class="emergency-notice-section">
      <div class="container">
        <div class="emergency-alert-card">
          <div class="alert-icon-box" aria-hidden="true">
            <AlertTriangle :size="24" />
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

.channels-section {
  padding: 4.5rem 0;
  background-color: var(--color-bg);
}

.channels-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 1.25rem;
}

@media (min-width: 640px) {
  .channels-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

.channel-card {
  background-color: #ffffff;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-xs);
  padding: 1.75rem 1.5rem;
  display: flex;
  flex-direction: column;
}

.channel-card-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 0.85rem;
  padding-bottom: 0.5rem;
  border-bottom: 1px dashed var(--color-border);
}

.channel-code {
  font-family: var(--font-sans);
  font-size: 0.72rem;
  font-weight: 800;
  color: var(--color-accent);
}

.channel-icon {
  color: var(--color-primary);
}

.channel-title {
  font-family: var(--font-serif);
  font-size: 1.15rem;
  font-weight: 600;
  color: var(--color-primary-dark);
  margin-bottom: 0.5rem;
  line-height: 1.35;
}

.channel-desc {
  font-size: 0.885rem;
  color: var(--color-text-muted);
  line-height: 1.6;
  margin: 0;
}

/* Estado da Candidatura */
.state-notice-section {
  padding: 3rem 0;
  background-color: #ffffff;
  border-top: 1px solid var(--color-border);
  border-bottom: 1px solid var(--color-border);
}

.state-card {
  max-width: 960px;
  margin: 0 auto;
}

.state-badge-row {
  margin-bottom: 0.85rem;
}

.state-title {
  font-family: var(--font-serif);
  font-size: 1.65rem;
  font-weight: 600;
  color: var(--color-primary-dark);
  margin-bottom: 0.65rem;
}

.state-text {
  font-size: 0.95rem;
  color: var(--color-text-muted);
  line-height: 1.65;
  margin-bottom: 2rem;
}

.disabled-request-box {
  background-color: var(--color-bg);
  border: 1px dashed var(--color-border);
  border-radius: var(--radius-xs);
  padding: 1.75rem;
  display: flex;
  flex-direction: column;
  gap: 1.25rem;
}

.box-note {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  font-family: var(--font-sans);
  font-size: 0.8125rem;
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
  background-color: #ffffff;
  border: 1px solid var(--color-border-subtle);
  border-radius: var(--radius-xs);
  padding: 0.85rem 1rem;
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
}

.preview-label {
  font-family: var(--font-sans);
  font-size: 0.72rem;
  text-transform: uppercase;
  letter-spacing: 0.04em;
  color: var(--color-text-light);
  font-weight: 700;
}

.preview-value {
  font-size: 0.885rem;
  color: var(--color-text-muted);
  font-style: italic;
}

.actions-row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 1rem;
}

/* Emergência */
.emergency-notice-section {
  padding: 4.5rem 0 2rem 0;
  background-color: var(--color-bg);
}

.emergency-alert-card {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
  background-color: #ffffff;
  border: 1px solid var(--color-gold-border);
  border-left: 4px solid var(--color-gold);
  border-radius: var(--radius-xs);
  padding: 2.25rem 2rem;
  max-width: 960px;
  margin: 0 auto;
}

@media (min-width: 768px) {
  .emergency-alert-card {
    flex-direction: row;
    align-items: flex-start;
  }
}

.alert-icon-box {
  color: var(--color-gold);
  flex-shrink: 0;
  margin-top: 0.25rem;
}

.alert-content {
  flex: 1;
}

.alert-heading {
  font-family: var(--font-serif);
  font-size: 1.35rem;
  font-weight: 600;
  color: var(--color-primary-dark);
  margin-bottom: 0.35rem;
}

.alert-desc {
  font-size: 0.925rem;
  color: var(--color-text-muted);
  line-height: 1.6;
  margin-bottom: 1.5rem;
}

.quick-contacts {
  display: flex;
  flex-wrap: wrap;
  gap: 1rem;
}

.contact-box {
  background-color: var(--color-bg);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-xs);
  padding: 0.65rem 1.25rem;
  display: flex;
  flex-direction: column;
  min-width: 160px;
}

.c-title {
  font-family: var(--font-sans);
  font-size: 0.72rem;
  text-transform: uppercase;
  letter-spacing: 0.04em;
  color: var(--color-text-light);
  font-weight: 700;
}

.c-val {
  font-family: var(--font-serif);
  font-size: 1.45rem;
  font-weight: 700;
  color: var(--color-primary-dark);
}
</style>
