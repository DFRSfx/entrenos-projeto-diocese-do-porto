<script setup lang="ts">
import { ref } from 'vue'
import { RouterLink } from 'vue-router'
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
  CalendarHeart,
  Clock,
  Sparkle,
  FileCheck
} from 'lucide-vue-next'

const volunteerStories = [
  {
    icon: Heart,
    title: 'Conversa com Afeto',
    badge: 'Relação Humana',
    desc: 'Ouvir histórias antigas, quebrar a solidão de uma tarde e criar um laço genuíno de amizade entre gerações.'
  },
  {
    icon: Smartphone,
    title: 'Apoio Digital Prático',
    badge: 'Literacia Útil',
    desc: 'Ensinar a fazer uma videochamada no WhatsApp, rever fotografias com os netos e desmistificar o telemóvel.'
  },
  {
    icon: Footprints,
    title: 'Passeios & Comunidade',
    badge: 'Vida de Bairro',
    desc: 'Acompanhar caminhadas calmas pelo centro de Sermonde ou colaborar nos lanches intergeracionais da paróquia.'
  }
]

const requirements = [
  'Vontade sincera de escutar com respeito e carinho',
  'Disponibilidade de ~2 horas por semana (habitualmente ao sábado)',
  'Para menores de 18 anos: autorização escrita dos pais/encarregados',
  'Gosto por trabalhar em equipa (as visitas são sempre em duplas)'
]

const benefits = [
  'Certificado oficial de voluntariado comunitário paroquial',
  'Formação prévia em escuta ativa e relacionamento humano',
  'Acompanhamento regular por animadores adultos da paróquia',
  'Uma experiência enriquecedora que marca o teu percurso de vida'
]

// Formulário de Inscrição
const form = ref({
  fullName: '',
  age: '',
  phone: '',
  email: '',
  availability: 'Fins de semana (Sábado/Domingo)',
  interests: ['conversa', 'digital'],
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
  }, 450)
}

const resetForm = () => {
  form.value = {
    fullName: '',
    age: '',
    phone: '',
    email: '',
    availability: 'Fins de semana (Sábado/Domingo)',
    interests: ['conversa', 'digital'],
    notes: ''
  }
  isSubmitted.value = false
}
</script>

<template>
  <div class="participate-page">
    <!-- Hero Energético & Convidativo -->
    <header class="participate-hero">
      <div class="container hero-container">
        <div class="hero-chip">
          <span class="chip-dot"></span>
          <span>Voluntariado Jovem · Grupo de Jovens de Sermonde</span>
        </div>

        <h1 class="hero-title">
          2 horas por semana podem transformar o dia de alguém.
        </h1>

        <p class="hero-subtitle">
          Não precisas de competências especiais: um sorriso sincero, paciência para escutar e vontade de aprender chegam para fazer a diferença.
        </p>

        <div class="quick-highlights">
          <div class="hl-tag">
            <Users :size="15" class="hl-icon" />
            <span>Sempre em Duplas</span>
          </div>
          <div class="hl-tag">
            <Clock :size="15" class="hl-icon" />
            <span>2h Semanais</span>
          </div>
          <div class="hl-tag">
            <FileCheck :size="15" class="hl-icon" />
            <span>Certificado Incluído</span>
          </div>
          <div class="hl-tag">
            <ShieldCheck :size="15" class="hl-icon" />
            <span>Acompanhamento Paroquial</span>
          </div>
        </div>
      </div>
    </header>

    <!-- O que vais viver (3 Visual Story Cards) -->
    <section class="experience-section">
      <div class="container">
        <div class="section-intro">
          <span class="sub-kicker">A Experiência no Terreno</span>
          <h2 class="section-title">Como é uma tarde de voluntariado no EntreNós?</h2>
        </div>

        <div class="experience-grid">
          <article v-for="story in volunteerStories" :key="story.title" class="story-card">
            <div class="story-header">
              <div class="story-icon-box" aria-hidden="true">
                <component :is="story.icon" :size="20" />
              </div>
              <span class="story-badge">{{ story.badge }}</span>
            </div>
            <h3 class="story-title">{{ story.title }}</h3>
            <p class="story-desc">{{ story.desc }}</p>
          </article>
        </div>
      </div>
    </section>

    <!-- Split Section: Requisitos/Benefícios (Esquerda) + Formulário Direto (Direita) -->
    <section id="inscricao" class="join-split-section">
      <div class="container split-layout">
        <!-- Coluna Esquerda: O Que Precisas & O Que Ganhas -->
        <div class="guide-col">
          <span class="sub-kicker">Guia de Adesão</span>
          <h2 class="guide-heading">O que deves saber antes de dar o primeiro passo</h2>
          <p class="guide-lead">
            Queremos que te sintas totalmente apoiado. Antes de qualquer visita, terás uma sessão de acolhimento e preparação com a paróquia.
          </p>

          <!-- Bloco Requisitos -->
          <div class="guide-card">
            <div class="guide-card-head">
              <ShieldCheck :size="18" class="head-icon purple-icon" />
              <h3 class="guide-card-title">O que procuramos</h3>
            </div>
            <ul class="guide-list">
              <li v-for="req in requirements" :key="req" class="guide-item">
                <CheckCircle2 :size="16" class="check-purple" aria-hidden="true" />
                <span>{{ req }}</span>
              </li>
            </ul>
          </div>

          <!-- Bloco Benefícios -->
          <div class="guide-card">
            <div class="guide-card-head">
              <Award :size="18" class="head-icon emerald-icon" />
              <h3 class="guide-card-title">O que ganhas nesta missão</h3>
            </div>
            <ul class="guide-list">
              <li v-for="ben in benefits" :key="ben" class="guide-item">
                <CheckCircle2 :size="16" class="check-emerald" aria-hidden="true" />
                <span>{{ ben }}</span>
              </li>
            </ul>
          </div>

          <!-- Citação da Equipa -->
          <blockquote class="team-quote">
            <p>"No EntreNós aprendemos que estar presente e ouvir com atenção é a maior ajuda que podemos dar a quem vive só."</p>
            <cite>— Equipa do Grupo de Jovens de Sermonde</cite>
          </blockquote>
        </div>

        <!-- Coluna Direita: O Formulário de Inscrição Elevado -->
        <div class="form-col">
          <div class="form-surface-card">
            <div class="form-top-title">
              <h3 class="form-main-title">Ficha de Inscrição</h3>
              <p class="form-main-sub">
                Preenche os teus dados. Entraremos em contacto para combinar a tua sessão de boas-vindas.
              </p>
            </div>

            <!-- Mensagem de Sucesso Acessível -->
            <div v-if="isSubmitted" class="success-box" role="alert">
              <div class="success-icon-box" aria-hidden="true">
                <CheckCircle2 :size="28" />
              </div>
              <div class="success-content">
                <h4 class="success-title">Obrigado pela tua disponibilidade, {{ form.fullName }}!</h4>
                <p class="success-text">
                  Recebemos a tua manifestação de interesse. Iremos contactar-te através de <strong>{{ form.phone }}</strong> nos próximos dias para agendar a conversa de apresentação com a equipa paroquial.
                </p>
                <button type="button" class="success-reset-btn" @click="resetForm">
                  <span>Submeter outra inscrição</span>
                  <ArrowRight :size="14" aria-hidden="true" />
                </button>
              </div>
            </div>

            <!-- Formulário Ativo -->
            <form v-else class="active-form" @submit.prevent="handleSubmit">
              <div v-if="errorMessage" class="error-alert" role="alert">
                {{ errorMessage }}
              </div>

              <div class="form-grid-2">
                <div class="input-group">
                  <label for="fullName" class="input-label">
                    Nome Completo <span class="req">*</span>
                  </label>
                  <input
                    id="fullName"
                    v-model="form.fullName"
                    type="text"
                    class="input-control"
                    placeholder="Ex: Diogo Silva"
                    required
                  />
                </div>

                <div class="input-group">
                  <label for="age" class="input-label">
                    Idade <span class="req">*</span>
                  </label>
                  <input
                    id="age"
                    v-model="form.age"
                    type="number"
                    min="14"
                    max="35"
                    class="input-control"
                    placeholder="Ex: 17"
                    required
                  />
                  <span v-if="Number(form.age) > 0 && Number(form.age) < 18" class="age-hint">
                    <Info :size="12" />
                    Menores de 18 anos necessitam de termo dos pais.
                  </span>
                </div>
              </div>

              <div class="form-grid-2">
                <div class="input-group">
                  <label for="phone" class="input-label">
                    Telemóvel / WhatsApp <span class="req">*</span>
                  </label>
                  <input
                    id="phone"
                    v-model="form.phone"
                    type="tel"
                    class="input-control"
                    placeholder="Ex: 912 345 678"
                    required
                  />
                </div>

                <div class="input-group">
                  <label for="email" class="input-label">
                    E-mail <span class="opt">(Opcional)</span>
                  </label>
                  <input
                    id="email"
                    v-model="form.email"
                    type="email"
                    class="input-control"
                    placeholder="diogo@email.com"
                  />
                </div>
              </div>

              <div class="input-group">
                <label for="availability" class="input-label">
                  Disponibilidade preferencial
                </label>
                <select id="availability" v-model="form.availability" class="input-control select-control">
                  <option value="Fins de semana (Sábado/Domingo)">Fins de semana (Sábado à tarde ou Domingo)</option>
                  <option value="Dias de semana ao final da tarde">Dias de semana (final de tarde)</option>
                  <option value="Horário flexível conforme necessidade">Horário flexível</option>
                </select>
              </div>

              <!-- Interesses em Chips Clicáveis Sem Emojis -->
              <div class="input-group">
                <label class="input-label">
                  Em que gostarias de colaborar mais?
                </label>
                <div class="chips-container">
                  <button
                    type="button"
                    class="chip-button"
                    :class="{ active: form.interests.includes('conversa') }"
                    @click="toggleInterest('conversa')"
                  >
                    <Check v-if="form.interests.includes('conversa')" :size="13" class="chip-check" />
                    <MessageSquare v-else :size="13" class="chip-icon" />
                    <span>Conversa e Escuta</span>
                  </button>

                  <button
                    type="button"
                    class="chip-button"
                    :class="{ active: form.interests.includes('digital') }"
                    @click="toggleInterest('digital')"
                  >
                    <Check v-if="form.interests.includes('digital')" :size="13" class="chip-check" />
                    <Smartphone v-else :size="13" class="chip-icon" />
                    <span>Apoio Digital</span>
                  </button>

                  <button
                    type="button"
                    class="chip-button"
                    :class="{ active: form.interests.includes('caminhadas') }"
                    @click="toggleInterest('caminhadas')"
                  >
                    <Check v-if="form.interests.includes('caminhadas')" :size="13" class="chip-check" />
                    <Footprints v-else :size="13" class="chip-icon" />
                    <span>Passeios na Vila</span>
                  </button>

                  <button
                    type="button"
                    class="chip-button"
                    :class="{ active: form.interests.includes('eventos') }"
                    @click="toggleInterest('eventos')"
                  >
                    <Check v-if="form.interests.includes('eventos')" :size="13" class="chip-check" />
                    <CalendarHeart v-else :size="13" class="chip-icon" />
                    <span>Encontros Paroquiais</span>
                  </button>
                </div>
              </div>

              <div class="input-group">
                <label for="notes" class="input-label">
                  Notas ou experiência prévia <span class="opt">(Opcional)</span>
                </label>
                <textarea
                  id="notes"
                  v-model="form.notes"
                  rows="2"
                  class="input-control textarea-control"
                  placeholder="Se já pertences a outro grupo paroquial ou escuteiros..."
                ></textarea>
              </div>

              <div class="form-submit-row">
                <button
                  type="submit"
                  class="submit-button"
                  :disabled="isSubmitting"
                >
                  <Send :size="15" aria-hidden="true" />
                  <span>{{ isSubmitting ? 'A registar...' : 'Enviar Inscrição de Voluntário' }}</span>
                </button>

                <div class="security-caption">
                  <ShieldCheck :size="14" class="sec-icon" />
                  <span>Supervisionado pelo Grupo de Jovens de Sermonde.</span>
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
.participate-page {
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
.participate-hero {
  padding: 4rem 0 3.5rem 0;
  background: linear-gradient(180deg, #fbfbfe 0%, #f5f3ff 100%);
  border-bottom: 1px solid #e2e8f0;
}

.hero-chip {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  background-color: rgba(124, 58, 237, 0.08);
  border: 1px solid rgba(124, 58, 237, 0.2);
  color: #6b21a8;
  font-size: 0.8125rem;
  font-weight: 700;
  padding: 0.3rem 0.85rem;
  border-radius: 9999px;
  margin-bottom: 1.25rem;
}

.chip-dot {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background-color: #7c3aed;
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

.hero-subtitle {
  font-size: 1.125rem;
  line-height: 1.68;
  color: #475569;
  max-width: 720px;
  margin: 0 0 2rem 0;
}

.quick-highlights {
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
}

.hl-tag {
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

.hl-icon {
  color: #7c3aed;
}

/* ==========================================================================
   Experience Story Cards
   ========================================================================== */
.experience-section {
  padding: 4.5rem 0;
  border-bottom: 1px solid #f1f5f9;
}

.section-intro {
  text-align: center;
  max-width: 700px;
  margin: 0 auto 3rem auto;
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

.section-title {
  font-size: clamp(1.65rem, 2.5vw, 2.25rem);
  font-weight: 800;
  color: #0f172a;
  letter-spacing: -0.02em;
  line-height: 1.25;
  margin: 0;
}

.experience-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 1.5rem;
}

@media (min-width: 768px) {
  .experience-grid {
    grid-template-columns: repeat(3, 1fr);
  }
}

.story-card {
  background-color: #ffffff;
  border: 1px solid #e2e8f0;
  border-radius: 1.25rem;
  padding: 1.75rem;
  box-shadow: 0 4px 16px -2px rgba(15, 23, 42, 0.05);
  display: flex;
  flex-direction: column;
  transition: transform 0.2s ease, box-shadow 0.2s ease;
}

.story-card:hover {
  transform: translateY(-3px);
  box-shadow: 0 12px 28px -4px rgba(15, 23, 42, 0.08);
}

.story-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 1.25rem;
}

.story-icon-box {
  width: 42px;
  height: 42px;
  border-radius: 10px;
  background-color: #f5f3ff;
  color: #7c3aed;
  display: flex;
  align-items: center;
  justify-content: center;
}

.story-badge {
  font-size: 0.7rem;
  font-weight: 700;
  text-transform: uppercase;
  color: #64748b;
  background-color: #f8fafc;
  padding: 0.2rem 0.55rem;
  border-radius: 9999px;
  border: 1px solid #e2e8f0;
}

.story-title {
  font-size: 1.15rem;
  font-weight: 800;
  color: #0f172a;
  margin: 0 0 0.65rem 0;
}

.story-desc {
  font-size: 0.9rem;
  line-height: 1.6;
  color: #64748b;
  margin: 0;
}

/* ==========================================================================
   Split Layout: Guia na Esquerda + Formulário na Direita
   ========================================================================== */
.join-split-section {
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

.guide-heading {
  font-size: clamp(1.5rem, 2.3vw, 2.1rem);
  font-weight: 800;
  color: #0f172a;
  letter-spacing: -0.02em;
  margin: 0.35rem 0 0.85rem 0;
  line-height: 1.25;
}

.guide-lead {
  font-size: 0.95rem;
  line-height: 1.6;
  color: #64748b;
  margin: 0 0 1.75rem 0;
}

.guide-card {
  background-color: #ffffff;
  border: 1px solid #e2e8f0;
  border-radius: 1rem;
  padding: 1.45rem;
  margin-bottom: 1.25rem;
  box-shadow: 0 2px 8px rgba(15, 23, 42, 0.04);
}

.guide-card-head {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  margin-bottom: 1rem;
}

.head-icon {
  flex-shrink: 0;
}

.purple-icon {
  color: #7c3aed;
}

.emerald-icon {
  color: #059669;
}

.guide-card-title {
  font-size: 0.95rem;
  font-weight: 800;
  color: #0f172a;
  margin: 0;
}

.guide-list {
  list-style: none;
  padding: 0;
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: 0.65rem;
}

.guide-item {
  display: flex;
  align-items: flex-start;
  gap: 0.6rem;
  font-size: 0.875rem;
  line-height: 1.5;
  color: #334155;
}

.check-purple {
  color: #7c3aed;
  flex-shrink: 0;
  margin-top: 0.15rem;
}

.check-emerald {
  color: #10b981;
  flex-shrink: 0;
  margin-top: 0.15rem;
}

.team-quote {
  border-left: 3px solid #7c3aed;
  padding-left: 1rem;
  margin: 2rem 0 0 0;
}

.team-quote p {
  font-size: 0.925rem;
  font-style: italic;
  color: #475569;
  line-height: 1.6;
  margin: 0 0 0.35rem 0;
}

.team-quote cite {
  font-size: 0.8rem;
  font-weight: 700;
  color: #7c3aed;
  font-style: normal;
}

/* Card do Formulário */
.form-surface-card {
  background-color: #ffffff;
  border: 1px solid #e2e8f0;
  border-radius: 1.5rem;
  padding: 2.25rem;
  box-shadow: 0 12px 36px -8px rgba(15, 23, 42, 0.08);
}

.form-top-title {
  margin-bottom: 1.75rem;
  padding-bottom: 1.25rem;
  border-bottom: 1px solid #f1f5f9;
}

.form-main-title {
  font-size: 1.4rem;
  font-weight: 800;
  color: #0f172a;
  margin: 0 0 0.35rem 0;
}

.form-main-sub {
  font-size: 0.875rem;
  color: #64748b;
  margin: 0;
}

.active-form {
  display: flex;
  flex-direction: column;
  gap: 1.25rem;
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

.input-group {
  display: flex;
  flex-direction: column;
  gap: 0.4rem;
}

.input-label {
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

.input-control {
  width: 100%;
  padding: 0.65rem 0.85rem;
  border-radius: 0.65rem;
  border: 1px solid #cbd5e1;
  background-color: #ffffff;
  color: #0f172a;
  font-size: 0.875rem;
  transition: border-color 0.15s ease, box-shadow 0.15s ease;
  outline: none;
}

.input-control:focus {
  border-color: #7c3aed;
  box-shadow: 0 0 0 3px rgba(124, 58, 237, 0.12);
}

.textarea-control {
  resize: vertical;
  min-height: 70px;
}

.age-hint {
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  font-size: 0.75rem;
  color: #d97706;
  margin-top: 0.2rem;
}

/* Chips Clicáveis */
.chips-container {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
}

.chip-button {
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  padding: 0.4rem 0.75rem;
  border-radius: 9999px;
  background-color: #f8fafc;
  border: 1px solid #e2e8f0;
  color: #475569;
  font-size: 0.8125rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.15s ease;
}

.chip-button:hover {
  background-color: #f1f5f9;
  border-color: #cbd5e1;
}

.chip-button.active {
  background-color: #f5f3ff;
  border-color: #7c3aed;
  color: #7c3aed;
  font-weight: 700;
}

.chip-check {
  color: #7c3aed;
}

.chip-icon {
  color: #64748b;
}

.form-submit-row {
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
  margin-top: 0.5rem;
}

.submit-button {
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

.submit-button:hover:not(:disabled) {
  background-color: #6d28d9;
  transform: translateY(-1px);
}

.submit-button:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

.security-caption {
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  font-size: 0.75rem;
  color: #64748b;
}

.sec-icon {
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
