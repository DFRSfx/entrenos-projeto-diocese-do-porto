<script setup lang="ts">
import { RouterLink } from 'vue-router'
import SectionTitle from '@/components/SectionTitle.vue'
import {
  Users,
  GraduationCap,
  Sparkles,
  Smartphone,
  PhoneCall,
  Clock,
  ShieldCheck,
  AlertCircle,
  FileCheck,
  CheckCircle2,
  Lock
} from '@lucide/vue'

const participateAreas = [
  {
    icon: GraduationCap,
    title: 'Ações de formação e preparação',
    desc: 'Sessões práticas e dinâmicas sobre escuta ativa, relacionamento interpessoal, comunicação compassiva e salvaguarda.'
  },
  {
    icon: Users,
    title: 'Atividades comunitárias em grupo',
    desc: 'Apoio em caminhadas suaves no centro de Sermonde, dinâmicas de convívio e encontros temáticos na paróquia.'
  },
  {
    icon: Smartphone,
    title: 'Sessões de literacia digital',
    desc: 'Ajudar os mais velhos a explorar o telemóvel, tirar dúvidas simples e navegar com segurança e confiança.'
  },
  {
    icon: PhoneCall,
    title: 'Chamadas de acompanhamento',
    desc: 'Conversas telefónicas de proximidade e escuta regular, sempre em pares ou sob supervisão da coordenação.'
  },
  {
    icon: Sparkles,
    title: 'Partilha de memórias e saberes',
    desc: 'Recolha e partilha de histórias locais de Sermonde, tradições, receitas e talentos passados de geração em geração.'
  },
  {
    icon: Clock,
    title: 'Avaliação e melhoria contínua',
    desc: 'Reuniões regulares de balanço com o grupo e os adultos de referência para aperfeiçoar o percurso.'
  }
]

const volunteerProfile = [
  'Vontade de estar presente e capacidade de escuta com respeito e paciência',
  'Disponibilidade de cerca de 2 horas por semana ou quinzenalmente',
  'Respeito absoluto pelas regras de segurança, privacidade e código de conduta',
  'Se fores menor de 18 anos: autorização por escrito dos teus pais/encarregados de educação',
  'Espírito de equipa e colaboração com a comunidade paroquial e parceiros sociais'
]
</script>

<template>
  <div class="participate-page">
    <!-- Header Banner -->
    <section class="page-hero">
      <div class="container">
        <span class="badge-pill">Voluntariado Jovem</span>
        <h1 class="page-title">Jovens que escolhem estar presentes.</h1>
        <p class="page-intro">
          O projeto prevê a participação de jovens que queiram disponibilizar tempo, escuta,
          competências digitais e vontade genuína de fazer a diferença na comunidade de Sermonde.
        </p>
      </div>
    </section>

    <!-- What it involves -->
    <section class="involvement-section">
      <div class="container">
        <SectionTitle
          kicker="O que poderás fazer"
          title="Atividades onde a tua presença faz a diferença"
          subtitle="Não precisas de conhecimentos avançados: a tua paciência, sorriso e tempo são o dom mais valioso."
        />

        <div class="involvement-grid">
          <div
            v-for="area in participateAreas"
            :key="area.title"
            class="card-base involvement-card"
          >
            <div class="involvement-icon-box" aria-hidden="true">
              <component :is="area.icon" :size="24" />
            </div>
            <h3 class="involvement-title">{{ area.title }}</h3>
            <p class="involvement-desc">{{ area.desc }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Profile & Prerequisites -->
    <section class="profile-section">
      <div class="container">
        <div class="profile-card">
          <div class="profile-header">
            <ShieldCheck :size="28" class="profile-icon" aria-hidden="true" />
            <div>
              <h2 class="profile-title">Perfil e Requisitos do Voluntário EntreNós</h2>
              <p class="profile-subtitle">
                O voluntariado com pessoas seniores exige responsabilidade, sensibilidade e maturidade.
              </p>
            </div>
          </div>

          <div class="profile-list">
            <div v-for="item in volunteerProfile" :key="item" class="profile-item">
              <CheckCircle2 :size="20" class="check-icon" aria-hidden="true" />
              <span>{{ item }}</span>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Current State & Disabled Form Simulation -->
    <section class="signup-status-section">
      <div class="container">
        <div class="signup-card">
          <div class="status-badge-wrapper">
            <span class="badge-pill">Fase de Candidatura</span>
          </div>

          <h2 class="signup-heading">Inscrições para Jovens Voluntários</h2>
          <p class="signup-description">
            As inscrições serão disponibilizadas após a validação da entidade parceira e da equipa responsável.
            Nesta fase, o sítio web é apenas demonstrativo e não procede ao registo de participantes.
          </p>

          <!-- Visual Demonstration Form (Disabled) -->
          <form class="demo-form" @submit.prevent>
            <div class="form-grid">
              <div class="form-field">
                <label for="fake-name" class="field-label">Nome completo (exemplo):</label>
                <input
                  id="fake-name"
                  type="text"
                  class="field-input"
                  placeholder="Nome do jovem voluntário"
                  disabled
                  aria-disabled="true"
                />
              </div>

              <div class="form-field">
                <label for="fake-age" class="field-label">Idade (exemplo):</label>
                <input
                  id="fake-age"
                  type="text"
                  class="field-input"
                  placeholder="Ex: 17 anos (requer autorização)"
                  disabled
                  aria-disabled="true"
                />
              </div>
            </div>

            <div class="field-note-alert">
              <Lock :size="20" class="lock-icon" aria-hidden="true" />
              <p class="alert-note-text">
                <strong>Aviso de proteção de dados:</strong>
                Esta funcionalidade será disponibilizada apenas após a validação formal da entidade parceira,
                definição do adulto de referência e preparação dos procedimentos de segurança e proteção de dados (RGPD).
              </p>
            </div>

            <div class="form-actions">
              <button
                type="button"
                class="btn btn-primary"
                disabled
                aria-disabled="true"
                title="Inscrições disponíveis após validação institucional"
              >
                Inscrições brevemente disponíveis
              </button>

              <RouterLink to="/como-funciona" class="btn btn-secondary">
                Ver como funciona o percurso
              </RouterLink>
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

.involvement-section {
  padding: 5rem 0;
  background-color: var(--color-bg);
}

.involvement-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 1.5rem;
}

@media (min-width: 640px) {
  .involvement-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (min-width: 1024px) {
  .involvement-grid {
    grid-template-columns: repeat(3, 1fr);
  }
}

.involvement-card {
  display: flex;
  flex-direction: column;
}

.involvement-icon-box {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 48px;
  height: 48px;
  border-radius: 12px;
  background-color: var(--color-accent-subtle);
  color: var(--color-accent-dark);
  margin-bottom: 1.25rem;
}

.involvement-title {
  font-size: 1.15rem;
  font-weight: 700;
  color: var(--color-primary-dark);
  margin-bottom: 0.65rem;
}

.involvement-desc {
  font-size: 0.95rem;
  color: var(--color-text-muted);
  line-height: 1.55;
  margin: 0;
}

.profile-section {
  padding: 2rem 0 4rem 0;
}

.profile-card {
  background-color: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-lg);
  padding: 2.5rem;
  max-width: 900px;
  margin: 0 auto;
  box-shadow: var(--shadow-sm);
}

.profile-header {
  display: flex;
  align-items: flex-start;
  gap: 1.25rem;
  margin-bottom: 2rem;
  padding-bottom: 1.25rem;
  border-bottom: 1px solid var(--color-border);
}

.profile-icon {
  color: var(--color-primary);
  flex-shrink: 0;
  margin-top: 0.25rem;
}

.profile-title {
  font-size: 1.4rem;
  font-weight: 800;
  color: var(--color-primary-dark);
  margin-bottom: 0.35rem;
}

.profile-subtitle {
  font-size: 0.95rem;
  color: var(--color-text-muted);
  margin: 0;
}

.profile-list {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.profile-item {
  display: flex;
  align-items: baseline;
  gap: 0.85rem;
  font-size: 1rem;
  color: var(--color-text);
  line-height: 1.5;
}

.check-icon {
  color: var(--color-success);
  flex-shrink: 0;
}

.signup-status-section {
  padding: 2rem 0;
}

.signup-card {
  background-color: var(--color-surface);
  border: 2px solid var(--color-border);
  border-radius: var(--radius-lg);
  padding: 3rem 2.25rem;
  max-width: 900px;
  margin: 0 auto;
}

.status-badge-wrapper {
  margin-bottom: 1rem;
}

.signup-heading {
  font-size: 1.75rem;
  font-weight: 800;
  color: var(--color-primary-dark);
  margin-bottom: 0.75rem;
}

.signup-description {
  font-size: 1.05rem;
  color: var(--color-text-muted);
  line-height: 1.6;
  margin-bottom: 2rem;
}

.demo-form {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}

.form-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 1.25rem;
}

@media (min-width: 640px) {
  .form-grid {
    grid-template-columns: 1fr 1fr;
  }
}

.form-field {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.field-label {
  font-size: 0.9rem;
  font-weight: 700;
  color: var(--color-text);
}

.field-input {
  padding: 0.85rem 1rem;
  border-radius: var(--radius-sm);
  border: 1px solid var(--color-border);
  background-color: var(--color-bg);
  color: var(--color-text-muted);
  font-family: inherit;
  font-size: 0.95rem;
}

.field-note-alert {
  display: flex;
  align-items: flex-start;
  gap: 1rem;
  background-color: var(--color-warning-bg);
  border: 1px solid var(--color-warning-border);
  border-radius: var(--radius-sm);
  padding: 1.25rem 1.5rem;
}

.lock-icon {
  color: var(--color-warning);
  flex-shrink: 0;
  margin-top: 0.2rem;
}

.alert-note-text {
  font-size: 0.9rem;
  color: #553303;
  margin: 0;
  line-height: 1.55;
}

.form-actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 1rem;
  margin-top: 0.5rem;
}
</style>
