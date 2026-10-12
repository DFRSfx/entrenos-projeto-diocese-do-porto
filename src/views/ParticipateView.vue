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
  Info,
  Clock,
  ArrowRight,
  Check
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
        <div class="hero-badge">
          <Sparkles :size="14" class="badge-icon" />
          <span>Voluntariado Jovem · Sermonde</span>
        </div>

        <h1 class="page-title">Faz a diferença na vida de quem precisa.</h1>
        <p class="page-intro">
          O projeto <strong>EntreNós</strong> reúne jovens dispostos a doar cerca de 2 horas por semana para quebrar a solidão dos idosos da freguesia através da amizade, escuta atenta e inclusão digital.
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
          <article v-for="role in volunteerRoles" :key="role.title" class="role-card">
            <div class="card-accent-line" aria-hidden="true"></div>

            <div class="role-card-body">
              <div class="role-icon-box">
                <component :is="role.icon" :size="22" class="role-icon" aria-hidden="true" />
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
        <!-- Requisitos -->
        <article class="details-card">
          <div class="card-header-line">
            <div class="card-icon-box box-purple" aria-hidden="true">
              <ShieldCheck :size="20" />
            </div>
            <div>
              <h3 class="card-heading">O que procuramos num voluntário</h3>
              <span class="card-sub">Requisitos simples de adesão</span>
            </div>
          </div>

          <ul class="clean-list">
            <li v-for="item in requirements" :key="item" class="clean-list-item">
              <CheckCircle2 :size="18" class="check-icon icon-purple" aria-hidden="true" />
              <span>{{ item }}</span>
            </li>
          </ul>
        </article>

        <!-- Benefícios -->
        <article class="details-card">
          <div class="card-header-line">
            <div class="card-icon-box box-emerald" aria-hidden="true">
              <Award :size="20" />
            </div>
            <div>
              <h3 class="card-heading">O que ganhas nesta experiência</h3>
              <span class="card-sub">Desenvolvimento pessoal e comunitário</span>
            </div>
          </div>

          <ul class="clean-list">
            <li v-for="item in benefits" :key="item" class="clean-list-item">
              <CheckCircle2 :size="18" class="check-icon icon-emerald" aria-hidden="true" />
              <span>{{ item }}</span>
            </li>
          </ul>
        </article>
      </div>
    </section>

    <!-- Formulário de Inscrição -->
    <section id="inscricao" class="form-section">
      <div class="container">
        <div class="form-wrapper">
          <div class="form-header">
            <span class="form-badge">Ficha de Inscrição</span>
            <h2 class="form-title">Quero ser voluntário no EntreNós</h2>
            <p class="form-desc">
              Preenche os teus dados abaixo. A equipa do Grupo de Jovens e da Paróquia de Sermonde entrará em contacto contigo para uma breve conversa de boas-vindas.
            </p>
          </div>

          <!-- Mensagem de Sucesso Acessível -->
          <div v-if="isSubmitted" class="success-box" role="alert">
            <div class="success-icon-box" aria-hidden="true">
              <Sparkles :size="26" />
            </div>
            <div class="success-content">
              <h3 class="success-title">Obrigado pela tua inscrição, {{ form.fullName }}!</h3>
              <p class="success-text">
                Recebemos o teu interesse em colaborar no EntreNós. Como este projeto se encontra na fase piloto do concurso <em>"Atreve-te a Sonhar!"</em>, entraremos em contacto através do número <strong>{{ form.phone }}</strong> para agendar a tua breve sessão de apresentação.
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
                  <Info :size="14" aria-hidden="true" />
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
              <select id="availability" v-model="form.availability" class="form-control select-control">
                <option value="Fins de semana (Sábado/Domingo)">Fins de semana (Sábados ou Domingos)</option>
                <option value="Tardes de dias de semana">Tardes em dias de semana (após as aulas/trabalho)</option>
                <option value="Flexível / Conforme necessidade">Disponibilidade flexível</option>
              </select>
            </div>

            <div class="form-group">
              <span class="form-label">Em que atividades gostarias de colaborar?</span>
              <div class="checkbox-options-grid">
                <label
                  class="custom-check-pill"
                  :class="{ active: form.interests.includes('digital') }"
                >
                  <input
                    type="checkbox"
                    class="sr-only"
                    :checked="form.interests.includes('digital')"
                    @change="toggleInterest('digital')"
                  />
                  <span class="check-box-indicator">
                    <Check v-if="form.interests.includes('digital')" :size="12" />
                  </span>
                  <span>Apoio com telemóvel e videochamadas</span>
                </label>

                <label
                  class="custom-check-pill"
                  :class="{ active: form.interests.includes('conversa') }"
                >
                  <input
                    type="checkbox"
                    class="sr-only"
                    :checked="form.interests.includes('conversa')"
                    @change="toggleInterest('conversa')"
                  />
                  <span class="check-box-indicator">
                    <Check v-if="form.interests.includes('conversa')" :size="12" />
                  </span>
                  <span>Conversa e companhia regular</span>
                </label>

                <label
                  class="custom-check-pill"
                  :class="{ active: form.interests.includes('caminhada') }"
                >
                  <input
                    type="checkbox"
                    class="sr-only"
                    :checked="form.interests.includes('caminhada')"
                    @change="toggleInterest('caminhada')"
                  />
                  <span class="check-box-indicator">
                    <Check v-if="form.interests.includes('caminhada')" :size="12" />
                  </span>
                  <span>Caminhadas suaves e encontros paroquiais</span>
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
                placeholder="Ex: Tenho experiência a ajudar os meus avós no telemóvel..."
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
                Os teus dados destinam-se exclusivamente ao contacto direto da Paróquia de Sermonde.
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
   Base e Layout
   ========================================================================== */
.participate-page {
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

.page-intro strong {
  color: #7c3aed;
  font-weight: 700;
}

/* ==========================================================================
   Funções do Voluntário
   ========================================================================== */
.roles-section {
  padding: 4.5rem 0;
  border-bottom: 1px solid #e7e5e4;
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
    gap: 1.25rem;
  }
}

.role-card {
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

.role-card:hover {
  transform: translateY(-4px);
  border-color: #ddd6fe;
  box-shadow: 0 12px 24px -6px rgba(124, 58, 237, 0.12);
}

.card-accent-line {
  height: 4px;
  width: 100%;
  background: linear-gradient(90deg, #7c3aed 0%, #c084fc 100%);
}

.role-card-body {
  padding: 1.85rem 1.6rem;
  display: flex;
  flex-direction: column;
  flex-grow: 1;
}

.role-icon-box {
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

.role-title {
  font-size: 1.15rem;
  font-weight: 700;
  color: #1c1917;
  margin: 0 0 0.5rem 0;
  line-height: 1.3;
}

.role-desc {
  font-size: 0.9rem;
  color: #57534e;
  line-height: 1.6;
  margin: 0;
}

/* ==========================================================================
   Requisitos e Benefícios
   ========================================================================== */
.details-section {
  padding: 4.5rem 0;
  background-color: #ffffff;
  border-bottom: 1px solid #e7e5e4;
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
  background-color: #fafaf9;
  border: 1px solid #e7e5e4;
  border-radius: 24px;
  padding: 2rem;
}

.card-header-line {
  display: flex;
  align-items: center;
  gap: 0.85rem;
  margin-bottom: 1.5rem;
  padding-bottom: 1.25rem;
  border-bottom: 1px solid #e7e5e4;
}

.card-icon-box {
  width: 42px;
  height: 42px;
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.box-purple { background-color: #f5f3ff; color: #7c3aed; }
.box-emerald { background-color: #f0fdf4; color: #16a34a; }

.card-heading {
  font-size: 1.2rem;
  font-weight: 800;
  color: #1c1917;
  margin: 0;
  line-height: 1.2;
}

.card-sub {
  font-size: 0.8125rem;
  color: #78716c;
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
  gap: 0.75rem;
  font-size: 0.925rem;
  color: #44403c;
  line-height: 1.55;
}

.check-icon {
  flex-shrink: 0;
  margin-top: 0.15rem;
}

.icon-purple { color: #7c3aed; }
.icon-emerald { color: #16a34a; }

/* ==========================================================================
   Formulário de Inscrição
   ========================================================================== */
.form-section {
  padding: 4.5rem 0 5.5rem 0;
}

.form-wrapper {
  max-width: 820px;
  margin: 0 auto;
  background-color: #ffffff;
  border: 1px solid #e7e5e4;
  border-radius: 28px;
  padding: 2.5rem 2rem;
  box-shadow: 0 10px 30px -5px rgba(0, 0, 0, 0.05);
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

.registration-form {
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

.field-hint {
  display: flex;
  align-items: center;
  gap: 0.35rem;
  font-size: 0.775rem;
  color: #b45309;
  font-weight: 600;
  background-color: #fffbeb;
  padding: 0.35rem 0.65rem;
  border-radius: 6px;
  margin-top: 0.2rem;
}

/* Opções de Checkbox Customizadas */
.checkbox-options-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 0.65rem;
  margin-top: 0.25rem;
}

.custom-check-pill {
  display: flex;
  align-items: center;
  gap: 0.65rem;
  padding: 0.75rem 1rem;
  border: 1px solid #e7e5e4;
  border-radius: 12px;
  background-color: #fafaf9;
  cursor: pointer;
  font-size: 0.9rem;
  font-weight: 600;
  color: #44403c;
  transition: all 0.15s ease;
}

.custom-check-pill:hover {
  background-color: #f5f3ff;
  border-color: #ddd6fe;
}

.custom-check-pill.active {
  background-color: #f3e8ff;
  border-color: #c084fc;
  color: #5b21b6;
}

.check-box-indicator {
  width: 18px;
  height: 18px;
  border-radius: 4px;
  border: 2px solid #a8a29e;
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: #ffffff;
  color: #7c3aed;
  flex-shrink: 0;
  transition: all 0.15s ease;
}

.custom-check-pill.active .check-box-indicator {
  border-color: #7c3aed;
  background-color: #7c3aed;
  color: #ffffff;
}

.sr-only {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border: 0;
}

/* Rodapé do Formulário */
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
  font-size: 0.8125rem;
  color: #78716c;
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

.success-text strong {
  color: #14532d;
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
  color: #14532d;
}
</style>