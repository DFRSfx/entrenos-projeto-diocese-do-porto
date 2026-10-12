<script setup lang="ts">
import { RouterLink } from 'vue-router'
import SectionTitle from '@/components/SectionTitle.vue'
import {
  Church,
  Users,
  Compass,
  Heart,
  ShieldCheck,
  Sparkles,
  ArrowRight,
  PhoneCall,
  CheckCircle2
} from 'lucide-vue-next'

const values = [
  {
    icon: Heart,
    title: 'Presença e Escuta',
    desc: 'Ouvir com carinho, dar atenção plena e partilhar tempo sem pressas nem distrações.'
  },
  {
    icon: Users,
    title: 'Aproximação Entre Gerações',
    desc: 'Unir a alegria e a familiaridade digital dos jovens à sabedoria e memórias dos mais velhos.'
  },
  {
    icon: Compass,
    title: 'Inclusão Digital Descomplicada',
    desc: 'Usar o telemóvel para aproximar famílias com paciência, passo a passo e sem termos difíceis.'
  },
  {
    icon: ShieldCheck,
    title: 'Segurança e Salvaguarda',
    desc: 'Acompanhamento constante por adultos e respeito pelas regras paroquiais e familiares.'
  }
]

const identityFields = [
  { label: 'Nome do Projeto', value: 'EntreNós' },
  { label: 'Grupo Promotor', value: 'Grupo de Jovens de Sermonde' },
  { label: 'Comunidade', value: 'Paróquia de São Pedro de Sermonde' },
  { label: 'Localização', value: 'Vila Nova de Gaia · Diocese do Porto' },
  { label: 'Iniciativa', value: '4.ª Edição "Atreve-te a Sonhar!"' },
  { label: 'Enquadramento', value: 'Pastoral da Juventude (SDPJ Porto)' }
]
</script>

<template>
  <div class="about-page">
    <!-- Cabeçalho Principal (Page Hero) -->
    <section class="page-hero">
      <div class="container">
        <div class="hero-badge">
          <Sparkles :size="14" class="badge-icon" />
          <span>História e Enquadramento · Sermonde</span>
        </div>

        <h1 class="page-title">Sobre a iniciativa EntreNós</h1>
        <p class="page-intro">
          Uma resposta fraterna e comunitária do Grupo de Jovens de Sermonde ao desafio do concurso diocesano 
          <em>"Atreve-te a Sonhar!"</em> para promover a cidadania ativa e o combate à solidão na nossa paróquia.
        </p>
      </div>
    </section>

    <!-- Origem do Projeto & Ficha Informativa -->
    <section class="story-section">
      <div class="container story-container">
        <!-- Coluna de Texto Narrativo -->
        <div class="story-text">
          <SectionTitle
            kicker="Origem do Projeto"
            title="Como nasceu a ideia na nossa paróquia?"
            subtitle="Na freguesia de Sermonde, os jovens sentiram o desejo de criar uma ponte prática com a população sénior."
          />

          <p class="story-p">
            Ao observar o dia a dia da nossa terra, apercebemo-nos de quantos idosos passam longas horas sem companhia e enfrentam dificuldades para utilizar o telemóvel para falar com os filhos e netos.
          </p>

          <p class="story-p">
            Inspirados pelo desafio <em>"Atreve-te a Sonhar!"</em> da Pastoral Juvenil da Diocese do Porto, estruturámos um projeto de proximidade: duplas de voluntários jovens que dedicam o seu tempo para conversar, dar uma caminhada amigável e ensinar a usar a tecnologia com paciência.
          </p>

          <div class="story-highlights">
            <div class="highlight-item">
              <CheckCircle2 :size="18" class="check-icon" />
              <span>Acompanhamento seguro em duplas de voluntários</span>
            </div>
            <div class="highlight-item">
              <CheckCircle2 :size="18" class="check-icon" />
              <span>Apoio gratuito sob supervisão da paróquia</span>
            </div>
          </div>
        </div>

        <!-- Coluna de Ficha Informativa Institucional -->
        <aside class="parish-card">
          <div class="parish-card-header">
            <div class="parish-icon-box" aria-hidden="true">
              <Church :size="22" />
            </div>
            <div>
              <h3 class="parish-card-title">Ficha do Projeto</h3>
              <span class="parish-card-sub">Dados de Enquadramento</span>
            </div>
          </div>

          <dl class="parish-details">
            <div v-for="item in identityFields" :key="item.label" class="detail-row">
              <dt class="detail-label">{{ item.label }}</dt>
              <dd class="detail-val">{{ item.value }}</dd>
            </div>
          </dl>
        </aside>
      </div>
    </section>

    <!-- Princípios e Valores -->
    <section class="values-section">
      <div class="container">
        <SectionTitle
          kicker="Os Nossos Princípios"
          title="Valores que nos guiam em cada visita"
          subtitle="O EntreNós baseia-se na doutrina social cristã, na solidariedade intergeracional e no respeito pela dignidade humana."
        />

        <div class="values-grid">
          <article
            v-for="val in values"
            :key="val.title"
            class="value-card"
          >
            <div class="value-accent-line" aria-hidden="true"></div>

            <div class="value-card-body">
              <div class="value-icon-box">
                <component :is="val.icon" :size="22" class="value-icon" aria-hidden="true" />
              </div>
              <h3 class="value-title">{{ val.title }}</h3>
              <p class="value-desc">{{ val.desc }}</p>
            </div>
          </article>
        </div>

        <!-- Rodapé de Ação Rápida -->
        <div class="about-actions-banner">
          <div class="actions-content">
            <h3 class="actions-title">Queres fazer parte desta história em Sermonde?</h3>
            <p class="actions-desc">Podes participar como voluntário jovem ou pedir apoio para um familiar idoso.</p>
          </div>

          <div class="actions-buttons">
            <RouterLink to="/participar" class="btn btn-primary">
              <span>Quero ser Voluntário</span>
              <ArrowRight :size="16" aria-hidden="true" />
            </RouterLink>

            <RouterLink to="/pedir-apoio" class="btn btn-secondary">
              <PhoneCall :size="16" aria-hidden="true" />
              <span>Pedir Apoio</span>
            </RouterLink>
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
.about-page {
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

.page-intro em {
  color: #7c3aed;
  font-style: normal;
  font-weight: 600;
}

/* ==========================================================================
   Origem & Ficha Informativa
   ========================================================================== */
.story-section {
  padding: 4.5rem 0;
  border-bottom: 1px solid #e7e5e4;
}

.story-container {
  display: grid;
  grid-template-columns: 1fr;
  gap: 3rem;
  align-items: start;
}

@media (min-width: 960px) {
  .story-container {
    grid-template-columns: 1.35fr 1fr;
    gap: 4rem;
  }
}

.story-p {
  font-size: 1.05rem;
  color: #44403c;
  line-height: 1.7;
  margin-bottom: 1.25rem;
}

.story-p em {
  color: #6b21a8;
  font-weight: 600;
  font-style: normal;
}

.story-highlights {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
  margin-top: 1.75rem;
  padding-top: 1.25rem;
  border-top: 1px solid #e7e5e4;
}

.highlight-item {
  display: flex;
  align-items: center;
  gap: 0.6rem;
  font-size: 0.95rem;
  font-weight: 600;
  color: #1c1917;
}

.check-icon {
  color: #7c3aed;
  flex-shrink: 0;
}

/* Ficha Informativa */
.parish-card {
  background-color: #ffffff;
  border: 1px solid #e7e5e4;
  border-radius: 24px;
  padding: 2rem;
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.03);
}

.parish-card-header {
  display: flex;
  align-items: center;
  gap: 0.85rem;
  margin-bottom: 1.5rem;
  padding-bottom: 1.25rem;
  border-bottom: 1px solid #f5f5f4;
}

.parish-icon-box {
  width: 44px;
  height: 44px;
  border-radius: 12px;
  background-color: #f5f3ff;
  color: #7c3aed;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.parish-card-title {
  font-size: 1.2rem;
  font-weight: 800;
  color: #1c1917;
  margin: 0;
  line-height: 1.2;
}

.parish-card-sub {
  font-size: 0.8125rem;
  color: #78716c;
}

.parish-details {
  display: flex;
  flex-direction: column;
  gap: 1rem;
  margin: 0;
}

.detail-row {
  display: flex;
  flex-direction: column;
  gap: 0.15rem;
}

.detail-label {
  font-size: 0.725rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  color: #78716c;
}

.detail-val {
  font-size: 0.95rem;
  color: #1c1917;
  font-weight: 600;
  margin: 0;
}

/* ==========================================================================
   Valores e Princípios
   ========================================================================== */
.values-section {
  padding: 4.5rem 0 5.5rem 0;
  background-color: #ffffff;
}

.values-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 1.5rem;
  margin-top: 2.75rem;
  margin-bottom: 3.5rem;
}

@media (min-width: 640px) {
  .values-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (min-width: 1024px) {
  .values-grid {
    grid-template-columns: repeat(4, 1fr);
    gap: 1.25rem;
  }
}

.value-card {
  position: relative;
  background-color: #fafaf9;
  border: 1px solid #e7e5e4;
  border-radius: 20px;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  transition: all 0.25s cubic-bezier(0.16, 1, 0.3, 1);
}

.value-card:hover {
  transform: translateY(-4px);
  background-color: #ffffff;
  border-color: #ddd6fe;
  box-shadow: 0 12px 24px -6px rgba(124, 58, 237, 0.12);
}

.value-accent-line {
  height: 4px;
  width: 100%;
  background: linear-gradient(90deg, #7c3aed 0%, #a855f7 100%);
  opacity: 0.7;
}

.value-card-body {
  padding: 1.75rem 1.5rem;
  display: flex;
  flex-direction: column;
  flex-grow: 1;
}

.value-icon-box {
  width: 42px;
  height: 42px;
  border-radius: 12px;
  background-color: #f5f3ff;
  color: #7c3aed;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 1.25rem;
  flex-shrink: 0;
}

.value-title {
  font-size: 1.125rem;
  font-weight: 700;
  color: #1c1917;
  margin: 0 0 0.5rem 0;
  line-height: 1.3;
}

.value-desc {
  font-size: 0.9rem;
  color: #57534e;
  line-height: 1.55;
  margin: 0;
}

/* Banner de Ação no Rodapé da Página */
.about-actions-banner {
  background-color: #fafaf9;
  border: 1px solid #e7e5e4;
  border-radius: 20px;
  padding: 2rem 2.25rem;
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
  align-items: flex-start;
  justify-content: space-between;
}

@media (min-width: 768px) {
  .about-actions-banner {
    flex-direction: row;
    align-items: center;
  }
}

.actions-title {
  font-size: 1.25rem;
  font-weight: 800;
  color: #1c1917;
  margin: 0 0 0.25rem 0;
}

.actions-desc {
  font-size: 0.925rem;
  color: #57534e;
  margin: 0;
}

.actions-buttons {
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
  flex-shrink: 0;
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
  padding: 0.75rem 1.35rem;
  font-size: 0.925rem;
  white-space: nowrap;
}

.btn-primary {
  background-color: #7c3aed;
  color: #ffffff;
  box-shadow: 0 4px 12px rgba(124, 58, 237, 0.25);
}

.btn-primary:hover {
  background-color: #6d28d9;
  transform: translateY(-2px);
  box-shadow: 0 6px 16px rgba(124, 58, 237, 0.35);
}

.btn-secondary {
  background-color: #ffffff;
  color: #334155;
  border: 1px solid #cbd5e1;
}

.btn-secondary:hover {
  background-color: #f8fafc;
  border-color: #7c3aed;
  color: #7c3aed;
}
</style>