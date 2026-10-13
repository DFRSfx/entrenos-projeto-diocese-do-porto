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
    <!-- Cabeçalho Hero Minimalista (2026) -->
    <section class="page-hero">
      <div class="container hero-container">
        <div class="hero-badge">
          <span class="badge-dot"></span>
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

        <!-- Coluna de Ficha Informativa Institucional (Card Estilo shadcn/ui) -->
        <aside class="parish-card">
          <div class="parish-card-header">
            <div class="parish-icon-box" aria-hidden="true">
              <Church :size="22" />
            </div>
            <div>
              <h2 class="parish-card-title">Ficha do Projeto</h2>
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

    <!-- Princípios e Valores (Cards Minimalistas 21st.dev) -->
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
            <div class="value-card-body">
              <div class="value-icon-box">
                <component :is="val.icon" :size="20" class="value-icon" aria-hidden="true" />
              </div>
              <h3 class="value-title">{{ val.title }}</h3>
              <p class="value-desc">{{ val.desc }}</p>
            </div>
          </article>
        </div>

        <!-- Banner de Ação Rápida (Pílula e Glassmorphism) -->
        <div class="about-actions-banner">
          <div class="actions-content">
            <h3 class="actions-title">Queres fazer parte desta história em Sermonde?</h3>
            <p class="actions-desc">Podes participar como voluntário jovem ou pedir apoio para um familiar idoso.</p>
          </div>

          <div class="actions-buttons">
            <RouterLink to="/participar" class="action-pill-primary">
              <span>Quero ser Voluntário</span>
              <ArrowRight :size="15" aria-hidden="true" />
            </RouterLink>

            <RouterLink to="/pedir-apoio" class="action-pill-secondary">
              <PhoneCall :size="15" aria-hidden="true" />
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
   Base e Layout da Página (Design 2026 Minimalista & Editorial)
   ========================================================================== */
.about-page {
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

.page-intro em {
  color: var(--color-brand);
  font-style: italic;
  font-weight: 600;
}

/* ==========================================================================
   Origem & Ficha Informativa
   ========================================================================== */
.story-section {
  padding: 5rem 0;
  border-bottom: 1px solid var(--color-border);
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
    gap: 3.5rem;
  }
}

.story-p {
  font-size: 1.05rem;
  color: #475569;
  line-height: 1.7;
  margin: 0 0 1.25rem 0;
}

.story-p em {
  color: var(--color-brand);
  font-style: italic;
  font-weight: 600;
}

.story-highlights {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
  margin-top: 1.5rem;
}

.highlight-item {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  padding: 0.75rem 1rem;
  background-color: rgba(255, 255, 255, 0.85);
  backdrop-filter: blur(8px);
  border: 1px solid var(--color-border);
  border-radius: 0.85rem;
  font-size: 0.9rem;
  font-weight: 600;
  color: #334155;
}

.check-icon {
  color: #10b981;
  flex-shrink: 0;
}

/* Ficha Informativa (Card shadcn/ui) */
.parish-card {
  background-color: rgba(255, 255, 255, 0.95);
  backdrop-filter: blur(16px);
  -webkit-backdrop-filter: blur(16px);
  border: 1px solid var(--color-border);
  border-radius: 1.75rem;
  padding: 2.25rem 1.75rem;
  box-shadow: 0 20px 40px -15px rgba(15, 23, 42, 0.05);
}

.parish-card-header {
  display: flex;
  align-items: center;
  gap: 0.85rem;
  margin-bottom: 1.75rem;
}

.parish-icon-box {
  width: 44px;
  height: 44px;
  border-radius: 12px;
  background-color: var(--color-brand-subtle);
  border: 1px solid var(--color-brand-border);
  color: var(--color-brand);
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.parish-card-title {
  font-size: 1.15rem;
  font-weight: 800;
  color: var(--color-text);
  margin: 0;
  line-height: 1.2;
}

.parish-card-sub {
  font-size: 0.75rem;
  color: var(--color-text-muted);
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.05em;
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
  gap: 0.2rem;
  padding-bottom: 0.75rem;
  border-bottom: 1px solid var(--color-border);
}

.detail-row:last-child {
  border-bottom: none;
  padding-bottom: 0;
}

.detail-label {
  font-size: 0.75rem;
  font-weight: 700;
  color: var(--color-text-muted);
  text-transform: uppercase;
  letter-spacing: 0.04em;
}

.detail-val {
  font-size: 0.9375rem;
  font-weight: 600;
  color: var(--color-text);
  margin: 0;
}

/* ==========================================================================
   Princípios e Valores (Cards Minimalistas 21st.dev)
   ========================================================================== */
.values-section {
  padding: 5rem 0;
  border-bottom: 1px solid var(--color-border);
}

.values-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 1.25rem;
  margin-top: 2.75rem;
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

.value-card:hover {
  transform: translateY(-3px);
  border-color: var(--color-brand-border);
  box-shadow: 0 14px 30px -8px rgba(76, 29, 149, 0.08);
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
  background-color: var(--color-brand-subtle);
  border: 1px solid var(--color-brand-border);
  color: var(--color-brand);
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 1.25rem;
  flex-shrink: 0;
}

.value-title {
  font-size: 1.05rem;
  font-weight: 700;
  color: var(--color-text);
  margin: 0 0 0.5rem 0;
  line-height: 1.35;
}

.value-desc {
  font-size: 0.875rem;
  color: var(--color-text-muted);
  line-height: 1.6;
  margin: 0;
}

/* Banner de Ações */
.about-actions-banner {
  margin-top: 4rem;
  background-color: rgba(255, 255, 255, 0.95);
  backdrop-filter: blur(16px);
  border: 1px solid var(--color-border);
  border-radius: 1.75rem;
  padding: 2.25rem 2rem;
  display: flex;
  flex-direction: column;
  gap: 1.75rem;
  box-shadow: 0 20px 40px -15px rgba(15, 23, 42, 0.05);
}

@media (min-width: 768px) {
  .about-actions-banner {
    flex-direction: row;
    align-items: center;
    justify-content: space-between;
    padding: 2.5rem 3rem;
  }
}

.actions-title {
  font-size: 1.35rem;
  font-weight: 800;
  color: var(--color-text);
  margin: 0 0 0.35rem 0;
  letter-spacing: -0.02em;
}

.actions-desc {
  font-size: 0.95rem;
  color: var(--color-text-muted);
  margin: 0;
  line-height: 1.5;
}

.actions-buttons {
  display: flex;
  flex-wrap: wrap;
  gap: 0.85rem;
  flex-shrink: 0;
}

.action-pill-primary {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.75rem 1.6rem;
  border-radius: 9999px;
  background-color: var(--color-brand);
  color: #ffffff;
  font-size: 0.9rem;
  font-weight: 700;
  text-decoration: none;
  box-shadow: 0 4px 14px rgba(76, 29, 149, 0.25);
  transition: all 0.2s cubic-bezier(0.16, 1, 0.3, 1);
}

.action-pill-primary:hover {
  background-color: var(--color-brand-dark);
  transform: translateY(-1px);
}

.action-pill-secondary {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.75rem 1.4rem;
  border-radius: 9999px;
  background-color: #ffffff;
  color: var(--color-text);
  border: 1px solid var(--color-border);
  font-size: 0.9rem;
  font-weight: 600;
  text-decoration: none;
  transition: all 0.2s cubic-bezier(0.16, 1, 0.3, 1);
}

.action-pill-secondary:hover {
  background-color: var(--color-bg);
  border-color: var(--color-brand-border);
  color: var(--color-brand);
  transform: translateY(-1px);
}
</style>
