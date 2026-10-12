<script setup lang="ts">
import { RouterLink } from 'vue-router'
import SectionTitle from '@/components/SectionTitle.vue'
import {
  Church,
  Users,
  Compass,
  Award,
  Heart,
  ShieldCheck,
  Leaf,
  CheckCircle2
} from '@lucide/vue'

const values = [
  {
    icon: Heart,
    title: 'Presença e Escuta',
    desc: 'Ouvir com carinho, dar atenção plena e partilhar tempo sem pressas nem distrações.'
  },
  {
    icon: Users,
    title: 'Aproximação Entre Gerações',
    desc: 'Unir a alegria e o conhecimento digital dos jovens à experiência e memórias dos mais velhos.'
  },
  {
    icon: Compass,
    title: 'Inclusão Digital Descomplicada',
    desc: 'Usar o telemóvel para aproximar as pessoas e as famílias, com paciência e sem termos difíceis.'
  },
  {
    icon: ShieldCheck,
    title: 'Segurança e Salvaguarda',
    desc: 'Acompanhamento constante por adultos e respeito rigoroso pelas regras paroquiais e familiares.'
  }
]

const identityFields = [
  { label: 'Nome do Projeto', value: 'EntreNós' },
  { label: 'Grupo Promotor', value: 'Grupo de Jovens de Sermonde' },
  { label: 'Comunidade Paroquial', value: 'Paróquia de São Pedro de Sermonde' },
  { label: 'Concelho e Diocese', value: 'Vila Nova de Gaia · Diocese do Porto' },
  { label: 'Iniciativa', value: '4.ª Edição do Concurso "Atreve-te a Sonhar!"' },
  { label: 'Organização Diocesana', value: 'Secretariado Diocesano da Pastoral da Juventude (SDPJ Porto)' }
]
</script>

<template>
  <div class="about-page">
    <!-- Cabeçalho -->
    <section class="page-hero">
      <div class="container">
        <span class="badge-clean">História e Enquadramento · Sermonde</span>
        <h1 class="page-title">Sobre a iniciativa EntreNós</h1>
        <p class="page-intro">
          Uma resposta fraterna do Grupo de Jovens de Sermonde ao desafio do concurso diocesano 
          <em>"Atreve-te a Sonhar!"</em> para promover uma cidadania ativa e solidária na nossa paróquia.
        </p>
      </div>
    </section>

    <!-- Origem e Motivação -->
    <section class="story-section">
      <div class="container story-container">
        <div class="story-text">
          <SectionTitle
            kicker="Origem do Projeto"
            title="Como nasceu a ideia?"
            subtitle="Na freguesia de Sermonde, muitos jovens sentiam o desejo de ajudar a comunidade de forma prática e regular."
          />
          <p class="story-p">
            Ao reparar no dia a dia da nossa freguesia, apercebemo-nos de quantos idosos passam longas horas sem companhia e enfrentam barreiras no uso do telemóvel para falar com os seus netos e filhos.
          </p>
          <p class="story-p">
            Inspirados pelo desafio <em>"Atreve-te a Sonhar!"</em>, promovido pela Pastoral Juvenil da Diocese do Porto, decidimos estruturar um projeto simples: criar duplas de voluntários que dedicam um pouco do seu tempo para conversar, dar uma caminhada e ensinar a usar o telemóvel com calma.
          </p>
        </div>

        <div class="card-clean parish-card">
          <div class="parish-card-header">
            <Church :size="24" class="parish-icon" aria-hidden="true" />
            <h3 class="parish-card-title">Ficha Informativa do Projeto</h3>
          </div>

          <dl class="parish-details">
            <div v-for="item in identityFields" :key="item.label" class="detail-row">
              <dt class="detail-label">{{ item.label }}:</dt>
              <dd class="detail-val">{{ item.value }}</dd>
            </div>
          </dl>
        </div>
      </div>
    </section>

    <!-- Valores -->
    <section class="values-section">
      <div class="container">
        <SectionTitle
          kicker="Os Nossos Princípios"
          title="Valores que nos guiam em cada visita"
          subtitle="O EntreNós baseia-se na doutrina social cristã e no respeito absoluto pela dignidade de cada pessoa."
        />

        <div class="values-grid">
          <div
            v-for="val in values"
            :key="val.title"
            class="card-clean value-card"
          >
            <div class="value-icon-box">
              <component :is="val.icon" :size="22" class="value-icon" aria-hidden="true" />
            </div>
            <h3 class="value-title">{{ val.title }}</h3>
            <p class="value-desc">{{ val.desc }}</p>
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

/* História */
.story-section {
  padding: 4rem 0;
  background-color: var(--color-bg-alt);
  border-bottom: 1px solid var(--color-border);
}

.story-container {
  display: grid;
  grid-template-columns: 1fr;
  gap: 2.5rem;
  align-items: start;
}

@media (min-width: 960px) {
  .story-container {
    grid-template-columns: 1.35fr 1fr;
    gap: 3.5rem;
  }
}

.story-p {
  font-size: 1.05rem;
  color: var(--color-text);
  line-height: 1.7;
  margin-bottom: 1.25rem;
}

.parish-card {
  padding: 2rem;
}

.parish-card-header {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  margin-bottom: 1.25rem;
  padding-bottom: 0.75rem;
  border-bottom: 1px solid var(--color-border);
}

.parish-icon {
  color: var(--color-brand);
}

.parish-card-title {
  font-size: 1.15rem;
  color: var(--color-text);
  margin: 0;
}

.parish-details {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
}

.detail-row {
  display: flex;
  flex-direction: column;
  gap: 0.15rem;
}

.detail-label {
  font-size: 0.775rem;
  font-weight: 700;
  text-transform: uppercase;
  color: var(--color-text-muted);
}

.detail-val {
  font-size: 0.95rem;
  color: var(--color-text);
  font-weight: 600;
  margin: 0;
}

/* Valores */
.values-section {
  padding: 4rem 0;
  background-color: var(--color-bg);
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
    grid-template-columns: repeat(4, 1fr);
  }
}

.value-card {
  display: flex;
  flex-direction: column;
}

.value-icon-box {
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

.value-title {
  font-size: 1.15rem;
  font-weight: 700;
  color: var(--color-text);
  margin-bottom: 0.5rem;
}

.value-desc {
  font-size: 0.925rem;
  color: var(--color-text-muted);
  line-height: 1.55;
  margin: 0;
}
</style>
