<script setup lang="ts">
import { ref } from 'vue'
import {
  Church,
  Users,
  PhoneCall,
  ShieldCheck,
  Send,
  CheckCircle2,
  Heart,
  Clock,
  MessageCircle,
  ArrowRight
} from 'lucide-vue-next'

const form = ref({
  contactName: '',
  phone: '',
  relationship: 'Familiar próximo (filho/a, neto/a)',
  seniorLocation: 'Freguesia de Sermonde',
  notes: ''
})

const isSubmitted = ref(false)
const isSubmitting = ref(false)
const errorMessage = ref('')

const handleSubmit = () => {
  errorMessage.value = ''
  if (!form.value.contactName || !form.value.phone) {
    errorMessage.value = 'Por favor, indique pelo menos o seu nome e contacto telefónico.'
    return
  }

  isSubmitting.value = true
  setTimeout(() => {
    isSubmitting.value = false
    isSubmitted.value = true
  }, 450)
}

const resetForm = () => {
  form.value = {
    contactName: '',
    phone: '',
    relationship: 'Familiar próximo (filho/a, neto/a)',
    seniorLocation: 'Freguesia de Sermonde',
    notes: ''
  }
  isSubmitted.value = false
}
</script>

<template>
  <div class="support-page">
    <!-- Hero Caloroso e Dignificante -->
    <header class="support-hero">
      <div class="container hero-container">
        <div class="hero-chip">
          <Heart :size="15" class="chip-icon" />
          <span>Apoio Comunitário Gratuito · Paróquia de Sermonde</span>
        </div>

        <h1 class="hero-title">
          Estamos aqui para escutar, visitar e ajudar.
        </h1>

        <p class="hero-lead">
          Pedir apoio deve ser um ato simples e acolhedor. Se vive sozinho em Sermonde ou conhece um familiar ou vizinho que gostaria de receber uma visita de amizade ou apoio no telemóvel, conte connosco.
        </p>

        <div class="hero-tags">
          <div class="tag-pill">
            <ShieldCheck :size="14" class="pill-icon" />
            <span>100% Gratuito & Voluntário</span>
          </div>
          <div class="tag-pill">
            <Clock :size="14" class="pill-icon" />
            <span>Resposta em 48 Horas</span>
          </div>
          <div class="tag-pill">
            <Users :size="14" class="pill-icon" />
            <span>Total Confidencialidade</span>
          </div>
        </div>
      </div>
    </header>

    <!-- Split Section: Caminhos Presenciais (Esquerda) + Formulário Direto (Direita) -->
    <section class="support-split-section">
      <div class="container split-layout">
        <!-- Coluna Esquerda: Formas de Contacto Direto e Presencial -->
        <div class="contact-channels-col">
          <span class="sub-kicker">Canais de Proximidade</span>
          <h2 class="channels-heading">Prefere falar connosco pessoalmente ou por chamada?</h2>
          <p class="channels-lead">
            Sabemos que nem todos os mais velhos usam a internet. Por isso, a nossa presença está enraizada nos locais habituais da freguesia:
          </p>

          <div class="channels-stack">
            <!-- Canal 1: Na Paróquia -->
            <div class="channel-card">
              <div class="channel-icon-box church-box">
                <Church :size="20" />
              </div>
              <div class="channel-body">
                <h3 class="channel-name">Na Igreja de Sermonde</h3>
                <p class="channel-desc">
                  Pode falar diretamente com o pároco ou com os jovens voluntários após a celebração das missas de fim de semana ou no cartório paroquial.
                </p>
              </div>
            </div>

            <!-- Canal 2: Por Telefone -->
            <div class="channel-card">
              <div class="channel-icon-box phone-box">
                <PhoneCall :size="20" />
              </div>
              <div class="channel-body">
                <h3 class="channel-name">Contacto Telefónico Direto</h3>
                <p class="channel-desc">
                  Ligue para a linha da Paróquia de Sermonde ou envie uma mensagem no WhatsApp. Teremos todo o gosto em conversar com calma.
                </p>
              </div>
            </div>

            <!-- Canal 3: Vizinhos e Conferência Vicentina -->
            <div class="channel-card">
              <div class="channel-icon-box heart-box">
                <Heart :size="20" />
              </div>
              <div class="channel-body">
                <h3 class="channel-name">Sinalização por Vizinho ou Familiar</h3>
                <p class="channel-desc">
                  Se conhece uma pessoa idosa em Sermonde com poucos contactos familiares, pode sinalizar a situação com total discrição e carinho.
                </p>
              </div>
            </div>
          </div>
        </div>

        <!-- Coluna Direita: O Formulário de Sinalização -->
        <div class="form-col">
          <div class="form-card">
            <div class="form-card-top">
              <span class="form-kicker">Formulário Simples</span>
              <h3 class="form-card-title">Pedir Apoio ou Enviar Contacto</h3>
              <p class="form-card-desc">
                Preencha os campos abaixo. A equipa paroquial entrará em contacto para uma breve conversa prévia sem qualquer compromisso.
              </p>
            </div>

            <!-- Mensagem de Sucesso Acessível -->
            <div v-if="isSubmitted" class="success-box" role="alert">
              <div class="success-icon-box" aria-hidden="true">
                <CheckCircle2 :size="28" />
              </div>
              <div class="success-content">
                <h4 class="success-title">Pedido registado com carinho!</h4>
                <p class="success-text">
                  Muito obrigado, <strong>{{ form.contactName }}</strong>. Recebemos o seu contacto. A equipa coordenadora do EntreNós da Paróquia de Sermonde entrará em contacto através do número <strong>{{ form.phone }}</strong> nos próximos dois dias com discrição absoluta.
                </p>
                <button type="button" class="success-reset-btn" @click="resetForm">
                  <span>Submeter outro pedido ou retificar dados</span>
                  <ArrowRight :size="14" aria-hidden="true" />
                </button>
              </div>
            </div>

            <!-- Formulário Ativo -->
            <form v-else class="support-form" @submit.prevent="handleSubmit">
              <div v-if="errorMessage" class="error-alert" role="alert">
                {{ errorMessage }}
              </div>

              <div class="form-field">
                <label for="contactName" class="field-label">
                  O seu nome (ou da pessoa a contactar) <span class="req">*</span>
                </label>
                <input
                  id="contactName"
                  v-model="form.contactName"
                  type="text"
                  class="field-input"
                  placeholder="Ex: Ana Maria Pereira"
                  required
                />
              </div>

              <div class="form-grid-2">
                <div class="form-field">
                  <label for="phone" class="field-label">
                    Telefone de Contacto <span class="req">*</span>
                  </label>
                  <input
                    id="phone"
                    v-model="form.phone"
                    type="tel"
                    class="field-input"
                    placeholder="Ex: 910 000 000"
                    required
                  />
                </div>

                <div class="form-field">
                  <label for="relationship" class="field-label">
                    Relação com o idoso
                  </label>
                  <select id="relationship" v-model="form.relationship" class="field-input select-input">
                    <option value="O próprio idoso (preciso de apoio)">O próprio idoso (preciso de apoio)</option>
                    <option value="Familiar próximo (filho/a, neto/a)">Familiar próximo (filho/a, neto/a)</option>
                    <option value="Vizinho ou amigo">Vizinho ou amigo</option>
                    <option value="Membro da comunidade paroquial">Membro da comunidade paroquial</option>
                  </select>
                </div>
              </div>

              <div class="form-field">
                <label for="seniorLocation" class="field-label">
                  Localização aproximada em Sermonde
                </label>
                <input
                  id="seniorLocation"
                  v-model="form.seniorLocation"
                  type="text"
                  class="field-input"
                  placeholder="Ex: Próximo da Igreja / Lugar do Monte"
                />
              </div>

              <div class="form-field">
                <label for="notes" class="field-label">
                  Como podemos ajudar melhor? <span class="opt">(Opcional)</span>
                </label>
                <textarea
                  id="notes"
                  v-model="form.notes"
                  rows="3"
                  class="field-input textarea-input"
                  placeholder="Ex: Gostaria de ter companhia aos sábados para conversar ou aprender a ver fotografias no telemóvel..."
                ></textarea>
              </div>

              <div class="form-footer-action">
                <button
                  type="submit"
                  class="submit-pill"
                  :disabled="isSubmitting"
                >
                  <Send :size="15" aria-hidden="true" />
                  <span>{{ isSubmitting ? 'A registar pedido...' : 'Enviar Pedido de Apoio' }}</span>
                </button>

                <div class="form-safety-badge">
                  <ShieldCheck :size="14" class="safety-icon" />
                  <span>Iniciativa sem fins lucrativos da Paróquia de Sermonde.</span>
                </div>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped>
.support-page {
  background-color: #ffffff;
  color: #1e293b;
  min-height: 100vh;
}

.container {
  max-width: 1140px;
  margin: 0 auto;
  padding: 0 1.5rem;
}

/* ==========================================================================
   Hero
   ========================================================================== */
.support-hero {
  padding: 4rem 0 3.5rem 0;
  background: linear-gradient(180deg, #fbfbfe 0%, #fdf4ff 100%);
  border-bottom: 1px solid #e2e8f0;
}

.hero-chip {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  background-color: rgba(192, 38, 211, 0.08);
  border: 1px solid rgba(192, 38, 211, 0.2);
  color: #a21caf;
  font-size: 0.8125rem;
  font-weight: 700;
  padding: 0.3rem 0.85rem;
  border-radius: 9999px;
  margin-bottom: 1.25rem;
}

.chip-icon {
  color: #c026d3;
}

.hero-title {
  font-size: clamp(2rem, 3.8vw, 3.1rem);
  font-weight: 800;
  color: #0f172a;
  letter-spacing: -0.03em;
  line-height: 1.18;
  max-width: 820px;
  margin: 0 0 1.15rem 0;
}

.hero-lead {
  font-size: 1.125rem;
  line-height: 1.68;
  color: #475569;
  max-width: 720px;
  margin: 0 0 2rem 0;
}

.hero-lead strong {
  color: #0f172a;
  font-weight: 700;
}

.hero-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
}

.tag-pill {
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
  padding: 0.45rem 0.95rem;
  background-color: #ffffff;
  border: 1px solid #e2e8f0;
  border-radius: 9999px;
  font-size: 0.85rem;
  font-weight: 600;
  color: #334155;
  box-shadow: 0 1px 2px rgba(15, 23, 42, 0.04);
}

.pill-icon {
  color: #c026d3;
}

/* ==========================================================================
   Split Layout: Canais (Esquerda) + Formulário (Direita)
   ========================================================================== */
.support-split-section {
  padding: 5rem 0;
  background-color: #fbfbfe;
}

.split-layout {
  display: grid;
  grid-template-columns: 1fr;
  gap: 3rem;
  align-items: start;
}

@media (min-width: 960px) {
  .split-layout {
    grid-template-columns: 1fr 1.2fr;
    gap: 3.5rem;
  }
}

.sub-kicker {
  display: inline-block;
  font-size: 0.75rem;
  font-weight: 800;
  text-transform: uppercase;
  letter-spacing: 0.1em;
  color: #7c3aed;
  margin-bottom: 0.5rem;
}

.channels-heading {
  font-size: clamp(1.5rem, 2.3vw, 2.1rem);
  font-weight: 800;
  color: #0f172a;
  letter-spacing: -0.02em;
  margin: 0.35rem 0 0.85rem 0;
  line-height: 1.25;
}

.channels-lead {
  font-size: 0.95rem;
  line-height: 1.6;
  color: #64748b;
  margin: 0 0 2rem 0;
}

.channels-stack {
  display: flex;
  flex-direction: column;
  gap: 1.25rem;
}

.channel-card {
  background-color: #ffffff;
  border: 1px solid #e2e8f0;
  border-radius: 1.15rem;
  padding: 1.5rem;
  display: flex;
  align-items: flex-start;
  gap: 1.15rem;
  box-shadow: 0 2px 8px rgba(15, 23, 42, 0.04);
  transition: transform 0.2s ease;
}

.channel-card:hover {
  transform: translateX(4px);
}

.channel-icon-box {
  width: 44px;
  height: 44px;
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.church-box {
  background-color: #f5f3ff;
  color: #7c3aed;
}

.phone-box {
  background-color: #ecfdf5;
  color: #059669;
}

.heart-box {
  background-color: #fdf4ff;
  color: #c026d3;
}

.channel-name {
  font-size: 1.05rem;
  font-weight: 800;
  color: #0f172a;
  margin: 0 0 0.35rem 0;
}

.channel-desc {
  font-size: 0.875rem;
  line-height: 1.55;
  color: #64748b;
  margin: 0;
}

/* Form Col */
.form-card {
  background-color: #ffffff;
  border: 1px solid #e2e8f0;
  border-radius: 1.5rem;
  padding: 2.25rem;
  box-shadow: 0 12px 36px -8px rgba(15, 23, 42, 0.08);
}

.form-card-top {
  margin-bottom: 1.75rem;
  padding-bottom: 1.25rem;
  border-bottom: 1px solid #f1f5f9;
}

.form-kicker {
  display: inline-block;
  font-size: 0.75rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: #7c3aed;
  margin-bottom: 0.35rem;
}

.form-card-title {
  font-size: 1.4rem;
  font-weight: 800;
  color: #0f172a;
  margin: 0 0 0.35rem 0;
}

.form-card-desc {
  font-size: 0.875rem;
  color: #64748b;
  margin: 0;
  line-height: 1.5;
}

.support-form {
  display: flex;
  flex-direction: column;
  gap: 1.2rem;
}

.form-grid-2 {
  display: grid;
  grid-template-columns: 1fr;
  gap: 1.15rem;
}

@media (min-width: 580px) {
  .form-grid-2 {
    grid-template-columns: 1fr 1fr;
  }
}

.form-field {
  display: flex;
  flex-direction: column;
  gap: 0.4rem;
}

.field-label {
  font-size: 0.8125rem;
  font-weight: 700;
  color: #334155;
}

.req {
  color: #e11d48;
}

.opt {
  font-size: 0.75rem;
  font-weight: 500;
  color: #94a3b8;
}

.field-input {
  width: 100%;
  padding: 0.65rem 0.85rem;
  border-radius: 0.65rem;
  border: 1px solid #cbd5e1;
  background-color: #ffffff;
  color: #0f172a;
  font-size: 0.875rem;
  outline: none;
  transition: border-color 0.15s ease, box-shadow 0.15s ease;
}

.field-input:focus {
  border-color: #7c3aed;
  box-shadow: 0 0 0 3px rgba(124, 58, 237, 0.12);
}

.textarea-input {
  resize: vertical;
  min-height: 80px;
}

.form-footer-action {
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
  margin-top: 0.5rem;
}

.submit-pill {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.55rem;
  padding: 0.8rem 1.5rem;
  border-radius: 9999px;
  background-color: #7c3aed;
  color: #ffffff;
  font-size: 0.9rem;
  font-weight: 700;
  border: none;
  cursor: pointer;
  box-shadow: 0 4px 14px rgba(124, 58, 237, 0.25);
  transition: all 0.2s ease;
}

.submit-pill:hover:not(:disabled) {
  background-color: #6d28d9;
  transform: translateY(-1px);
}

.submit-pill:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

.form-safety-badge {
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  font-size: 0.75rem;
  color: #64748b;
}

.safety-icon {
  color: #10b981;
}

.error-alert {
  padding: 0.75rem 1rem;
  border-radius: 0.5rem;
  background-color: #fef2f2;
  border: 1px solid #fecaca;
  color: #b91c1c;
  font-size: 0.85rem;
  font-weight: 600;
}

/* Sucesso */
.success-box {
  display: flex;
  align-items: flex-start;
  gap: 1.25rem;
  padding: 1.5rem;
  border-radius: 1rem;
  background-color: #f0fdf4;
  border: 1px solid #bbf7d0;
}

.success-icon-box {
  color: #16a34a;
  flex-shrink: 0;
}

.success-title {
  font-size: 1.15rem;
  font-weight: 800;
  color: #15803d;
  margin: 0 0 0.5rem 0;
}

.success-text {
  font-size: 0.875rem;
  line-height: 1.6;
  color: #166534;
  margin: 0 0 1.25rem 0;
}

.success-reset-btn {
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  background: none;
  border: none;
  padding: 0;
  color: #15803d;
  font-size: 0.8125rem;
  font-weight: 700;
  text-decoration: underline;
  cursor: pointer;
}
</style>
