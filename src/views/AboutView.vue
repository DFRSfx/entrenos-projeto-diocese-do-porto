<script setup lang="ts">
import { RouterLink } from 'vue-router'
import SectionTitle from '@/components/SectionTitle.vue'
import {
  Church,
  Users,
  Compass,
  Heart,
  ShieldCheck,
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
    title: 'Cidadania Ativa',
    desc: 'Estimular a responsabilidade social da juventude de Sermonde como força viva de transformação.'
  },
  {
    icon: ShieldCheck,
    title: 'Respeito e Dignidade',
    desc: 'Preservar a intimidade do lar, a autonomia individual e as decisões de cada pessoa sénior.'
  }
]
</script>

<template>
  <div class="about-page">
    <!-- Cabeçalho Hero Minimalista (2026) -->
    <section class="page-hero">
      <div class="container hero-container">
        <div class="hero-badge">
          <span class="badge-dot"></span>
          <span>Identidade e Raízes Comunitárias · Sermonde</span>
        </div>

        <h1 class="page-title">
          Um projeto com raízes profundas na nossa terra.
        </h1>
        <p class="page-intro">
          O <strong>EntreNós</strong> nasce do olhar atento do Grupo de Jovens de Sermonde sobre os idosos da sua freguesia. Uma resposta solidária, humana e sustentável para o concurso <em>"Atreve-te a Sonhar!"</em> da Diocese do Porto.
        </p>
      </div>
    </section>

    <!-- Contexto e Ficha de Enquadramento (Card Estilo shadcn/ui) -->
    <section class="context-section">
      <div class="container context-grid">
        <article class="text-block">
          <SectionTitle
            kicker="A Origem da Ideia"
            title="Porquê o EntreNós em Sermonde?"
            subtitle="Uma resposta concreta a um desafio partilhado por muitas famílias na nossa comunidade."
          />

          <div class="prose">
            <p>
              Sermonde é uma freguesia acolhedora de Vila Nova de Gaia com uma população sénior significativa. Muitos dos nossos idosos vivem sozinhos durante o dia, enfrentando não apenas a solidão, mas também a barreira crescente do acesso às novas tecnologias.
            </p>
            <p>
              Em vez de encarar a juventude e a velhice como mundos distantes, o projeto <strong>EntreNós</strong> propõe uma ponte: os jovens levam carinho, escuta e literacia digital descomplicada; os idosos partilham sabedoria, tradições e as memórias da nossa terra.
            </p>
            <p>
              Apoiado pela Paróquia de Sermonde e pelos seus animadores pastorais, o projeto cumpre todas as salvaguardas de proteção, consentimento e supervisão adulta contínua.
            </p>
          </div>
        </article>

        <!-- Ficha Resumo do Projeto (Card Glassmorphic) -->
        <aside class="project-card">
          <div class="card-top">
            <div class="card-badge">Ficha do Projeto</div>
            <h2 class="card-title">EntreNós · Sermonde</h2>
            <p class="card-meta">Projeto Intergeracional Paroquial</p>
          </div>

          <div class="card-details">
            <div class="detail-item">
              <span class="detail-label">Promotor</span>
              <span class="detail-value">Grupo de Jovens de Sermonde</span>
            </div>
            <div class="detail-item">
              <span class="detail-label">Enquadramento</span>
              <span class="detail-value">Paróquia de Sermonde · Diocese do Porto</span>
            </div>
            <div class="detail-item">
              <span class="detail-label">Iniciativa</span>
              <span class="detail-value">4.ª Edição «Atreve-te a Sonhar!» (SDPJ Porto)</span>
            </div>
            <div class="detail-item">
              <span class="detail-label">Localização</span>
              <span class="detail-value">Sermonde, Vila Nova de Gaia</span>
            </div>
            <div class="detail-item">
              <span class="detail-label">Fase Operacional</span>
              <span class="detail-value text-emerald">Piloto de 3 Meses (Sem Custos)</span>
            </div>
          </div>
        </aside>
      </div>
    </section>

    <!-- Valores Fundamentais (Cards 21st.dev) -->
    <section class="values-section">
      <div class="container">
        <SectionTitle
          kicker="Pilares de Atuação"
          title="Os nossos valores orientadores"
          subtitle="Os princípios humanos que orientam cada visita, cada chamada e cada encontro."
        />

        <div class="values-grid">
          <article v-for="val in values" :key="val.title" class="value-card">
            <div class="value-card-body">
              <div class="value-icon-box">
                <component :is="val.icon" :size="20" class="value-icon" aria-hidden="true" />
              </div>
              <h3 class="value-title">{{ val.title }}</h3>
              <p class="value-desc">{{ val.desc }}</p>
            </div>
          </article>
        </div>
      </div>
    </section>

    <!-- Apelo à Ação / Envolvimento Comunitário -->
    <section class="about-cta-section">
      <div class="container">
        <div class="cta-banner">
          <div class="cta-content">
            <h2 class="cta-title">Queres apoiar ou participar nesta missão?</h2>
            <p class="cta-desc">
              Se és jovem em Sermonde e queres doar parte do teu tempo, ou se conheces um idoso que beneficiaria da nossa companhia, junta-te a nós.
            </p>
          </div>

          <div class="cta-actions">
            <RouterLink to="/participar" class="action-pill-primary">
              <span>Quero ser Voluntário</span>
              <ArrowRight :size="15" aria-hidden="true" />
            </RouterLink>
            <RouterLink to="/pedir-apoio" class="action-pill-secondary">
              <PhoneCall :size="14" aria-hidden="true" />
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
   Page Hero Minimalista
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

.page-intro strong {
  color: var(--color-brand);
  font-weight: 700;
}

/* ==========================================================================
   Contexto e Ficha de Enquadramento (Grid Editorial)
   ========================================================================== */
.context-section {
  padding: 5rem 0;
  border-bottom: 1px solid var(--color-border);
}

.context-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 3.5rem;
  align-items: start;
}

@media (min-width: 1024px) {
  .context-grid {
    grid-template-columns: 1.2fr 0.8fr;
  }
}

.prose {
  font-size: 1rem;
  color: #334155;
  line-height: 1.75;
  display: flex;
  flex-direction: column;
  gap: 1.25rem;
  margin-top: 1.5rem;
}

.project-card {
  background-color: rgba(255, 255, 255, 0.95);
  backdrop-filter: blur(16px);
  -webkit-backdrop-filter: blur(16px);
  border: 1px solid var(--color-border);
  border-radius: 1.75rem;
  padding: 2.25rem 2rem;
  box-shadow: 0 20px 40px -15px rgba(15, 23, 42, 0.05);
}

.card-top {
  margin-bottom: 1.75rem;
  padding-bottom: 1.25rem;
  border-bottom: 1px solid var(--color-border);
}

.card-badge {
  display: inline-block;
  font-size: 0.75rem;
  font-weight: 800;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: var(--color-brand);
  background-color: var(--color-brand-subtle);
  border: 1px solid var(--color-brand-border);
  padding: 0.22rem 0.65rem;
  border-radius: 9999px;
  margin-bottom: 0.75rem;
}

.card-title {
  font-size: 1.45rem;
  font-weight: 800;
  color: var(--color-text);
  margin: 0;
}

.card-meta {
  font-size: 0.875rem;
  color: var(--color-text-muted);
  margin: 0.25rem 0 0 0;
}

.card-details {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.detail-item {
  display: flex;
  flex-direction: column;
  gap: 0.2rem;
}

.detail-label {
  font-size: 0.75rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  color: #64748b;
}

.detail-value {
  font-size: 0.95rem;
  font-weight: 600;
  color: #1e293b;
}

.text-emerald {
  color: #059669;
}

/* ==========================================================================
   Valores (Cards Minimalistas 21st.dev)
   ========================================================================== */
.values-section {
  padding: 5rem 0;
  border-bottom: 1px solid var(--color-border);
}

.values-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 1.5rem;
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
  position: relative;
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
  padding: 2rem 1.75rem;
  display: flex;
  flex-direction: column;
  flex-grow: 1;
}

.value-icon-box {
  width: 44px;
  height: 44px;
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
  font-size: 1.15rem;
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

/* ==========================================================================
   Banner CTA Minimalista
   ========================================================================== */
.about-cta-section {
  padding: 5rem 0 6rem 0;
}

.cta-banner {
  background-color: rgba(255, 255, 255, 0.94);
  backdrop-filter: blur(14px);
  border: 1px solid var(--color-brand-border);
  border-radius: 1.75rem;
  padding: 2.5rem 2rem;
  display: flex;
  flex-direction: column;
  gap: 1.75rem;
  box-shadow: 0 16px 36px -12px rgba(76, 29, 149, 0.08);
}

@media (min-width: 1024px) {
  .cta-banner {
    flex-direction: row;
    align-items: center;
    justify-content: space-between;
    padding: 3rem 3.5rem;
  }
}

.cta-content {
  flex: 1;
}

.cta-title {
  font-size: 1.45rem;
  font-weight: 800;
  color: var(--color-text);
  letter-spacing: -0.02em;
  margin: 0 0 0.4rem 0;
}

.cta-desc {
  font-size: 0.95rem;
  color: var(--color-text-muted);
  line-height: 1.6;
  margin: 0;
}

.cta-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 0.85rem;
  align-items: center;
}

.action-pill-primary {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.75rem 1.4rem;
  border-radius: 9999px;
  background-color: var(--color-brand);
  color: #ffffff;
  font-size: 0.875rem;
  font-weight: 700;
  text-decoration: none;
  box-shadow: 0 4px 12px rgba(76, 29, 149, 0.2);
  transition: all 0.2s cubic-bezier(0.16, 1, 0.3, 1);
}

.action-pill-primary:hover {
  background-color: var(--color-brand-dark);
  transform: translateY(-1px);
}

.action-pill-secondary {
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
  padding: 0.75rem 1.25rem;
  border-radius: 9999px;
  background-color: #ffffff;
  color: var(--color-text);
  border: 1px solid var(--color-border);
  font-size: 0.875rem;
  font-weight: 600;
  text-decoration: none;
  transition: all 0.2s cubic-bezier(0.16, 1, 0.3, 1);
}

.action-pill-secondary:hover {
  background-color: var(--color-bg);
  border-color: var(--color-brand-border);
}
</style>
