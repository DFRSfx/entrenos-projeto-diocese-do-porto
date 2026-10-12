<script setup lang="ts">
import { RouterLink } from 'vue-router'
import SectionTitle from '@/components/SectionTitle.vue'
import { ArrowRight } from '@lucide/vue'

const steps = [
  {
    num: 1,
    title: '1. Pedido ou Sinalização',
    desc: 'O próprio idoso, um familiar ou vizinho entra em contacto com a paróquia para solicitar companhia ou apoio no telemóvel.'
  },
  {
    num: 2,
    title: '2. Avaliação pela Paróquia',
    desc: 'A equipa responsável confirma o pedido e organiza a melhor forma de responder com segurança e respeito pela privacidade.'
  },
  {
    num: 3,
    title: '3. Encontro em Dupla',
    desc: 'Dois jovens voluntários realizam as visitas ou sessões no espaço paroquial, sempre de forma amigável e acompanhada.'
  },
  {
    num: 4,
    title: '4. Acompanhamento Regular',
    desc: 'Mantemos contactos regulares para acompanhar a evolução, garantir o bem-estar e fortalecer os laços de amizade.'
  }
]
</script>

<template>
  <section class="how-it-works-section" aria-labelledby="steps-heading">
    <div class="container">
      <SectionTitle
        id="steps-heading"
        kicker="Passo a Passo"
        title="Como funciona o apoio em 4 passos simples"
        subtitle="Um processo direto, seguro e pensado para que qualquer pessoa idosa ou família se sinta confortável e apoiada."
      />

      <div class="steps-grid">
        <div
          v-for="step in steps"
          :key="step.num"
          class="card-clean step-card"
        >
          <div class="step-badge">Passo {{ step.num }}</div>
          <h3 class="step-title">{{ step.title }}</h3>
          <p class="step-text">{{ step.desc }}</p>
        </div>
      </div>

      <div class="steps-footer">
        <RouterLink to="/como-funciona" class="btn btn-secondary">
          <span>Ver mais detalhes sobre o processo</span>
          <ArrowRight :size="16" aria-hidden="true" />
        </RouterLink>
      </div>
    </div>
  </section>
</template>

<style scoped>
.how-it-works-section {
  padding: 5.5rem 0;
  background-color: var(--color-bg);
  border-bottom: 1px solid var(--color-border);
}

.steps-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 1.75rem;
  margin-bottom: 2.5rem;
}

@media (min-width: 640px) {
  .steps-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (min-width: 1024px) {
  .steps-grid {
    grid-template-columns: repeat(4, 1fr);
  }
}

.step-card {
  display: flex;
  flex-direction: column;
  padding: 2rem 1.75rem;
}

.step-badge {
  display: inline-block;
  align-self: flex-start;
  font-size: 0.75rem;
  font-weight: 700;
  color: var(--color-brand);
  background-color: var(--color-brand-subtle);
  border: 1px solid var(--color-brand-border);
  padding: 0.25rem 0.65rem;
  border-radius: var(--radius-sm);
  margin-bottom: 1rem;
}

.step-title {
  font-size: 1.15rem;
  color: var(--color-text);
  margin-bottom: 0.65rem;
  line-height: 1.3;
}

.step-text {
  font-size: 0.925rem;
  color: var(--color-text-muted);
  line-height: 1.6;
  margin: 0;
}

.steps-footer {
  display: flex;
  justify-content: flex-start;
}
</style>
