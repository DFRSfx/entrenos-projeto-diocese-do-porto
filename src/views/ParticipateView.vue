<script setup lang="ts">
import { ref } from 'vue'
import { RouterLink } from 'vue-router'
import SectionTitle from '@/components/SectionTitle.vue'
import {
  Users,
  Smartphone,
  Heart,
  CheckCircle2,
  ShieldCheck,
  Award,
  Send,
  Info,
  ArrowRight,
  Check,
  MessageSquare,
  Footprints,
  CalendarHeart
} from 'lucide-vue-next'

const volunteerRoles = [
  {
    icon: Heart,
    title: 'Companhia e Conversa Regular',
    desc: 'Visitas em duplas e chamadas telefónicas para conversar, ouvir histórias e partilhar momentos alegres com quem vive sozinho.'
  },
  {
    icon: Smartphone,
    title: 'Apoio no Telemóvel e Digital',
    desc: 'Ensinar a fazer videochamadas com os netos, ver fotografias e esclarecer dúvidas simples no telemóvel sem pressas nem complicações.'
  },
  {
    icon: Users,
    title: 'Caminhadas e Encontros no Centro',
    desc: 'Acompanhar passeios suaves pelo centro de Sermonde e colaborar na dinamização dos pequenos encontros comunitários na paróquia.'
  }
]

const requirements = [
  'Vontade de escutar com respeito, carinho e paciência',
  'Disponibilidade de cerca de 2 horas por semana ou quinzenalmente',
  'Respeito pelas regras de segurança e privacidade dos idosos e da comunidade',
  'Para menores de 18 anos: autorização escrita dos pais ou encarregados de educação',
  'Gosto por trabalhar em equipa com outros jovens do Grupo de Jovens de Sermonde'
]

const benefits = [
  'Certificado oficial de participação em voluntariado comunitário paroquial',
  'Formação prática em escuta ativa, relacionamento interpessoal e cidadania',
  'Acompanhamento contínuo por animadores e adultos de referência da paróquia',
  'Uma experiência humana enriquecedora com criação de laços intergeracionais únicos'
]

// Formulário de Inscrição
const form = ref({
  fullName: '',
  age: '',
  phone: '',
  email: '',
  availability: 'Fins de semana (Sábado/Domingo)',
  interests: ['digital', 'conversa'],
  notes: ''
})

const isSubmitted = ref(false)
const isSubmitting = ref(false)
const errorMessage = ref('')

const toggleInterest = (val: string) => {
  const idx = form.value.interests.indexOf(val)
  if (idx > -1) {
    form.value.interests.splice(idx, 1)
  } else {
    form.value.interests.push(val)
  }
}

const handleSubmit = () => {
  errorMessage.value = ''
  if (!form.value.fullName || !form.value.phone || !form.value.age) {
    errorMessage.value = 'Por favor, preenche todos os campos obrigatórios assinalados com *.'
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
    fullName: '',
    age: '',
    phone: '',
    email: '',
    availability: 'Fins de semana (Sábado/Domingo)',
    interests: ['digital', 'conversa'],
    notes: ''
  }
  isSubmitted.value = false
}
</script>

<template>
  <div class="participate-page">
    <!-- Cabeçalho Hero Minimalista (2026) -->
    <section class="page-hero">
      <div class="container hero-container">
        <div class="hero-badge">
          <span class="badge-dot"></span>
          <span>Voluntariado Jovem · Sermonde</span>
        </div>

        <h1 class="page-title">Faz a diferença na vida de quem precisa.</h1>
        <p class="page-intro">
          O projeto <strong>EntreNós</strong> reúne jovens dispostos a doar cerca de 2 horas por semana para quebrar a solidão dos idosos da freguesia através da amizade, escuta atenta e inclusão digital.
        </p>
      </div>
    </section>

    <!-- O Que Faz um Voluntário (Cards Minimalistas 21st.dev) -->
    <section class="roles-section">
      <div class="container">
        <SectionTitle
          kicker="Funções do Voluntário"
          title="Como podes ajudar na prática"
          subtitle="Não precisas de conhecimentos especiais: a simpatia, a atenção e a paciência são tudo o que é necessário."
        />

        <div class="roles-grid">
          <article v-for="role in volunteerRoles" :key="role.title" class="role-card">
            <div class="role-card-body">
              <div class="role-icon-box">
                <component :is="role.icon" :size="20" class="role-icon" aria-hidden="true" />
              </div>
              <h3 class="role-title">{{ role.title }}</h3>
              <p class="role-desc">{{ role.desc }}</p>
            </div>
          </article>
        </div>
      </div>
    </section>

    <!-- Requisitos e Benefícios -->
    <section class="details-section">
      <div class="container details-grid">
        <!-- Requisitos (Card shadcn/ui) -->
        <article class="details-card">
          <div class="card-header-line">
            <div class="card-icon-box box-purple" aria-hidden="true">
              <ShieldCheck :size="20" />
            </div>
            <div>
              <h2 class="card-heading">O que procuramos num voluntário</h2>
              <span class="card-sub">Requisitos simples de adesão</span>
            </div>
          </div>

          <ul class="clean-list">
            <li v-for="item in requirements" :key="item" class="clean-list-item">
              <CheckCircle2 :size="17" class="check-icon icon-purple" aria-hidden="true" />
              <span>{{ item }}</span>
            </li>
          </ul>
        </article>

        <!-- Benefícios (Card shadcn/ui) -->
        <article class="details-card">
          <div class="card-header-line">
            <div class="card-icon-box box-emerald" aria-hidden="true">
              <Award :size="20" />
            </div>
            <div>
              <h2 class="card-heading">O que ganhas nesta experiência</h2>
              <span class="card-sub">Desenvolvimento pessoal e comunitário</span>
            </div>
          </div>

          <ul class="clean-list">
            <li v-for="item in benefits" :key="item" class="clean-list-item">
              <CheckCircle2 :size="17" class="check-icon icon-emerald" aria-hidden="true" />
              <span>{{ item }}</span>
            </li>
          </ul>
        </article>
      </div>
    </section>

    <!-- Formulário de Inscrição (Card Estilo shadcn/ui) -->
    <section id="inscricao" class="form-section">
      <div class="container">
        <div class="form-wrapper">
          <div class="form-header">
            <span class="form-badge">Ficha de Inscrição</span>
            <h2 class="form-title">Quero ser voluntário no EntreNós</h2>
            <p class="form-desc">
              Preenche os teus dados abaixo. A equipa do Grupo de Jovens e da Paróquia de Sermonde entrará em contacto contigo para uma breve conversa de acolhimento.
            </p>
          </div>

          <!-- Mensagem de Sucesso Acessível -->
          <div v-if="isSubmitted" class="success-box" role="alert">
            <div class="success-icon-box" aria-hidden="true">
              <CheckCircle2 :size="24" />
            </div>
            <div class="success-content">
              <h3 class="success-title">Obrigado pela tua inscrição, {{ form.fullName }}!</h3>
              <p class="success-text">
                Recebemos o teu interesse em colaborar no EntreNós. Como este projeto se encontra na fase piloto do concurso <em>"Atreve-te a Sonhar!"</em>, entraremos em contacto através do número <strong>{{ form.phone }}</strong> para agendar a tua breve sessão de apresentação.
              </p>
              <button type="button" class="btn success-reset-btn" @click="resetForm">
                <span>Fazer outra inscrição ou alterar dados</span>
                <ArrowRight :size="14" aria-hidden="true" />
              </button>
            </div>
          </div>

          <!-- Formulário Ativo -->
          <form v-else class="registration-form" @submit.prevent="handleSubmit">
            <div v-if="errorMessage" class="error-alert" role="alert">
              {{ errorMessage }}
            </div>

            <div class="form-row-2">
              <div class="form-group">
                <label for="fullName" class="form-label">
                  Nome Completo <span class="req">*</span>
                </label>
                <input
                  id="fullName"
                  v-model="form.fullName"
                  type="text"
                  class="form-control"
                  placeholder="Ex: Maria João Silva"
                  required
                />
              </div>

              <div class="form-group">
                <label for="age" class="form-label">
                  Idade <span class="req">*</span>
                </label>
                <input
                  id="age"
                  v-model="form.age"
                  type="number"
                  min="14"
                  max="35"
                  class="form-control"
                  placeholder="Ex: 17"
                  required
                />
                <span v-if="Number(form.age) > 0 && Number(form.age) < 18" class="field-hint">
                  <Info :size="13" aria-hidden="true" />
                  Menor de 18 anos: será necessária autorização escrita dos teus pais.
                </span>
              </div>
            </div>

            <div class="form-row-2">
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

              <div class="form-group">
                <label for="email" class="form-label">
                  E-mail (Opcional)
                </label>
                <input
                  id="email"
                  v-model="form.email"
                  type="email"
                  class="form-control"
                  placeholder="Ex: maria.silva@email.com"
                />
              </div>
            </div>

            <div class="form-group">
              <label for="availability" class="form-label">
                Disponibilidade Habitual
              </label>
              <div class="select-wrapper">
                <select id="availability" v-model="form.availability" class="form-control select-control">
                  <option value="Fins de semana (Sábado/Domingo)">Fins de semana (Sábado/Domingo)</option>
                  <option value="Dias de semana ao final da tarde">Dias de semana ao final da tarde</option>
                  <option value="Horário flexível conforme necessidade">Horário flexível conforme necessidade</option>
                  <option value="Apenas em atividades pontuais de grupo">Apenas em atividades pontuais de grupo</option>
                </select>
              </div>
            </div>

            <!-- Interesses em Chips Clicáveis com Ícones Profissionais (Sem Emojis) -->
            <div class="form-group">
              <label class="form-label">
                Em que áreas gostarias de ajudar mais?
              </label>
              <div class="interests-chips">
                <button
                  type="button"
                  class="chip-btn"
                  :class="{ active: form.interests.includes('conversa') }"
                  @click="toggleInterest('conversa')"
                >
                  <Check v-if="form.interests.includes('conversa')" :size="14" class="chip-check" />
                  <MessageSquare v-else :size="14" class="chip-icon" />
                  <span>Conversa e Companhia</span>
                </button>

                <button
                  type="button"
                  class="chip-btn"
                  :class="{ active: form.interests.includes('digital') }"
                  @click="toggleInterest('digital')"
                >
                  <Check v-if="form.interests.includes('digital')" :size="14" class="chip-check" />
                  <Smartphone v-else :size="14" class="chip-icon" />
                  <span>Apoio no Telemóvel</span>
                </button>

                <button
                  type="button"
                  class="chip-btn"
                  :class="{ active: form.interests.includes('caminhadas') }"
                  @click="toggleInterest('caminhadas')"
                >
                  <Check v-if="form.interests.includes('caminhadas')" :size="14" class="chip-check" />
                  <Footprints v-else :size="14" class="chip-icon" />
                  <span>Caminhadas Ligeiras</span>
                </button>

                <button
                  type="button"
                  class="chip-btn"
                  :class="{ active: form.interests.includes('eventos') }"
                  @click="toggleInterest('eventos')"
                >
                  <Check v-if="form.interests.includes('eventos')" :size="14" class="chip-check" />
                  <CalendarHeart v-else :size="14" class="chip-icon" />
                  <span>Encontros Comunitários</span>
                </button>
              </div>
            </div>

            <div class="form-group">
              <label for="notes" class="form-label">
                Alguma nota ou mensagem adicional? <span class="optional-tag">(Opcional)</span>
              </label>
              <textarea
                id="notes"
                v-model="form.notes"
                rows="3"
                class="form-control textarea"
                placeholder="Ex: Já participo no Grupo de Jovens de Sermonde..."
              ></textarea>
            </div>

            <div class="form-footer">
              <button
                type="submit"
                class="submit-pill-btn"
                :disabled="isSubmitting"
              >
                <Send :size="15" aria-hidden="true" />
                <span>{{ isSubmitting ? 'A enviar...' : 'Enviar Inscrição de Voluntário' }}</span>
              </button>

              <span class="privacy-note">
                <ShieldCheck :size="14" class="privacy-icon" />
                <span>Dados protegidos pelo sigilo e supervisão paroquial.</span>
              </span>
            </div>
          </form>
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped>
/* ==========================================================================
   Base e Layout da Página (Design 2026 Minimalista & Editorial)
   ========================================================================== */
.participate-page {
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

.page-intro strong {
  color: var(--color-brand);
  font-weight: 700;
}

/* ==========================================================================
   Funções do Voluntário (Cards Minimalistas 21st.dev)
   ========================================================================== */
.roles-section {
  padding: 5rem 0;
  border-bottom: 1px solid var(--color-border);
}

.roles-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 1.5rem;
  margin-top: 2.75rem;
}

@media (min-width: 768px) {
  .roles-grid {
    grid-template-columns: repeat(3, 1fr);
  }
}

.role-card {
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

.role-card:hover {
  transform: translateY(-3px);
  border-color: var(--color-brand-border);
  box-shadow: 0 14px 30px -8px rgba(76, 29, 149, 0.08);
}

.role-card-body {
  padding: 2rem 1.75rem;
  display: flex;
  flex-direction: column;
  flex-grow: 1;
}

.role-icon-box {
  width: 44px;
  height: 44px;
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

.role-title {
  font-size: 1.15rem;
  font-weight: 700;
  color: var(--color-text);
  margin: 0 0 0.5rem 0;
  line-height: 1.35;
}

.role-desc {
  font-size: 0.875rem;
  color: var(--color-text-muted);
  line-height: 1.6;
  margin: 0;
}

/* ==========================================================================
   Requisitos e Benefícios (Cards Estilo shadcn/ui)
   ========================================================================== */
.details-section {
  padding: 5rem 0;
  border-bottom: 1px solid var(--color-border);
}

.details-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 2rem;
}

@media (min-width: 768px) {
  .details-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

.details-card {
  background-color: rgba(255, 255, 255, 0.95);
  backdrop-filter: blur(16px);
  -webkit-backdrop-filter: blur(16px);
  border: 1px solid var(--color-border);
  border-radius: 1.75rem;
  padding: 2.25rem 2rem;
  box-shadow: 0 20px 40px -15px rgba(15, 23, 42, 0.05);
}

.card-header-line {
  display: flex;
  align-items: center;
  gap: 0.85rem;
  margin-bottom: 1.75rem;
}

.card-icon-box {
  width: 44px;
  height: 44px;
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.box-purple {
  background-color: #f5f3ff;
  color: #7c3aed;
  border: 1px solid #ddd6fe;
}

.box-emerald {
  background-color: #ecfdf5;
  color: #059669;
  border: 1px solid #a7f3d0;
}

.card-heading {
  font-size: 1.15rem;
  font-weight: 800;
  color: var(--color-text);
  margin: 0;
  line-height: 1.25;
}

.card-sub {
  font-size: 0.75rem;
  color: var(--color-text-muted);
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.04em;
}

.clean-list {
  list-style: none;
  padding: 0;
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
}

.clean-list-item {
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

.icon-purple {
  color: #8b5cf6;
}

.icon-emerald {
  color: #10b981;
}

/* ==========================================================================
   Formulário de Inscrição (Card Estilo shadcn/ui)
   ========================================================================== */
.form-section {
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

.registration-form {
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

.field-hint {
  display: flex;
  align-items: center;
  gap: 0.35rem;
  font-size: 0.75rem;
  color: #d97706;
  margin-top: 0.2rem;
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

/* Interesses em Chips Interativos com Ícones Profissionais */
.interests-chips {
  display: flex;
  flex-wrap: wrap;
  gap: 0.55rem;
  margin-top: 0.2rem;
}

.chip-btn {
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
  padding: 0.5rem 0.95rem;
  border-radius: 9999px;
  background-color: var(--color-bg);
  border: 1px solid var(--color-border);
  color: #334155;
  font-size: 0.85rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.15s ease;
}

.chip-btn:hover {
  background-color: #f1f5f9;
  border-color: var(--color-brand-border);
  color: var(--color-brand);
}

.chip-btn.active {
  background-color: var(--color-brand-subtle);
  border-color: var(--color-brand);
  color: var(--color-brand);
  font-weight: 700;
}

.chip-check {
  color: var(--color-brand);
}

.chip-icon {
  color: #64748b;
  flex-shrink: 0;
}

.chip-btn.active .chip-icon {
  color: var(--color-brand);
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
</style>
