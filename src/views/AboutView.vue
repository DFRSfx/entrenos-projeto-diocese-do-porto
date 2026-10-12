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
  ExternalLink,
  BookOpen
} from '@lucide/vue'

const values = [
  {
    num: '01',
    icon: Heart,
    title: 'Presença, Escuta e Afeto',
    desc: 'O dom mais precioso que um jovem pode oferecer a uma pessoa idosa é a atenção plena, a escuta carinhosa e o tempo partilhado sem pressa.'
  },
  {
    num: '02',
    icon: Users,
    title: 'Comunhão Intergeracional',
    desc: 'Construir pontes vivas: os jovens trazem energia e literacia digital prática; os seniores transmitem sabedoria de vida, identidade e memória paroquial.'
  },
  {
    num: '03',
    icon: Compass,
    title: 'Inclusão Digital Compassiva',
    desc: 'A tecnologia é um instrumento facilitador e nunca um fim. O foco permanece inalterável na dignidade, no bem-estar e na aproximação entre pessoas.'
  },
  {
    num: '04',
    icon: ShieldCheck,
    title: 'Salvaguarda e Responsabilidade',
    desc: 'Proteção escrupulosa de jovens e seniores através de acompanhamento adulto qualificado, autorizações expressas e limites operacionais claros.'
  },
  {
    num: '05',
    icon: Leaf,
    title: 'Ecologia Humana e Fraternidade',
    desc: 'Inspirados na Encíclica Laudato Si’ do Papa Francisco, combatemos a cultura do descartável e afirmamos que nenhuma pessoa idosa pode ser esquecida.'
  }
]

const identityFields = [
  { label: 'Denominação do Projeto', value: 'Projeto EntreNós' },
  { label: 'Entidade Promotora', value: 'Grupo de Jovens de Sermonde' },
  { label: 'Enquadramento Paroquial', value: 'Paróquia de São Pedro de Sermonde' },
  { label: 'Circunscrição Diocesana', value: 'Diocese do Porto (Vila Nova de Gaia)' },
  { label: 'Contexto e Finalidade', value: '4.ª Edição do Concurso de Ideias "Atreve-te a Sonhar!"' },
  { label: 'Organização do Concurso', value: 'Secretariado Diocesano da Pastoral da Juventude (SDPJ Porto)' },
  { label: 'Adulto de Referência', value: 'A indicar formalmente na ficha de submissão do concurso' },
  { label: 'Articulação Comunitária', value: 'Em articulação com a rede vicinal e social de Sermonde' }
]
</script>

<template>
  <div class="about-page">
    <!-- Header Institucional -->
    <section class="page-hero">
      <div class="container">
        <div class="hero-kicker-row">
          <span class="badge-pill">Memória Descritiva</span>
          <span class="kicker-sep" aria-hidden="true">|</span>
          <span class="kicker-sub">Diocese do Porto · Comunidade de Sermonde</span>
        </div>
        <h1 class="page-title">Um projeto que nasce em Sermonde.</h1>
        <p class="page-intro">
          O <strong>EntreNós</strong> é uma iniciativa intergeracional concebida pelo <strong>Grupo de Jovens de Sermonde</strong>,
          da <strong>Paróquia de São Pedro de Sermonde</strong>, no âmbito da 4.ª edição do concurso de ideias
          <em>"Atreve-te a Sonhar!"</em> da Diocese do Porto.
        </p>
      </div>
    </section>

    <!-- Ficha de Enquadramento Institucional -->
    <section class="identity-section">
      <div class="container">
        <div class="identity-card">
          <div class="identity-header">
            <div class="identity-icon-box" aria-hidden="true">
              <Church :size="24" />
            </div>
            <div>
              <span class="badge-pill">Ficha Técnica da Candidatura</span>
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

    <!-- Princípios e Valores Fundamentais -->
    <section class="values-section">
      <div class="container">
        <SectionTitle
          kicker="Doutrina Social e Princípios"
          title="Valores e princípios fundamentais"
          subtitle="O espírito evangélico de proximidade vicinal e serviço comunitário traduzido em ação prática."
        />

        <div class="values-grid">
          <article
            v-for="val in values"
            :key="val.title"
            class="value-card"
          >
            <div class="value-card-head">
              <span class="value-index">{{ val.num }}</span>
              <component :is="val.icon" :size="18" class="value-icon" aria-hidden="true" />
            </div>
            <h3 class="value-title">{{ val.title }}</h3>
            <p class="value-desc">{{ val.desc }}</p>
          </article>
        </div>
      </div>
    </section>

    <!-- Contexto do Concurso "Atreve-te a Sonhar!" -->
    <section class="competition-section">
      <div class="container">
        <div class="contest-formal-card">
          <div class="contest-head-row">
            <Award :size="24" class="contest-icon" aria-hidden="true" />
            <span class="contest-kicker">Secretariado Diocesano da Pastoral da Juventude · Porto</span>
          </div>

          <h2 class="contest-title">4.ª Edição do Concurso "Atreve-te a Sonhar!"</h2>
          <p class="contest-text">
            O concurso desafia as comunidades juvenis da Diocese do Porto a conceberem projetos
            de intervenção pastoral, social e ecológica que dêem testemunho de fé e cidadania ativa.
            O <strong>EntreNós</strong> materializa esse sonho em Sermonde: uma resposta concreta que
            coloca os jovens ao serviço dos mais velhos, combatendo a solidão e criando raízes que unem gerações.
          </p>

          <div class="contest-actions">
            <RouterLink to="/impacto" class="btn btn-primary">
              Consultar metas e indicadores do piloto
            </RouterLink>
            <RouterLink to="/demo" class="btn btn-secondary">
              Aceder ao ambiente de demonstração
            </RouterLink>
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

.identity-section {
  padding: 4.5rem 0;
  background-color: var(--color-bg);
}

.identity-card {
  max-width: 960px;
  margin: 0 auto;
  background-color: #ffffff;
  border: 1px solid var(--color-border);
  border-top: 4px solid var(--color-primary);
  border-radius: var(--radius-xs);
  padding: 2.5rem 2.25rem;
  box-shadow: var(--shadow-sm);
}

.identity-header {
  display: flex;
  align-items: flex-start;
  gap: 1rem;
  margin-bottom: 1.75rem;
  padding-bottom: 1.25rem;
  border-bottom: 1px solid var(--color-border);
}

.identity-icon-box {
  color: var(--color-primary);
  flex-shrink: 0;
  margin-top: 0.2rem;
}

.identity-heading {
  font-family: var(--font-serif);
  font-size: 1.45rem;
  font-weight: 600;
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
  background-color: var(--color-bg);
  border: 1px solid var(--color-border-subtle);
  border-radius: var(--radius-xs);
  padding: 0.95rem 1.15rem;
  display: flex;
  flex-direction: column;
  gap: 0.3rem;
}

.field-label {
  font-family: var(--font-sans);
  font-size: 0.72rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  color: var(--color-text-light);
}

.field-val {
  font-size: 0.925rem;
  font-weight: 600;
  color: var(--color-primary-dark);
  line-height: 1.45;
}

/* Princípios */
.values-section {
  padding: 4.5rem 0;
  background-color: #ffffff;
  border-top: 1px solid var(--color-border);
  border-bottom: 1px solid var(--color-border);
}

.values-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 1.25rem;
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
  background-color: var(--color-bg);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-xs);
  padding: 1.5rem 1.4rem;
  display: flex;
  flex-direction: column;
}

.value-card-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 0.85rem;
  padding-bottom: 0.5rem;
  border-bottom: 1px dashed var(--color-border);
}

.value-index {
  font-family: var(--font-sans);
  font-size: 0.75rem;
  font-weight: 800;
  color: var(--color-accent);
}

.value-icon {
  color: var(--color-primary);
}

.value-title {
  font-family: var(--font-serif);
  font-size: 1.15rem;
  font-weight: 600;
  color: var(--color-primary-dark);
  margin-bottom: 0.5rem;
  line-height: 1.35;
}

.value-desc {
  font-size: 0.885rem;
  color: var(--color-text-muted);
  line-height: 1.6;
  margin: 0;
}

/* Concurso */
.competition-section {
  padding: 4.5rem 0 2rem 0;
  background-color: var(--color-bg);
}

.contest-formal-card {
  background-color: #ffffff;
  border: 1px solid var(--color-gold-border);
  border-left: 4px solid var(--color-gold);
  border-radius: var(--radius-xs);
  padding: 2.75rem 2.25rem;
  max-width: 960px;
  margin: 0 auto;
  box-shadow: var(--shadow-sm);
}

.contest-head-row {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  margin-bottom: 1rem;
}

.contest-icon {
  color: var(--color-gold);
}

.contest-kicker {
  font-family: var(--font-sans);
  font-size: 0.78rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  color: #634a17;
}

.contest-title {
  font-family: var(--font-serif);
  font-size: 1.65rem;
  font-weight: 600;
  color: var(--color-primary-dark);
  margin-bottom: 0.85rem;
}

.contest-text {
  font-size: 0.95rem;
  color: var(--color-text-muted);
  line-height: 1.68;
  margin-bottom: 2rem;
}

.contest-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 1rem;
}
</style>
