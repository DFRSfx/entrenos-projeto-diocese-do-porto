<script setup lang="ts">
import { RouterLink } from 'vue-router'
import {
  ArrowRight,
  Heart,
  Smartphone,
  ShieldCheck
} from '@lucide/vue'

const highlights = [
  {
    icon: Heart,
    title: 'Companhia e Escuta',
    desc: 'Conversas regulares e chamadas para quebrar a solidão de quem vive isolado.'
  },
  {
    icon: Smartphone,
    title: 'Apoio Prático no Telemóvel',
    desc: 'Ajuda paciente para videochamadas com a família, ver fotografias e tirar dúvidas.'
  },
  {
    icon: ShieldCheck,
    title: 'Segurança Garantida',
    desc: 'Visitas sempre em duplas de jovens, com autorização e supervisão de adultos.'
  }
]
</script>

<template>
  <section class="hero-section" aria-labelledby="hero-title">
    <div class="container hero-container">
      <!-- Coluna Principal (Texto e Ações) -->
      <div class="hero-main">
        <span class="badge-clean hero-badge">
          Paróquia de São Pedro de Sermonde · Diocese do Porto
        </span>

        <h1 id="hero-title" class="hero-title">
          Aproximamos jovens e idosos na comunidade de Sermonde.
        </h1>

        <p class="hero-intro">
          O <strong>EntreNós</strong> é uma iniciativa de voluntariado que junta os jovens da paróquia
          a quem passa os dias com pouca companhia. Partilhamos tempo, conversa e ajuda simples para usar o telemóvel.
        </p>

        <!-- Ações com CTA Claro -->
        <div class="hero-actions">
          <RouterLink to="/participar" class="btn btn-primary hero-cta-btn">
            <span>Quero ser Voluntário</span>
            <ArrowRight :size="18" aria-hidden="true" />
          </RouterLink>

          <RouterLink to="/como-funciona" class="btn btn-secondary">
            Como Funciona o Apoio
          </RouterLink>
        </div>

        <p class="hero-footnote">
          Iniciativa do Grupo de Jovens de Sermonde para o concurso <em>"Atreve-te a Sonhar!"</em> da Pastoral Juvenil da Diocese do Porto.
        </p>
      </div>

      <!-- Coluna Lateral (Espaço de Destaque com Respiro) -->
      <aside class="hero-sidebar" aria-label="Resumo do projeto">
        <div class="card-clean highlight-card">
          <h2 class="highlight-title">O que fazemos em Sermonde:</h2>

          <ul class="clean-list">
            <li v-for="item in highlights" :key="item.title" class="highlight-item">
              <component :is="item.icon" :size="20" class="highlight-icon" aria-hidden="true" />
              <div>
                <strong class="highlight-item-title">{{ item.title }}</strong>
                <p class="highlight-item-desc">{{ item.desc }}</p>
              </div>
            </li>
          </ul>

          <div class="highlight-footer">
            <RouterLink to="/pedir-apoio" class="secondary-link">
              Conhece um familiar idoso que precise de apoio? Saiba mais →
            </RouterLink>
          </div>
        </div>
      </aside>
    </div>
  </section>
</template>

<style scoped>
.hero-section {
  padding: 5rem 0 5.5rem 0;
  background-color: var(--color-bg);
  border-bottom: 1px solid var(--color-border);
}

.hero-container {
  display: grid;
  grid-template-columns: 1fr;
  gap: 3rem;
  align-items: center;
}

@media (min-width: 960px) {
  .hero-container {
    grid-template-columns: 1.3fr 1fr;
    gap: 4rem;
  }
}

.hero-main {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  text-align: left;
}

.hero-badge {
  margin-bottom: 1.25rem;
}

.hero-title {
  margin-bottom: 1.25rem;
  color: var(--color-text);
  line-height: 1.2;
}

.hero-intro {
  font-size: 1.15rem;
  color: var(--color-text-muted);
  line-height: 1.65;
  margin-bottom: 2.25rem;
  max-width: 620px;
}

.hero-intro strong {
  color: var(--color-brand);
}

.hero-actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 1rem;
  margin-bottom: 1.75rem;
}

.hero-cta-btn {
  font-size: 1rem;
  padding: 0.8rem 1.6rem;
}

.hero-footnote {
  font-size: 0.8125rem;
  color: var(--color-text-light);
  line-height: 1.5;
  margin: 0;
}

/* Coluna Lateral */
.highlight-card {
  background-color: var(--color-bg-alt);
  border-color: var(--color-border);
  padding: 2.25rem;
  border-left: 4px solid var(--color-brand);
}

.highlight-title {
  font-size: 1.2rem;
  color: var(--color-text);
  margin-bottom: 1.5rem;
  font-weight: 700;
}

.highlight-item {
  display: flex;
  align-items: flex-start;
  gap: 0.85rem;
}

.highlight-icon {
  color: var(--color-brand);
  flex-shrink: 0;
  margin-top: 0.2rem;
}

.highlight-item-title {
  display: block;
  font-size: 0.975rem;
  color: var(--color-text);
  margin-bottom: 0.2rem;
}

.highlight-item-desc {
  font-size: 0.885rem;
  color: var(--color-text-muted);
  line-height: 1.5;
  margin: 0;
}

.highlight-footer {
  margin-top: 1.75rem;
  padding-top: 1.25rem;
  border-top: 1px solid var(--color-border);
}

.secondary-link {
  font-size: 0.885rem;
  font-weight: 600;
  color: var(--color-brand);
  text-decoration: none;
}

.secondary-link:hover {
  text-decoration: underline;
}
</style>
