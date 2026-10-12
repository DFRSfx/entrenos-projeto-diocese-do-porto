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
  CheckCircle2,
  Lock,
  FileCheck2
} from '@lucide/vue'

const participateAreas = [
  {
    num: '01',
    icon: GraduationCap,
    title: 'Ações de Formação e Preparação',
    desc: 'Sessões práticas e dinâmicas sobre escuta ativa, relacionamento interpessoal compassivo e regras estritas de salvaguarda de pessoas vulneráveis.'
  },
  {
    num: '02',
    icon: Users,
    title: 'Atividades Comunitárias em Grupo',
    desc: 'Dinamização de caminhadas suaves no centro de Sermonde, encontros de convívio intergeracional e dinâmicas temáticas nos espaços paroquiais.'
  },
  {
    num: '03',
    icon: Smartphone,
    title: 'Sessões de Literacia Digital Prática',
    desc: 'Apoio paciente e individualizado aos mais velhos para tirar dúvidas simples no telemóvel, telefonar aos familiares e navegar com segurança.'
  },
  {
    num: '04',
    icon: PhoneCall,
    title: 'Chamadas Regulares de Acompanhamento',
    desc: 'Conversas telefónicas de proximidade e escuta atenta, realizadas sempre em regime de dupla ou sob supervisão da coordenação do projeto.'
  },
  {
    num: '05',
    icon: Sparkles,
    title: 'Partilha de Memórias e Tradições',
    desc: 'Recolha respeitosa de memórias orais, histórias antigas de Sermonde, receitas e saberes tradicionais transmitidos entre gerações.'
  },
  {
    num: '06',
    icon: Clock,
    title: 'Reuniões de Reflexão e Melhoria',
    desc: 'Encontros periódicos de equipa para partilha de impressões, apoio mútuo entre jovens e aperfeiçoamento contínuo das ações.'
  }
]

const volunteerProfile = [
  'Vontade de estar presente e capacidade comprovada de escuta com respeito, empatia e paciência',
  'Disponibilidade regular de cerca de 2 horas por semana ou quinzenalmente',
  'Respeito rigoroso pelo código de conduta, regulamento de salvaguarda e privacidade (RGPD)',
  'Para menores de 18 anos: autorização formal expressa e por escrito dos encarregados de educação',
  'Espírito de equipa e colaboração com a comunidade paroquial e os parceiros sociais de Sermonde'
]
</script>

<template>
  <div class="participate-page">
    <!-- Header Institucional -->
    <section class="page-hero">
      <div class="container">
        <div class="hero-kicker-row">
          <span class="badge-pill">Voluntariado Comunitário</span>
          <span class="kicker-sep" aria-hidden="true">|</span>
          <span class="kicker-sub">Grupo de Jovens de Sermonde · Diocese do Porto</span>
        </div>
        <h1 class="page-title">Jovens que escolhem estar presentes.</h1>
        <p class="page-intro">
          O projeto prevê a participação ativa de jovens que queiram disponibilizar tempo, escuta,
          competências digitais e presença humana genuína junto dos idosos de Sermonde.
        </p>
      </div>
    </section>

    <!-- Áreas de Atuação -->
    <section class="involvement-section">
      <div class="container">
        <SectionTitle
          kicker="Âmbitos de Intervenção"
          title="Atividades onde a tua presença faz a diferença"
          subtitle="Não são exigidos conhecimentos técnicos avançados: a paciência, a simpatia e o respeito são as competências mais valiosas."
        />

        <div class="involvement-grid">
          <article
            v-for="area in participateAreas"
            :key="area.title"
            class="involvement-card"
          >
            <div class="involvement-card-head">
              <span class="area-index">{{ area.num }}</span>
              <component :is="area.icon" :size="18" class="area-icon" aria-hidden="true" />
            </div>
            <h3 class="involvement-title">{{ area.title }}</h3>
            <p class="involvement-desc">{{ area.desc }}</p>
          </article>
        </div>
      </div>
    </section>

    <!-- Perfil e Requisitos do Voluntário -->
    <section class="profile-section">
      <div class="container">
        <div class="profile-card">
          <div class="profile-header">
            <ShieldCheck :size="24" class="profile-icon" aria-hidden="true" />
            <div>
              <span class="badge-pill">Compromisso Ético</span>
              <h2 class="profile-title">Estatuto e Perfil do Voluntário EntreNós</h2>
            </div>
          </div>

          <p class="profile-subtitle">
            O trabalho de proximidade com pessoas idosas requer maturidade cívica, sensibilidade e respeito rigoroso pelas normas:
          </p>

          <div class="profile-list">
            <div v-for="item in volunteerProfile" :key="item" class="profile-item">
              <CheckCircle2 :size="16" class="check-icon" aria-hidden="true" />
              <span>{{ item }}</span>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Estado Atual & Simulação de Formulário -->
    <section class="signup-status-section">
      <div class="container">
        <div class="signup-card">
          <div class="status-badge-wrapper">
            <span class="badge-pill">Fase de Candidatura Diocesana</span>
          </div>

          <h2 class="signup-heading">Processo de Inscrição de Jovens</h2>
          <p class="signup-description">
            O período oficial de inscrições será aberto apenas após a validação da entidade parceira
            e a homologação da equipa responsável da Paróquia de Sermonde.
            Nesta fase de concurso, o sítio web é estritamente demonstrativo e não procede ao registo de dados.
          </p>

          <!-- Formulário Demonstrativo Bloqueado -->
          <form class="demo-form" @submit.prevent>
            <div class="form-grid">
              <div class="form-field">
                <label for="fake-name" class="field-label">Nome completo (exemplo ilustrativo):</label>
                <input
                  id="fake-name"
                  type="text"
                  class="field-input"
                  placeholder="Nome do jovem candidato"
                  disabled
                  aria-disabled="true"
                />
              </div>

              <div class="form-field">
                <label for="fake-age" class="field-label">Idade (exemplo ilustrativo):</label>
                <input
                  id="fake-age"
                  type="text"
                  class="field-input"
                  placeholder="Ex: 17 anos (requer autorização paternal)"
                  disabled
                  aria-disabled="true"
                />
              </div>
            </div>

            <div class="field-note-alert">
              <Lock :size="18" class="lock-icon" aria-hidden="true" />
              <p class="alert-note-text">
                <strong>Salvaguarda e RGPD:</strong> O formulário eletrónico estará operacional
                somente após a conclusão dos procedimentos formais de salvaguarda, designação do adulto
                de referência e celebração do protocolo social paroquial.
              </p>
            </div>

            <div class="form-actions">
              <button
                type="button"
                class="btn btn-primary"
                disabled
                aria-disabled="true"
                title="Inscrições ativas após a fase de homologação oficial"
              >
                Inscrições brevemente disponíveis
              </button>

              <RouterLink to="/como-funciona" class="btn btn-secondary">
                Consultar metodologia do projeto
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

.involvement-section {
  padding: 4.5rem 0;
  background-color: var(--color-bg);
}

.involvement-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 1.25rem;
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
  background-color: #ffffff;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-xs);
  padding: 1.5rem 1.4rem;
  display: flex;
  flex-direction: column;
}

.involvement-card-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 0.85rem;
  padding-bottom: 0.5rem;
  border-bottom: 1px dashed var(--color-border);
}

.area-index {
  font-family: var(--font-sans);
  font-size: 0.75rem;
  font-weight: 800;
  color: var(--color-accent);
}

.area-icon {
  color: var(--color-primary);
}

.involvement-title {
  font-family: var(--font-serif);
  font-size: 1.15rem;
  font-weight: 600;
  color: var(--color-primary-dark);
  margin-bottom: 0.5rem;
  line-height: 1.35;
}

.involvement-desc {
  font-size: 0.885rem;
  color: var(--color-text-muted);
  line-height: 1.6;
  margin: 0;
}

/* Perfil */
.profile-section {
  padding: 3rem 0;
  background-color: #ffffff;
  border-top: 1px solid var(--color-border);
  border-bottom: 1px solid var(--color-border);
}

.profile-card {
  max-width: 960px;
  margin: 0 auto;
}

.profile-header {
  display: flex;
  align-items: flex-start;
  gap: 1rem;
  margin-bottom: 1rem;
}

.profile-icon {
  color: var(--color-primary);
  flex-shrink: 0;
  margin-top: 0.2rem;
}

.profile-title {
  font-family: var(--font-serif);
  font-size: 1.45rem;
  font-weight: 600;
  color: var(--color-primary-dark);
  margin-top: 0.35rem;
  margin-bottom: 0;
}

.profile-subtitle {
  font-size: 0.95rem;
  color: var(--color-text-muted);
  margin-bottom: 1.75rem;
  line-height: 1.6;
}

.profile-list {
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
}

.profile-item {
  display: flex;
  align-items: baseline;
  gap: 0.75rem;
  font-size: 0.925rem;
  color: var(--color-text);
  line-height: 1.55;
  background-color: var(--color-bg);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-xs);
  padding: 0.85rem 1.25rem;
}

.check-icon {
  color: var(--color-success);
  flex-shrink: 0;
  margin-top: 0.15rem;
}

/* Formulário Bloqueado */
.signup-status-section {
  padding: 4.5rem 0 2rem 0;
  background-color: var(--color-bg);
}

.signup-card {
  background-color: #ffffff;
  border: 1px solid var(--color-border);
  border-left: 4px solid var(--color-primary);
  border-radius: var(--radius-xs);
  padding: 2.75rem 2.25rem;
  max-width: 960px;
  margin: 0 auto;
  box-shadow: var(--shadow-sm);
}

.status-badge-wrapper {
  margin-bottom: 1rem;
}

.signup-heading {
  font-family: var(--font-serif);
  font-size: 1.65rem;
  font-weight: 600;
  color: var(--color-primary-dark);
  margin-bottom: 0.65rem;
}

.signup-description {
  font-size: 0.95rem;
  color: var(--color-text-muted);
  line-height: 1.65;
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
  gap: 0.45rem;
}

.field-label {
  font-family: var(--font-sans);
  font-size: 0.8125rem;
  font-weight: 700;
  color: var(--color-text);
}

.field-input {
  padding: 0.75rem 1rem;
  border-radius: var(--radius-xs);
  border: 1px solid var(--color-border);
  background-color: var(--color-bg);
  color: var(--color-text-light);
  font-family: inherit;
  font-size: 0.9rem;
}

.field-note-alert {
  display: flex;
  align-items: flex-start;
  gap: 0.85rem;
  background-color: var(--color-gold-bg);
  border: 1px solid var(--color-gold-border);
  border-radius: var(--radius-xs);
  padding: 1.15rem 1.35rem;
}

.lock-icon {
  color: var(--color-gold);
  flex-shrink: 0;
  margin-top: 0.15rem;
}

.alert-note-text {
  font-size: 0.885rem;
  color: #553f14;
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
