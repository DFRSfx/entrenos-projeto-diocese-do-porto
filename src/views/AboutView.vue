<script setup lang="ts">
import { RouterLink } from 'vue-router'
import SectionTitle from '@/components/SectionTitle.vue'
import {
  Church,
  Users,
  Compass,
  Award,
  Sparkles,
  Heart,
  ShieldCheck,
  Leaf,
  FileCheck2,
  ExternalLink
} from '@lucide/vue'

const values = [
  {
    icon: Heart,
    title: 'Presença e Escuta',
    desc: 'Acreditamos que o dom mais precioso que um jovem pode oferecer a uma pessoa idosa é a atenção plena, a escuta carinhosa e o tempo partilhado.'
  },
  {
    icon: Users,
    title: 'Encontro Intergeracional',
    desc: 'Construir pontes entre gerações: os jovens trazem energia e literacia digital; os mais velhos transmitem sabedoria de vida, identidade e memória.'
  },
  {
    icon: Compass,
    title: 'Inclusão Digital Compassiva',
    desc: 'A tecnologia é um instrumento facilitador e nunca um fim em si mesma. O foco está sempre na dignidade e na aproximação das pessoas.'
  },
  {
    icon: ShieldCheck,
    title: 'Segurança e Salvaguarda',
    desc: 'Protegemos rigorosamente os nossos jovens e os nossos seniores através de acompanhamento adulto, consentimentos formais e regras claras.'
  },
  {
    icon: Leaf,
    title: 'Ecologia Integral',
    desc: 'Inspirados na Encíclica Laudato Si’ do Papa Francisco, combatemos a cultura do descarte humano e promovemos o cuidado fraterno pelos mais frágeis.'
  }
]

const identityFields = [
  { label: 'Iniciativa', value: 'Projeto EntreNós' },
  { label: 'Grupo Promotor', value: 'Grupo de Jovens de Sermonde' },
  { label: 'Paróquia', value: 'Paróquia de Sermonde (São Pedro)' },
  { label: 'Localidade', value: 'Sermonde, Vila Nova de Gaia, Diocese do Porto' },
  { label: 'Contexto Oficial', value: 'Concurso de Ideias "Atreve-te a Sonhar!" — 4.ª Edição' },
  { label: 'Entidade Organizadora', value: 'Secretariado Diocesano da Pastoral da Juventude (SDPJ Porto)' },
  { label: 'Adulto de Referência', value: 'A indicar na ficha final de submissão do concurso' },
  { label: 'Entidade Parceira', value: 'Em articulação local (instituição social / conferência vicentina)' }
]
</script>

<template>
  <div class="about-page">
    <!-- Header Banner -->
    <section class="page-hero">
      <div class="container">
        <span class="badge-pill">Identidade & Missão</span>
        <h1 class="page-title">Um projeto que nasce em Sermonde.</h1>
        <p class="page-intro">
          O <strong>EntreNós</strong> é uma proposta do Grupo de Jovens de Sermonde, da Paróquia de Sermonde (São Pedro),
          criada no âmbito da 4.ª edição do concurso de ideias <em>"Atreve-te a Sonhar!"</em> da Diocese do Porto.
        </p>
      </div>
    </section>

    <!-- Institutional Identity Sheet -->
    <section class="identity-section">
      <div class="container">
        <div class="identity-card card-base">
          <div class="identity-header">
            <div class="identity-icon-box" aria-hidden="true">
              <Church :size="28" />
            </div>
            <div>
              <span class="badge-pill">Ficha do Projeto</span>
              <h2 class="identity-heading">Enquadramento Institucional e Comunitário</h2>
            </div>
          </div>

          <div class="identity-table-grid">
            <div
              v-for="item in identityFields"
              :key="item.label"
              class="identity-field-item"
            >
              <span class="field-label">{{ item.label }}</span>
              <span class="field-val">{{ item.value }}</span>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Values Grid -->
    <section class="values-section">
      <div class="container">
        <SectionTitle
          kicker="O que nos move"
          title="Valores e princípios fundamentais"
          subtitle="O espírito evangélico de proximidade vicinal e serviço comunitário traduzido em ação prática."
        />

        <div class="values-grid">
          <div
            v-for="val in values"
            :key="val.title"
            class="card-base value-card"
          >
            <div class="value-icon-box" aria-hidden="true">
              <component :is="val.icon" :size="24" />
            </div>
            <h3 class="value-title">{{ val.title }}</h3>
            <p class="value-desc">{{ val.desc }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Context of the Competition -->
    <section class="competition-section">
      <div class="container">
        <div class="contest-box">
          <div class="contest-icon-box" aria-hidden="true">
            <Award :size="36" />
          </div>

          <div class="contest-content">
            <span class="badge-pill">Diocese do Porto</span>
            <h2 class="contest-title">Concurso de Ideias "Atreve-te a Sonhar!"</h2>
            <p class="contest-text">
              Promovido pelo Secretariado Diocesano da Pastoral da Juventude da Diocese do Porto,
              o concurso desafia os jovens a apresentarem propostas concretas de transformação evangélica,
              solidária e ecológica nas suas paróquias. O EntreNós traduz este sonho na freguesia de Sermonde,
              unindo a juventude aos mais velhos para que ninguém fique para trás.
            </p>

            <div class="contest-actions">
              <RouterLink to="/impacto" class="btn btn-primary">
                Ver metas e impacto esperado
              </RouterLink>
              <RouterLink to="/demo" class="btn btn-secondary">
                Ver protótipo funcional
              </RouterLink>
            </div>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped>
.about-page {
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

.identity-section {
  padding: 4rem 0 2rem 0;
  background-color: var(--color-bg);
}

.identity-card {
  max-width: 950px;
  margin: 0 auto;
  padding: 2.5rem;
}

.identity-header {
  display: flex;
  align-items: flex-start;
  gap: 1.25rem;
  margin-bottom: 2rem;
  padding-bottom: 1.5rem;
  border-bottom: 1px solid var(--color-border);
}

.identity-icon-box {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 52px;
  height: 52px;
  border-radius: 12px;
  background-color: var(--color-primary-subtle);
  color: var(--color-primary);
  flex-shrink: 0;
}

.identity-heading {
  font-size: 1.45rem;
  font-weight: 800;
  color: var(--color-primary-dark);
  margin-top: 0.35rem;
  margin-bottom: 0;
}

.identity-table-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 1rem;
}

@media (min-width: 640px) {
  .identity-table-grid {
    grid-template-columns: 1fr 1fr;
  }
}

.identity-field-item {
  background-color: var(--color-surface-subtle);
  border: 1px solid var(--color-border-subtle);
  border-radius: var(--radius-sm);
  padding: 1rem 1.25rem;
  display: flex;
  flex-direction: column;
  gap: 0.35rem;
}

.field-label {
  font-size: 0.75rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.04em;
  color: var(--color-text-light);
}

.field-val {
  font-size: 0.95rem;
  font-weight: 600;
  color: var(--color-primary-dark);
  line-height: 1.4;
}

.values-section {
  padding: 5rem 0;
  background-color: var(--color-surface);
  border-top: 1px solid var(--color-border);
  border-bottom: 1px solid var(--color-border);
}

.values-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 1.5rem;
}

@media (min-width: 640px) {
  .values-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (min-width: 1024px) {
  .values-grid {
    grid-template-columns: repeat(3, 1fr);
  }
}

.value-card {
  display: flex;
  flex-direction: column;
}

.value-icon-box {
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

.value-title {
  font-size: 1.2rem;
  font-weight: 700;
  color: var(--color-primary-dark);
  margin-bottom: 0.65rem;
}

.value-desc {
  font-size: 0.95rem;
  color: var(--color-text-muted);
  line-height: 1.55;
  margin: 0;
}

.competition-section {
  padding: 4rem 0 2rem 0;
  background-color: var(--color-bg);
}

.contest-box {
  display: flex;
  flex-direction: column;
  gap: 2rem;
  background: linear-gradient(135deg, var(--color-primary-dark) 0%, #3f194e 100%);
  color: #ffffff;
  border-radius: var(--radius-lg);
  padding: 3rem 2.5rem;
  max-width: 950px;
  margin: 0 auto;
}

@media (min-width: 768px) {
  .contest-box {
    flex-direction: row;
    align-items: flex-start;
  }
}

.contest-icon-box {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 64px;
  height: 64px;
  border-radius: 18px;
  background-color: rgba(255, 255, 255, 0.12);
  color: #ffccd5;
  flex-shrink: 0;
  border: 1px solid rgba(255, 255, 255, 0.2);
}

.contest-content {
  flex: 1;
}

.contest-title {
  color: #ffffff;
  font-size: clamp(1.6rem, 2.5vw, 2.1rem);
  font-weight: 800;
  margin-top: 0.65rem;
  margin-bottom: 1rem;
}

.contest-text {
  color: #ede7f2;
  font-size: 1.05rem;
  line-height: 1.6;
  margin-bottom: 2rem;
}

.contest-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 1rem;
}
</style>
