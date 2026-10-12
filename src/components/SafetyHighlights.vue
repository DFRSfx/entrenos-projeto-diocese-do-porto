<script setup lang="ts">
import { RouterLink } from 'vue-router'
import SectionTitle from '@/components/SectionTitle.vue'
import {
  ShieldAlert,
  Users2,
  FileCheck2,
  Lock,
  ArrowRight
} from '@lucide/vue'

const safetyArticles = [
  {
    code: 'ART. 1.º',
    icon: Users2,
    title: 'Salvaguarda de Menores',
    text: 'Menores de 18 anos nunca realizam visitas isoladas. Integram sempre equipas com pelo menos dois voluntários ou acompanhados por adultos com autorização prévia por escrito.'
  },
  {
    code: 'ART. 2.º',
    icon: FileCheck2,
    title: 'Triagem e Homologação Institucional',
    text: 'Nenhuma ação de voluntariado se inicia sem a validação formal da paróquia ou instituição de solidariedade social parceira que conhece a realidade familiar da pessoa.'
  },
  {
    code: 'ART. 3.º',
    icon: ShieldAlert,
    title: 'Fronteiras Claras de Atuação',
    text: 'Fica estritamente vedada a administração de medicamentos, cuidados corporais ou de enfermagem, bem como a manipulação de contas bancárias, cartões ou quantias em dinheiro.'
  },
  {
    code: 'ART. 4.º',
    icon: Lock,
    title: 'Privacidade Rigorosa (RGPD)',
    text: 'Nesta fase de demonstração, o sítio não recolhe nem processa dados pessoais de terceiros. Na fase operacional, vigorará o princípio da minimização absoluta de dados.'
  }
]
</script>

<template>
  <section class="safety-highlights-section" aria-labelledby="safety-heading">
    <div class="container">
      <SectionTitle
        id="safety-heading"
        kicker="Código de Conduta e Salvaguarda"
        title="Princípios fundamentais de proteção institucional"
        subtitle="A confiança das famílias e a dignidade das pessoas idosas assentam em normas éticas inegociáveis e formalmente reguladas."
      />

      <div class="articles-grid">
        <article
          v-for="item in safetyArticles"
          :key="item.code"
          class="article-card"
        >
          <div class="article-top-bar">
            <span class="article-code">{{ item.code }}</span>
            <component :is="item.icon" :size="18" class="article-icon" aria-hidden="true" />
          </div>
          <h3 class="article-title">{{ item.title }}</h3>
          <p class="article-text">{{ item.text }}</p>
        </article>
      </div>

      <div class="safety-cta-row">
        <RouterLink to="/seguranca" class="btn btn-secondary">
          <span>Consultar regulamento integral de salvaguarda e privacidade</span>
          <ArrowRight :size="16" aria-hidden="true" />
        </RouterLink>
      </div>
    </div>
  </section>
</template>

<style scoped>
.safety-highlights-section {
  padding: 4.5rem 0;
  background-color: var(--color-bg);
  border-bottom: 1px solid var(--color-border);
}

.articles-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 1.5rem;
  margin-bottom: 2.5rem;
}

@media (min-width: 640px) {
  .articles-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

.article-card {
  background-color: #ffffff;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-xs);
  padding: 1.75rem 1.6rem;
  display: flex;
  flex-direction: column;
}

.article-top-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 1rem;
  padding-bottom: 0.65rem;
  border-bottom: 1px solid var(--color-border-subtle);
}

.article-code {
  font-family: var(--font-sans);
  font-size: 0.75rem;
  font-weight: 800;
  color: var(--color-primary-dark);
  letter-spacing: 0.05em;
}

.article-icon {
  color: var(--color-accent);
}

.article-title {
  font-family: var(--font-serif);
  font-size: 1.15rem;
  font-weight: 600;
  color: var(--color-primary-dark);
  margin-bottom: 0.65rem;
}

.article-text {
  font-size: 0.9rem;
  color: var(--color-text-muted);
  line-height: 1.6;
  margin: 0;
}

.safety-cta-row {
  display: flex;
  justify-content: center;
}
</style>
