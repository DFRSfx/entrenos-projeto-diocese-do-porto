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
  Sparkles,
  Info
} from '@lucide/vue'

const volunteerRoles = [
  {
    icon: Heart,
    title: 'Companhia e Conversa',
    desc: 'Visitas em duplas e chamadas regulares para conversar, ouvir histórias e partilhar momentos alegres com quem vive sozinho.'
  },
  {
    icon: Smartphone,
    title: 'Apoio no Telemóvel e Digital',
    desc: 'Ensinar a fazer videochamadas com os netos, ver fotografias, ler mensagens e tirar dúvidas simples sem pressas nem termos técnicos.'
  },
  {
    icon: Users,
    title: 'Caminhadas e Encontros no Centro',
    desc: 'Acompanhar passeios suaves pelo centro de Sermonde e dinamizar pequenos encontros comunitários no espaço paroquial.'
  }
]

const requirements = [
  'Vontade de escutar com respeito, carinho e paciência',
  'Disponibilidade de cerca de 2 horas por semana ou quinzenalmente',
  'Respeito pelas regras de segurança e privacidade das pessoas',
  'Se tiveres menos de 18 anos: autorização escrita dos teus pais ou encarregados de educação',
  'Gosto por trabalhar em equipa com outros jovens da paróquia'
]

const benefits = [
  'Certificado oficial de participação em voluntariado comunitário',
  'Formação prática em escuta ativa e relacionamento interpessoal',
  'Acompanhamento contínuo por animadores adultos de referência',
  'Uma experiência humana enriquecedora e laços intergeracionais únicos'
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
    errorMessage.value = 'Por favor preenche todos os campos obrigatórios assinalados com *.'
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
    <!-- Cabeçalho da Página -->
    <section class="page-hero">
      <div class="container">
        <span class="badge-clean">Voluntariado Jovem · Sermonde</span>
        <h1 class="page-title">Faz a diferença na vida de quem precisa.</h1>
        <p class="page-intro">
          O projeto <strong>EntreNós</strong> reúne jovens disponíveis para dedicar algumas horas por semana
          a quebrar a solidão dos idosos de Sermonde através de amizade, escuta e entreajuda digital.
        </p>
      </div>
    </section>

    <!-- O que faz um voluntário -->
    <section class="roles-section">
      <div class="container">
        <SectionTitle
          kicker="Funções do Voluntário"
          title="Como podes ajudar na prática"
          subtitle="Não precisas de conhecimentos especiais: a simpatia, a atenção e a paciência são tudo o que é necessário."
        />

        <div class="roles-grid">
          <div v-for="role in volunteerRoles" :key="role.title" class="card-clean role-card">
            <div class="role-icon-box">
              <component :is="role.icon" :size="22" class="role-icon" aria-hidden="true" />
            </div>
            <h3 class="role-title">{{ role.title }}</h3>
            <p class="role-desc">{{ role.desc }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Requisitos e Benefícios (Subheadings & Bullet Points) -->
    <section class="details-section">
      <div class="container details-grid">
        <!-- Requisitos -->
        <div class="card-clean details-card">
          <div class="card-header-line">
            <ShieldCheck :size="22" class="card-icon" aria-hidden="true" />
            <h3 class="card-heading">O que procuramos num voluntário:</h3>
          </div>
          <ul class="clean-list">
            <li v-for="item in requirements" :key="item" class="clean-list-item">
              <CheckCircle2 :size="18" class="check-icon" aria-hidden="true" />
              <span>{{ item }}</span>
            </li>
          </ul>
        </div>

        <!-- Benefícios -->
        <div class="card-clean details-card">
          <div class="card-header-line">
            <Award :size="22" class="card-icon" aria-hidden="true" />
            <h3 class="card-heading">O que ganhas nesta experiência:</h3>
          </div>
          <ul class="clean-list">
            <li v-for="item in benefits" :key="item" class="clean-list-item">
              <CheckCircle2 :size="18" class="check-icon" aria-hidden="true" />
              <span>{{ item }}</span>
            </li>
          </ul>
        </div>
      </div>
    </section>

    <!-- Formulário de Inscrição Limpo e Acessível (Boas Práticas #6) -->
    <section id="inscricao" class="form-section">
      <div class="container">
        <div class="card-clean form-wrapper">
          <div class="form-header">
            <span class="badge-clean">Inscrição de Voluntários</span>
            <h2 class="form-title">Quero ser voluntário no EntreNós</h2>
            <p class="form-desc">
              Preenche os teus dados abaixo. A equipa do Grupo de Jovens e da Paróquia de Sermonde entrará em contacto contigo para uma breve sessão de apresentação.
            </p>
          </div>

          <!-- Mensagem de Sucesso Acessível -->
          <div v-if="isSubmitted" class="success-box" role="alert">
            <div class="success-icon" aria-hidden="true">
              <Sparkles :size="28" />
            </div>
            <div class="success-content">
              <h3 class="success-title">Obrigado pela tua manifestação de interesse, {{ form.fullName }}!</h3>
              <p class="success-text">
                Recebemos o teu pedido de participação. Como este portal se encontra na fase de candidatura e piloto para o concurso <em>"Atreve-te a Sonhar!"</em>, a equipa paroquial entrará em contacto através do número <strong>{{ form.phone }}</strong> assim que forem calendarizadas as próximas sessões de acolhimento.
              </p>
              <button type="button" class="btn btn-secondary success-reset-btn" @click="resetForm">
                Fazer outra inscrição ou alterar dados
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
                  Menor de 18 anos: será necessária autorização escrita dos pais.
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
                  Endereço de E-mail
                </label>
                <input
                  id="email"
                  v-model="form.email"
                  type="email"
                  class="form-control"
                  placeholder="Ex: maria.silva@exemplo.pt"
                />
              </div>
            </div>

            <div class="form-group">
              <label for="availability" class="form-label">
                Disponibilidade Preferencial
              </label>
              <select id="availability" v-model="form.availability" class="form-control">
                <option value="Fins de semana (Sábado/Domingo)">Fins de semana (Sábados ou Domingos)</option>
                <option value="Tardes de dias de semana">Tardes em dias de semana (após as aulas)</option>
                <option value="Flexível / Conforme necessidade">Disponibilidade flexível</option>
              </select>
            </div>

            <div class="form-group">
              <span class="form-label">Em que atividades gostarias de colaborar?</span>
              <div class="checkbox-options">
                <label class="checkbox-label">
                  <input
                    type="checkbox"
                    :checked="form.interests.includes('digital')"
                    @change="toggleInterest('digital')"
                  />
                  <span>Apoio com o telemóvel e videochamadas</span>
                </label>
                <label class="checkbox-label">
                  <input
                    type="checkbox"
                    :checked="form.interests.includes('conversa')"
                    @change="toggleInterest('conversa')"
                  />
                  <span>Conversas e companhia regular</span>
                </label>
                <label class="checkbox-label">
                  <input
                    type="checkbox"
                    :checked="form.interests.includes('caminhada')"
                    @change="toggleInterest('caminhada')"
                  />
                  <span>Caminhadas suaves e convívio paroquial</span>
                </label>
              </div>
            </div>

            <div class="form-group">
              <label for="notes" class="form-label">
                Alguma nota ou pergunta que queiras deixar? (Opcional)
              </label>
              <textarea
                id="notes"
                v-model="form.notes"
                rows="3"
                class="form-control textarea"
                placeholder="Ex: Tenho experiência em ajudar os meus avós com o telemóvel..."
              ></textarea>
            </div>

            <div class="form-footer">
              <button
                type="submit"
                class="btn btn-primary submit-btn"
                :disabled="isSubmitting"
              >
                <Send :size="16" aria-hidden="true" />
                <span>{{ isSubmitting ? 'A enviar...' : 'Enviar Inscrição de Voluntário' }}</span>
              </button>
              <span class="privacy-note">
                Os teus dados destinam-se exclusivamente ao contacto da Paróquia de Sermonde.
              </span>
            </div>
          </form>
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped>
.participate-page {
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

/* Áreas */
.roles-section {
  padding: 4rem 0;
  background-color: var(--color-bg-alt);
  border-bottom: 1px solid var(--color-border);
}

.roles-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 1.5rem;
}

@media (min-width: 768px) {
  .roles-grid {
    grid-template-columns: repeat(3, 1fr);
  }
}

.role-card {
  display: flex;
  flex-direction: column;
}

.role-icon-box {
  width: 44px;
  height: 44px;
  border-radius: var(--radius-md);
  background-color: var(--color-brand-subtle);
  color: var(--color-brand);
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 1rem;
}

.role-title {
  font-size: 1.15rem;
  font-weight: 700;
  color: var(--color-text);
  margin-bottom: 0.5rem;
}

.role-desc {
  font-size: 0.925rem;
  color: var(--color-text-muted);
  line-height: 1.55;
  margin: 0;
}

/* Requisitos e Benefícios */
.details-section {
  padding: 4rem 0;
  background-color: var(--color-bg);
  border-bottom: 1px solid var(--color-border);
}

.details-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 2rem;
}

@media (min-width: 768px) {
  .details-grid {
    grid-template-columns: 1fr 1fr;
  }
}

.card-header-line {
  display: flex;
  align-items: center;
  gap: 0.65rem;
  margin-bottom: 1.25rem;
  padding-bottom: 0.75rem;
  border-bottom: 1px solid var(--color-border);
}

.card-icon {
  color: var(--color-brand);
}

.card-heading {
  font-size: 1.15rem;
  color: var(--color-text);
  margin: 0;
}

.check-icon {
  color: var(--color-success);
}

/* Formulário de Inscrição */
.form-section {
  padding: 4rem 0;
  background-color: var(--color-bg-alt);
}

.form-wrapper {
  max-width: 800px;
  margin: 0 auto;
  padding: 2.5rem 2rem;
}

@media (max-width: 640px) {
  .form-wrapper {
    padding: 1.5rem;
  }
}

.form-header {
  margin-bottom: 2rem;
  text-align: left;
}

.form-title {
  font-size: 1.65rem;
  color: var(--color-text);
  margin-top: 0.5rem;
  margin-bottom: 0.5rem;
}

.form-desc {
  font-size: 0.95rem;
  color: var(--color-text-muted);
  line-height: 1.55;
  margin: 0;
}

.registration-form {
  display: flex;
  flex-direction: column;
  gap: 1.25rem;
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
  gap: 0.4rem;
  text-align: left;
}

.form-label {
  font-size: 0.885rem;
  font-weight: 700;
  color: var(--color-text);
}

.req {
  color: #dc2626;
}

.form-control {
  width: 100%;
  padding: 0.7rem 0.9rem;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-sm);
  font-family: inherit;
  font-size: 0.95rem;
  color: var(--color-text);
  background-color: #ffffff;
  transition: border-color 0.15s ease;
}

.form-control:focus {
  border-color: var(--color-brand-light);
  outline: none;
  box-shadow: 0 0 0 3px rgba(37, 99, 235, 0.15);
}

.textarea {
  resize: vertical;
}

.field-hint {
  display: flex;
  align-items: center;
  gap: 0.35rem;
  font-size: 0.775rem;
  color: var(--color-warning);
  font-weight: 600;
  margin-top: 0.2rem;
}

.checkbox-options {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  margin-top: 0.25rem;
}

.checkbox-label {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  font-size: 0.9rem;
  color: var(--color-text);
  cursor: pointer;
}

.checkbox-label input {
  width: 16px;
  height: 16px;
  cursor: pointer;
}

.form-footer {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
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

.submit-btn {
  padding: 0.75rem 1.75rem;
}

.privacy-note {
  font-size: 0.8125rem;
  color: var(--color-text-light);
}

.error-alert {
  background-color: var(--color-accent-subtle);
  border: 1px solid #fecaca;
  color: #991b1b;
  padding: 0.75rem 1rem;
  border-radius: var(--radius-sm);
  font-size: 0.885rem;
  font-weight: 600;
}

/* Sucesso */
.success-box {
  background-color: var(--color-success-bg);
  border: 1px solid var(--color-success-border);
  border-radius: var(--radius-md);
  padding: 2rem;
  display: flex;
  align-items: flex-start;
  gap: 1.25rem;
}

.success-icon {
  color: var(--color-success);
  flex-shrink: 0;
  margin-top: 0.2rem;
}

.success-title {
  font-size: 1.35rem;
  color: #14532d;
  margin-bottom: 0.5rem;
}

.success-text {
  font-size: 0.95rem;
  color: #166534;
  line-height: 1.6;
  margin-bottom: 1.25rem;
}

.success-reset-btn {
  font-size: 0.875rem;
}
</style>
