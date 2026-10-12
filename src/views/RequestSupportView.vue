<script setup lang="ts">
import { ref } from 'vue'
import { RouterLink } from 'vue-router'
import SectionTitle from '@/components/SectionTitle.vue'
import {
  Church,
  Users,
  Building2,
  PhoneCall,
  AlertTriangle,
  ShieldCheck,
  CheckCircle2,
  HeartHandshake,
  Send,
  Sparkles,
  ShieldAlert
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
    desc: 'Linha telefónica paroquial para esclarecer dúvidas e agendar uma primeira visita de apresentação sem compromisso.'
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
  }, 600)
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
    <!-- Cabeçalho da Página -->
    <section class="page-hero">
      <div class="container">
        <div class="hero-badge">
          <HeartHandshake :size="14" class="badge-icon" />
          <span>Apoio Comunitário · Sermonde</span>
        </div>

        <h1 class="page-title">Como solicitar apoio ou sinalizar um idoso</h1>
        <p class="page-intro">
          Pedir apoio deve ser um processo simples, digno e sem burocracias. Privilegiamos a conversa direta, o respeito e a proximidade humana na nossa paróquia.
        </p>
      </div>
    </section>

    <!-- Canais de Proximidade -->
    <section class="channels-section">
      <div class="container">
        <SectionTitle
          kicker="Canais de Proximidade"
          title="Onde e como entrar em contacto"
          subtitle="Para respeitar a privacidade e a comodidade dos mais velhos, oferecemos várias formas de pedir apoio."
        />

        <div class="channels-grid">
          <article
            v-for="item in channels"
            :key="item.title"
            class="channel-card"
          >
            <div class="card-accent-line" aria-hidden="true"></div>

            <div class="channel-card-body">
              <div class="channel-icon-box">
                <component :is="item.icon" :size="22" class="channel-icon" aria-hidden="true" />
              </div>
              <h3 class="channel-title">{{ item.title }}</h3>
              <p class="channel-desc">{{ item.desc }}</p>
            </div>
          </article>
        </div>
      </div>
    </section>

    <!-- Formulário Rápido de Sinalização -->
    <section class="request-form-section">
      <div class="container">
        <div class="form-wrapper">
          <div class="form-header">
            <span class="form-badge">Sinalização Direta</span>
            <h2 class="form-title">Pedir Apoio ou Enviar Contacto</h2>
            <p class="form-desc">
              A equipa de adultos responsáveis da Paróquia de Sermonde entrará em contacto direto para uma conversa acolhedora e sem compromisso.
            </p>
          </div>

          <!-- Confirmação de Envio Acessível -->
          <div v-if="isSubmitted" class="success-box" role="alert">
            <div class="success-icon-box" aria-hidden="true">
              <Sparkles :size="26" />
            </div>
            <div class="success-content">
              <h3 class="success-title">Contacto registado com sucesso!</h3>
              <p class="success-text">
                Obrigado, <strong>{{ form.contactName }}</strong>. Recebemos o teu pedido de apoio. Na fase de projeto-piloto do <em>"Atreve-te a Sonhar!"</em>, a equipa paroquial entrará em contacto através do número <strong>{{ form.phone }}</strong> com total confidencialidade.
              </p>
              <button type="button" class="btn btn-secondary success-reset-btn" @click="resetForm">
                Enviar outro pedido de contacto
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
                <select id="relationship" v-model="form.relationship" class="form-control select-control">
                  <option value="O próprio idoso">O próprio idoso</option>
                  <option value="Familiar próximo (filho/a, neto/a)">Familiar próximo (filho/a, neto/a)</option>
                  <option value="Vizinho ou amigo em Sermonde">Vizinho ou amigo em Sermonde</option>
                  <option value="Comunidade Paroquial / Vicentina">Comunidade Paroquial / Vicentina</option>
                </select>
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
                Resumo da necessidade (Opcional)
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
                class="btn btn-primary submit-btn"
                :disabled="isSubmitting"
              >
                <Send :size="16" aria-hidden="true" />
                <span>{{ isSubmitting ? 'A enviar...' : 'Solicitar Apoio Paroquial' }}</span>
              </button>
              <span class="privacy-note">
                <ShieldCheck :size="15" /> Dados protegidos sob rigorosa confidencialidade.
              </span>
            </div>
          </form>
        </div>
      </div>
    </section>

    <!-- O que acontece a seguir -->
    <section class="next-steps-section">
      <div class="container">
        <div class="next-steps-box">
          <div class="next-header">
            <span class="next-badge">Garantias do Processo</span>
            <h2 class="next-title">O que acontece após o pedido de apoio?</h2>
          </div>

          <div class="steps-list">
            <div class="step-card">
              <div class="step-number">1</div>
              <div class="step-info">
                <strong>Conversa Inicial de Acolhimento</strong>
                <p>Um responsável adulto da paróquia contacta a pessoa ou o familiar para compreender com carinho e detalhe o tipo de apoio desejado.</p>
              </div>
            </div>

            <div class="step-card">
              <div class="step-number">2</div>
              <div class="step-info">
                <strong>Apresentação Formal da Dupla</strong>
                <p>Dois voluntários jovens preparados são apresentados formalmente num primeiro encontro breve, acompanhados por um adulto de referência.</p>
              </div>
            </div>

            <div class="step-card">
              <div class="step-number">3</div>
              <div class="step-info">
                <strong>Visitas ou Contactos Acordados</strong>
                <p>Combinam-se os dias e horários que forem mais convenientes para o idoso e para a família, mantendo total flexibilidade.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Aviso de Emergência -->
    <section class="emergency-section">
      <div class="container">
        <div class="emergency-callout">
          <div class="emergency-header-row">
            <div class="alert-icon-box" aria-hidden="true">
              <ShieldAlert :size="24" />
            </div>
            <div>
              <h3 class="emergency-heading">Em caso de emergência médica ou social</h3>
              <p class="emergency-desc">
                O EntreNós é um projeto de voluntariado relacional e inclusão digital. Não substitui os serviços de saúde, apoio domiciliário profissional nem emergência. Em situações urgentes, contacte de imediato:
              </p>
            </div>
          </div>

          <div class="emergency-badges">
            <a href="tel:112" class="emergency-pill pill-red">
              <strong>112</strong> — Emergência Nacional
            </a>
            <a href="tel:808242424" class="emergency-pill pill-blue">
              <strong>808 24 24 24</strong> — Linha SNS 24
            </a>
            <a href="tel:144" class="emergency-pill pill-purple">
              <strong>144</strong> — Emergência Social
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
.request-support-page {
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
  background-color: #f3e8ff;
  color: #6b21a8;
  font-size: 0.8125rem;
  font-weight: 700;
  padding: 0.35rem 0.85rem;
  border-radius: 9999px;
  border: 1px solid #e9d5ff;
  margin-bottom: 1.25rem;
}

.badge-icon {
  color: #7c3aed;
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
   Canaes de Contacto
   ========================================================================== */
.channels-section {
  padding: 4.5rem 0;
  border-bottom: 1px solid #e7e5e4;
}

.channels-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 1.5rem;
  margin-top: 2.75rem;
}

@media (min-width: 640px) {
  .channels-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (min-width: 1024px) {
  .channels-grid {
    grid-template-columns: repeat(4, 1fr);
    gap: 1.25rem;
  }
}

.channel-card {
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

.channel-card:hover {
  transform: translateY(-4px);
  border-color: #ddd6fe;
  box-shadow: 0 12px 24px -6px rgba(124, 58, 237, 0.12);
}

.card-accent-line {
  height: 4px;
  width: 100%;
  background: linear-gradient(90deg, #7c3aed 0%, #c084fc 100%);
}

.channel-card-body {
  padding: 1.75rem 1.5rem;
  display: flex;
  flex-direction: column;
  flex-grow: 1;
}

.channel-icon-box {
  width: 44px;
  height: 44px;
  border-radius: 12px;
  background-color: #f5f3ff;
  border: 1px solid #ede9fe;
  color: #7c3aed;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 1.25rem;
  flex-shrink: 0;
}

.channel-title {
  font-size: 1.125rem;
  font-weight: 700;
  color: #1c1917;
  margin: 0 0 0.5rem 0;
  line-height: 1.3;
}

.channel-desc {
  font-size: 0.9rem;
  color: #57534e;
  line-height: 1.6;
  margin: 0;
}

/* ==========================================================================
   Formulário de Pedido
   ========================================================================== */
.request-form-section {
  padding: 4.5rem 0;
  background-color: #ffffff;
  border-bottom: 1px solid #e7e5e4;
}

.form-wrapper {
  max-width: 820px;
  margin: 0 auto;
  background-color: #fafaf9;
  border: 1px solid #e7e5e4;
  border-radius: 28px;
  padding: 2.5rem 2rem;
}

@media (min-width: 640px) {
  .form-wrapper {
    padding: 3rem 2.5rem;
  }
}

.form-header {
  margin-bottom: 2rem;
}

.form-badge {
  display: inline-block;
  font-size: 0.75rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  color: #6b21a8;
  background-color: #f3e8ff;
  padding: 0.25rem 0.75rem;
  border-radius: 9999px;
  margin-bottom: 0.75rem;
}

.form-title {
  font-size: 1.75rem;
  font-weight: 800;
  color: #1c1917;
  margin: 0 0 0.5rem 0;
  line-height: 1.25;
}

.form-desc {
  font-size: 0.95rem;
  color: #57534e;
  line-height: 1.6;
  margin: 0;
}

.request-form {
  display: flex;
  flex-direction: column;
  gap: 1.35rem;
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
  font-size: 0.885rem;
  font-weight: 700;
  color: #1c1917;
}

.req {
  color: #dc2626;
}

.form-control {
  width: 100%;
  padding: 0.75rem 1rem;
  border: 1px solid #d6d3d1;
  border-radius: 12px;
  font-family: inherit;
  font-size: 0.95rem;
  color: #1c1917;
  background-color: #ffffff;
  transition: all 0.15s ease;
  box-sizing: border-box;
}

.form-control:focus {
  border-color: #7c3aed;
  outline: none;
  box-shadow: 0 0 0 3px rgba(124, 58, 237, 0.15);
}

.textarea {
  resize: vertical;
}

.form-footer {
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
  margin-top: 0.85rem;
  align-items: flex-start;
}

@media (min-width: 640px) {
  .form-footer {
    flex-direction: row;
    align-items: center;
    justify-content: space-between;
  }
}

.btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  font-weight: 700;
  border-radius: 12px;
  text-decoration: none;
  transition: all 0.2s cubic-bezier(0.16, 1, 0.3, 1);
  cursor: pointer;
  white-space: nowrap;
}

.submit-btn {
  background-color: #7c3aed;
  color: #ffffff;
  border: none;
  padding: 0.85rem 1.85rem;
  font-size: 0.95rem;
  box-shadow: 0 4px 12px rgba(124, 58, 237, 0.25);
}

.submit-btn:hover:not(:disabled) {
  background-color: #6d28d9;
  transform: translateY(-2px);
  box-shadow: 0 6px 16px rgba(124, 58, 237, 0.35);
}

.submit-btn:disabled {
  opacity: 0.65;
  cursor: not-allowed;
}

.privacy-note {
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  font-size: 0.8125rem;
  color: #15803d;
  font-weight: 600;
}

.error-alert {
  background-color: #fef2f2;
  border: 1px solid #fecaca;
  color: #991b1b;
  padding: 0.85rem 1.15rem;
  border-radius: 12px;
  font-size: 0.9rem;
  font-weight: 600;
}

/* Estado de Sucesso */
.success-box {
  background-color: #f0fdf4;
  border: 1px solid #bbf7d0;
  border-radius: 20px;
  padding: 2rem;
  display: flex;
  align-items: flex-start;
  gap: 1.25rem;
}

.success-icon-box {
  width: 48px;
  height: 48px;
  border-radius: 14px;
  background-color: #ffffff;
  color: #16a34a;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  box-shadow: 0 2px 8px rgba(22, 163, 74, 0.15);
}

.success-title {
  font-size: 1.35rem;
  font-weight: 800;
  color: #14532d;
  margin: 0 0 0.5rem 0;
  line-height: 1.25;
}

.success-text {
  font-size: 0.95rem;
  color: #166534;
  line-height: 1.6;
  margin: 0 0 1.25rem 0;
}

.success-reset-btn {
  background-color: #ffffff;
  color: #166534;
  border: 1px solid #bbf7d0;
  padding: 0.65rem 1.15rem;
  font-size: 0.875rem;
}

.success-reset-btn:hover {
  background-color: #dcfce7;
}

/* ==========================================================================
   Passos Seguintes
   ========================================================================== */
.next-steps-section {
  padding: 4.5rem 0;
  border-bottom: 1px solid #e7e5e4;
}

.next-steps-box {
  background-color: #ffffff;
  border: 1px solid #e7e5e4;
  border-radius: 24px;
  padding: 2.5rem 2rem;
}

.next-badge {
  display: inline-block;
  font-size: 0.75rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  color: #7c3aed;
  background-color: #f3e8ff;
  padding: 0.25rem 0.75rem;
  border-radius: 9999px;
  margin-bottom: 0.75rem;
}

.next-title {
  font-size: 1.5rem;
  font-weight: 800;
  color: #1c1917;
  margin: 0 0 1.75rem 0;
}

.steps-list {
  display: flex;
  flex-direction: column;
  gap: 1.25rem;
}

.step-card {
  display: flex;
  align-items: flex-start;
  gap: 1.25rem;
  background-color: #fafaf9;
  border: 1px solid #f0f0f0;
  border-radius: 16px;
  padding: 1.25rem 1.5rem;
}

.step-number {
  width: 36px;
  height: 36px;
  border-radius: 50%;
  background-color: #7c3aed;
  color: #ffffff;
  font-weight: 800;
  font-size: 1rem;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.step-info strong {
  display: block;
  font-size: 1.05rem;
  color: #1c1917;
  margin-bottom: 0.25rem;
}

.step-info p {
  font-size: 0.9rem;
  color: #57534e;
  line-height: 1.55;
  margin: 0;
}

/* ==========================================================================
   Emergência
   ========================================================================== */
.emergency-section {
  padding: 4.5rem 0 5.5rem 0;
}

.emergency-callout {
  background-color: #ffffff;
  border: 1px solid #e7e5e4;
  border-left: 5px solid #dc2626;
  border-radius: 20px;
  padding: 2.25rem 2rem;
  box-shadow: 0 4px 16px rgba(220, 38, 38, 0.05);
}

.emergency-header-row {
  display: flex;
  align-items: flex-start;
  gap: 1rem;
  margin-bottom: 1.5rem;
}

.alert-icon-box {
  width: 44px;
  height: 44px;
  border-radius: 12px;
  background-color: #fef2f2;
  color: #dc2626;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.emergency-heading {
  font-size: 1.25rem;
  font-weight: 800;
  color: #1c1917;
  margin: 0 0 0.35rem 0;
}

.emergency-desc {
  font-size: 0.95rem;
  color: #57534e;
  line-height: 1.6;
  margin: 0;
}

.emergency-badges {
  display: flex;
  flex-wrap: wrap;
  gap: 0.85rem;
}

.emergency-pill {
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  font-size: 0.875rem;
  padding: 0.65rem 1.15rem;
  border-radius: 12px;
  text-decoration: none;
  font-weight: 600;
  transition: all 0.15s ease;
}

.emergency-pill:hover {
  transform: translateY(-2px);
}

.pill-red {
  background-color: #fef2f2;
  color: #991b1b;
  border: 1px solid #fecaca;
}

.pill-blue {
  background-color: #eff6ff;
  color: #1e40af;
  border: 1px solid #bfdbfe;
}

.pill-purple {
  background-color: #f5f3ff;
  color: #5b21b6;
  border: 1px solid #ddd6fe;
}
</style>