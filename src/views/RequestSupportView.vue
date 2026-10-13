<script setup lang="ts">
import { ref } from 'vue'
import SectionTitle from '@/components/SectionTitle.vue'
import {
  Church,
  Users,
  Building2,
  PhoneCall,
  ShieldCheck,
  Send,
  CheckCircle2,
  ShieldAlert,
  ArrowRight
} from 'lucide-vue-next'

const channels = [
  {
    icon: Church,
    title: 'Atendimento Paroquial de Sermonde',
    desc: 'Basta dirigir-se ao cartório paroquial ou falar com o pároco e voluntários após as celebrações comunitárias.'
  },
  {
    icon: Users,
    title: 'Sinalização por Familiares ou Vizinhos',
    desc: 'Filhos, netos ou vizinhos que conheçam uma pessoa idosa isolada podem dar a conhecer a situação à paróquia com discrição.'
  },
  {
    icon: Building2,
    title: 'Entidades Sociais e Vicentinas',
    desc: 'Articulação direta com a Ação Social local e a Conferência Vicentina que já acompanham famílias em Sermonde.'
  },
  {
    icon: PhoneCall,
    title: 'Contacto Telefónico Direto',
    desc: 'Linha paroquial para esclarecer dúvidas e agendar uma primeira visita de acolhimento sem qualquer compromisso.'
  }
]

// Formulário de Pedido / Sinalização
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
    errorMessage.value = 'Por favor, preenche o teu nome e número de telefone.'
    return
  }

  isSubmitting.value = true
  setTimeout(() => {
    isSubmitting.value = false
    isSubmitted.value = true
  }, 500)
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
  <div class="request-support-page">
    <!-- Hero Editorial Minimalista (2026) -->
    <section class="page-hero">
      <div class="container hero-container">
        <div class="hero-badge">
          <span class="badge-dot"></span>
          <span>Apoio Comunitário · Paróquia de Sermonde</span>
        </div>

        <h1 class="page-title">
          Como solicitar apoio ou sinalizar um idoso
        </h1>
        <p class="page-intro">
          Pedir apoio deve ser um processo simples, digno e sem burocracias. Privilegiamos a conversa direta, a discrição e a proximidade humana na nossa freguesia.
        </p>
      </div>
    </section>

    <!-- Canais de Proximidade (Cards Minimalistas 21st.dev) -->
    <section class="channels-section">
      <div class="container">
        <SectionTitle
          kicker="Canais de Proximidade"
          title="Onde e como entrar em contacto"
          subtitle="Para respeitar a comodidade e o ritmo dos mais velhos, oferecemos várias formas acessíveis de solicitar apoio."
        />

        <div class="channels-grid">
          <article
            v-for="item in channels"
            :key="item.title"
            class="channel-card"
          >
            <div class="channel-card-body">
              <div class="channel-icon-box">
                <component :is="item.icon" :size="20" class="channel-icon" aria-hidden="true" />
              </div>
              <h3 class="channel-title">{{ item.title }}</h3>
              <p class="channel-desc">{{ item.desc }}</p>
            </div>
          </article>
        </div>
      </div>
    </section>

    <!-- Formulário Rápido de Sinalização (Card Estilo shadcn/ui) -->
    <section class="request-form-section">
      <div class="container">
        <div class="form-wrapper">
          <div class="form-header">
            <span class="form-badge">Sinalização Direta</span>
            <h2 class="form-title">Pedir Apoio ou Enviar Contacto</h2>
            <p class="form-desc">
              A equipa responsável da Paróquia de Sermonde entrará em contacto direto para uma conversa acolhedora e confidencial.
            </p>
          </div>

          <!-- Confirmação de Envio (Minimalista) -->
          <div v-if="isSubmitted" class="success-box" role="alert">
            <div class="success-icon-box" aria-hidden="true">
              <CheckCircle2 :size="24" />
            </div>
            <div class="success-content">
              <h3 class="success-title">Contacto registado com sucesso!</h3>
              <p class="success-text">
                Obrigado, <strong>{{ form.contactName }}</strong>. Recebemos o teu pedido de apoio. Na fase de projeto-piloto do <em>"Atreve-te a Sonhar!"</em>, a equipa paroquial entrará em contacto através do número <strong>{{ form.phone }}</strong> com total confidencialidade.
              </p>
              <button type="button" class="btn success-reset-btn" @click="resetForm">
                <span>Enviar outro pedido de contacto</span>
                <ArrowRight :size="14" aria-hidden="true" />
              </button>
            </div>
          </div>

          <!-- Formulário Ativo -->
          <form v-else class="request-form" @submit.prevent="handleSubmit">
            <div v-if="errorMessage" class="error-alert" role="alert">
              {{ errorMessage }}
            </div>

            <div class="form-row-2">
              <div class="form-group">
                <label for="contactName" class="form-label">
                  O teu Nome (Contacto) <span class="req">*</span>
                </label>
                <input
                  id="contactName"
                  v-model="form.contactName"
                  type="text"
                  class="form-control"
                  placeholder="Ex: António Silva"
                  required
                />
              </div>

              <div class="form-group">
                <label for="phone" class="form-label">
                  Telefone / WhatsApp <span class="req">*</span>
                </label>
                <input
                  id="phone"
                  v-model="form.phone"
                  type="tel"
                  class="form-control"
                  placeholder="Ex: 912 345 678"
                  required
                />
              </div>
            </div>

            <div class="form-row-2">
              <div class="form-group">
                <label for="relationship" class="form-label">
                  Quem solicita o apoio?
                </label>
                <div class="select-wrapper">
                  <select id="relationship" v-model="form.relationship" class="form-control select-control">
                    <option value="O próprio idoso">O próprio idoso</option>
                    <option value="Familiar próximo (filho/a, neto/a)">Familiar próximo (filho/a, neto/a)</option>
                    <option value="Vizinho ou amigo em Sermonde">Vizinho ou amigo em Sermonde</option>
                    <option value="Comunidade Paroquial / Vicentina">Comunidade Paroquial / Vicentina</option>
                  </select>
                </div>
              </div>

              <div class="form-group">
                <label for="seniorLocation" class="form-label">
                  Zona / Freguesia
                </label>
                <input
                  id="seniorLocation"
                  v-model="form.seniorLocation"
                  type="text"
                  class="form-control"
                  placeholder="Ex: Sermonde (Centro / Igreja)"
                />
              </div>
            </div>

            <div class="form-group">
              <label for="notes" class="form-label">
                Resumo da necessidade <span class="optional-tag">(Opcional)</span>
              </label>
              <textarea
                id="notes"
                v-model="form.notes"
                rows="3"
                class="form-control textarea"
                placeholder="Ex: Gostaria que alguém visitasse a minha mãe para conversar e ajudar a fazer videochamadas..."
              ></textarea>
            </div>

            <div class="form-footer">
              <button
                type="submit"
                class="submit-pill-btn"
                :disabled="isSubmitting"
              >
                <Send :size="15" aria-hidden="true" />
                <span>{{ isSubmitting ? 'A enviar...' : 'Solicitar Apoio Paroquial' }}</span>
              </button>

              <span class="privacy-note">
                <ShieldCheck :size="14" class="privacy-icon" />
                <span>Dados protegidos com estrita confidencialidade paroquial.</span>
              </span>
            </div>
          </form>
        </div>
      </div>
    </section>

    <!-- O Que Acontece a Seguir (Minimalista) -->
    <section class="next-steps-section">
      <div class="container">
        <div class="next-steps-box">
          <div class="next-header">
            <span class="next-badge">Garantias do Processo</span>
            <h2 class="next-title">O que acontece após o pedido de apoio?</h2>
          </div>

          <div class="steps-grid">
            <div class="step-card">
              <div class="step-num">01</div>
              <div class="step-info">
                <h3 class="step-name">Conversa Inicial de Acolhimento</h3>
                <p class="step-desc">Um responsável adulto da paróquia contacta a pessoa ou familiar para compreender com carinho o tipo de apoio desejado.</p>
              </div>
            </div>

            <div class="step-card">
              <div class="step-num">02</div>
              <div class="step-info">
                <h3 class="step-name">Apresentação Formal da Dupla</h3>
                <p class="step-desc">Dois jovens voluntários preparados são apresentados num primeiro encontro breve, acompanhados por um adulto de referência.</p>
              </div>
            </div>

            <div class="step-card">
              <div class="step-num">03</div>
              <div class="step-info">
                <h3 class="step-name">Visitas ou Contactos Acordados</h3>
                <p class="step-desc">Combinam-se os dias e horários que forem mais convenientes para o sénior e para a família, com total flexibilidade.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Aviso de Emergência Médico/Social (Pílulas Rápidas) -->
    <section class="emergency-section">
      <div class="container">
        <div class="emergency-callout">
          <div class="emergency-header-row">
            <div class="alert-icon-box" aria-hidden="true">
              <ShieldAlert :size="22" />
            </div>
            <div>
              <h3 class="emergency-heading">Em caso de emergência médica ou social</h3>
              <p class="emergency-desc">
                O EntreNós é um projeto de voluntariado relacional e inclusão digital. Não substitui serviços de saúde, apoio domiciliário profissional nem emergência médica. Em situações urgentes, contacte de imediato:
              </p>
            </div>
          </div>

          <div class="emergency-badges">
            <a href="tel:112" class="emergency-pill pill-red">
              <span class="pill-number">112</span>
              <span>Emergência Nacional</span>
            </a>
            <a href="tel:808242424" class="emergency-pill pill-blue">
              <span class="pill-number">808 24 24 24</span>
              <span>Linha SNS 24</span>
            </a>
            <a href="tel:144" class="emergency-pill pill-purple">
              <span class="pill-number">144</span>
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
.request-support-page {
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

/* ==========================================================================
   Canais de Contacto (Cards Minimalistas 21st.dev)
   ========================================================================== */
.channels-section {
  padding: 5rem 0;
  border-bottom: 1px solid var(--color-border);
}

.channels-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 1.25rem;
  margin-top: 2.5rem;
}

@media (min-width: 640px) {
  .channels-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (min-width: 1024px) {
  .channels-grid {
    grid-template-columns: repeat(4, 1fr);
  }
}

.channel-card {
  position: relative;
  background-color: rgba(255, 255, 255, 0.92);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  border: 1px solid var(--color-border);
  border-radius: 1.25rem;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  box-shadow: 0 2px 10px rgba(15, 23, 42, 0.03);
  transition: transform 0.25s cubic-bezier(0.16, 1, 0.3, 1),
              box-shadow 0.25s cubic-bezier(0.16, 1, 0.3, 1),
              border-color 0.2s ease;
}

.channel-card:hover {
  transform: translateY(-3px);
  border-color: var(--color-brand-border);
  box-shadow: 0 12px 28px -6px rgba(76, 29, 149, 0.08);
}

.channel-card-body {
  padding: 1.75rem 1.5rem;
  display: flex;
  flex-direction: column;
  flex-grow: 1;
}

.channel-icon-box {
  width: 42px;
  height: 42px;
  border-radius: 12px;
  background-color: var(--color-brand-subtle);
  border: 1px solid var(--color-brand-border);
  color: var(--color-brand);
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 1.25rem;
  flex-shrink: 0;
}

.channel-title {
  font-size: 1.05rem;
  font-weight: 700;
  color: var(--color-text);
  margin: 0 0 0.5rem 0;
  line-height: 1.35;
}

.channel-desc {
  font-size: 0.875rem;
  color: var(--color-text-muted);
  line-height: 1.6;
  margin: 0;
}

/* ==========================================================================
   Formulário de Pedido (Card Estilo shadcn/ui Minimalista)
   ========================================================================== */
.request-form-section {
  padding: 5.5rem 0;
  border-bottom: 1px solid var(--color-border);
}

.form-wrapper {
  max-width: 780px;
  margin: 0 auto;
  background-color: rgba(255, 255, 255, 0.95);
  backdrop-filter: blur(16px);
  -webkit-backdrop-filter: blur(16px);
  border: 1px solid var(--color-border);
  border-radius: 1.75rem;
  padding: 2.25rem 1.75rem;
  box-shadow: 0 20px 40px -15px rgba(15, 23, 42, 0.06),
              0 0 1px 1px rgba(15, 23, 42, 0.02);
}

@media (min-width: 640px) {
  .form-wrapper {
    padding: 3rem 2.75rem;
  }
}

.form-header {
  margin-bottom: 2rem;
}

.form-badge {
  display: inline-block;
  font-size: 0.75rem;
  font-weight: 800;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: var(--color-brand);
  background-color: var(--color-brand-subtle);
  border: 1px solid var(--color-brand-border);
  padding: 0.22rem 0.65rem;
  border-radius: 9999px;
  margin-bottom: 0.75rem;
}

.form-title {
  font-size: 1.75rem;
  font-weight: 800;
  color: var(--color-text);
  letter-spacing: -0.02em;
  margin: 0 0 0.5rem 0;
  line-height: 1.25;
}

.form-desc {
  font-size: 0.95rem;
  color: var(--color-text-muted);
  line-height: 1.6;
  margin: 0;
}

.request-form {
  display: flex;
  flex-direction: column;
  gap: 1.35rem;
}

.error-alert {
  padding: 0.75rem 1rem;
  background-color: #fef2f2;
  border: 1px solid #fecaca;
  color: #b91c1c;
  font-size: 0.875rem;
  border-radius: 0.75rem;
}

.form-row-2 {
  display: grid;
  grid-template-columns: 1fr;
  gap: 1.25rem;
}

@media (min-width: 640px) {
  .form-row-2 {
    grid-template-columns: 1fr 1fr;
  }
}

.form-group {
  display: flex;
  flex-direction: column;
  gap: 0.45rem;
}

.form-label {
  font-size: 0.875rem;
  font-weight: 600;
  color: var(--color-text);
}

.req {
  color: #ef4444;
}

.optional-tag {
  font-size: 0.75rem;
  font-weight: 500;
  color: var(--color-text-muted);
}

.form-control {
  width: 100%;
  padding: 0.7rem 0.95rem;
  border: 1px solid #cbd5e1;
  border-radius: 0.75rem;
  font-family: inherit;
  font-size: 0.9375rem;
  color: var(--color-text);
  background-color: #ffffff;
  transition: all 0.2s cubic-bezier(0.16, 1, 0.3, 1);
  box-sizing: border-box;
}

.form-control:focus {
  border-color: var(--color-brand);
  outline: none;
  box-shadow: 0 0 0 3px rgba(76, 29, 149, 0.12);
}

.select-control {
  cursor: pointer;
}

.textarea {
  resize: vertical;
  min-height: 88px;
}

.form-footer {
  display: flex;
  flex-direction: column;
  gap: 1rem;
  margin-top: 0.75rem;
  align-items: flex-start;
}

@media (min-width: 640px) {
  .form-footer {
    flex-direction: row;
    align-items: center;
    justify-content: space-between;
  }
}

.submit-pill-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.55rem;
  padding: 0.75rem 1.6rem;
  border-radius: 9999px;
  background-color: var(--color-brand);
  color: #ffffff;
  font-family: var(--font-sans);
  font-size: 0.9375rem;
  font-weight: 700;
  border: none;
  cursor: pointer;
  box-shadow: 0 4px 14px rgba(76, 29, 149, 0.25);
  transition: all 0.2s cubic-bezier(0.16, 1, 0.3, 1);
}

.submit-pill-btn:hover:not(:disabled) {
  background-color: var(--color-brand-dark);
  transform: translateY(-1px);
  box-shadow: 0 6px 20px rgba(76, 29, 149, 0.35);
}

.submit-pill-btn:disabled {
  opacity: 0.7;
  cursor: not-allowed;
}

.privacy-note {
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  font-size: 0.8125rem;
  color: var(--color-text-muted);
}

.privacy-icon {
  color: #10b981;
  flex-shrink: 0;
}

/* Sucesso Minimalista */
.success-box {
  display: flex;
  gap: 1.25rem;
  align-items: flex-start;
  padding: 1.75rem;
  background-color: #f0fdf4;
  border: 1px solid #bbf7d0;
  border-radius: 1.25rem;
}

.success-icon-box {
  width: 44px;
  height: 44px;
  border-radius: 50%;
  background-color: #dcfce7;
  color: #16a34a;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.success-title {
  font-size: 1.15rem;
  font-weight: 700;
  color: #166534;
  margin: 0 0 0.4rem 0;
}

.success-text {
  font-size: 0.9rem;
  color: #15803d;
  line-height: 1.6;
  margin: 0 0 1rem 0;
}

.success-reset-btn {
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
  font-size: 0.875rem;
  font-weight: 600;
  color: #166534;
  background-color: #ffffff;
  border: 1px solid #86efac;
  padding: 0.5rem 1rem;
  border-radius: 9999px;
  cursor: pointer;
  transition: all 0.15s ease;
}

.success-reset-btn:hover {
  background-color: #f0fdf4;
}

/* ==========================================================================
   Passos do Processo (Grid 2026 com Numeração Tabular)
   ========================================================================== */
.next-steps-section {
  padding: 5rem 0;
  border-bottom: 1px solid var(--color-border);
}

.next-steps-box {
  display: flex;
  flex-direction: column;
  gap: 2.5rem;
}

.next-header {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.next-badge {
  font-size: 0.75rem;
  font-weight: 800;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: var(--color-brand);
}

.next-title {
  font-size: 1.85rem;
  font-weight: 800;
  color: var(--color-text);
  letter-spacing: -0.02em;
  margin: 0;
}

.steps-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 1.5rem;
}

@media (min-width: 768px) {
  .steps-grid {
    grid-template-columns: repeat(3, 1fr);
  }
}

.step-card {
  background-color: rgba(255, 255, 255, 0.9);
  backdrop-filter: blur(10px);
  border: 1px solid var(--color-border);
  border-radius: 1.25rem;
  padding: 1.75rem 1.5rem;
  display: flex;
  flex-direction: column;
  gap: 1rem;
  transition: transform 0.2s ease, border-color 0.2s ease;
}

.step-card:hover {
  transform: translateY(-2px);
  border-color: var(--color-brand-border);
}

.step-num {
  font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
  font-size: 1.25rem;
  font-weight: 800;
  color: var(--color-brand);
  background-color: var(--color-brand-subtle);
  width: 44px;
  height: 44px;
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  border: 1px solid var(--color-brand-border);
}

.step-name {
  font-size: 1.05rem;
  font-weight: 700;
  color: var(--color-text);
  margin: 0 0 0.4rem 0;
  line-height: 1.3;
}

.step-desc {
  font-size: 0.875rem;
  color: var(--color-text-muted);
  line-height: 1.6;
  margin: 0;
}

/* ==========================================================================
   Avisos de Emergência (Pílulas Diretas de Ação)
   ========================================================================== */
.emergency-section {
  padding: 4.5rem 0 5.5rem 0;
}

.emergency-callout {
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
  .emergency-callout {
    padding: 2.25rem 2.5rem;
  }
}

.emergency-header-row {
  display: flex;
  gap: 1.25rem;
  align-items: flex-start;
}

.alert-icon-box {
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

.emergency-heading {
  font-size: 1.15rem;
  font-weight: 700;
  color: var(--color-text);
  margin: 0 0 0.35rem 0;
}

.emergency-desc {
  font-size: 0.875rem;
  color: var(--color-text-muted);
  line-height: 1.6;
  margin: 0;
}

.emergency-badges {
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

.pill-number {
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
