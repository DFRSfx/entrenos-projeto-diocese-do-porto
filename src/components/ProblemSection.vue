<script setup lang="ts">
import SectionTitle from '@/components/SectionTitle.vue'
import {
  Users,
  Smartphone,
  HeartHandshake
} from '@lucide/vue'

const challenges = [
  {
    icon: Users,
    title: 'Solidão e Isolamento Social',
    points: [
      'Muitos idosos em Sermonde passam dias inteiros sem falar com ninguém.',
      'A falta de convívio regular acelera a perda de autonomia e o desânimo.',
      'Uma simples visita semanal traz alegria e sentimento de pertença.'
    ]
  },
  {
    icon: Smartphone,
    title: 'Dificuldade com Telemóveis e Tecnologia',
    points: [
      'A transição para serviços digitais deixa muitos seniores desamparados.',
      'Dificuldades simples para marcar consultas ou ver fotos dos netos.',
      'Com paciência e carinho, os jovens ensinam passos práticos e úteis.'
    ]
  },
  {
    icon: HeartHandshake,
    title: 'Vontade dos Jovens em Servir',
    points: [
      'O Grupo de Jovens de Sermonde quer ter uma participação ativa na terra.',
      'Disponibilidade para doar 1 a 2 horas por semana à comunidade.',
      'Apoio através de um quadro organizado, seguro e com regras claras.'
    ]
  }
]
</script>

<template>
  <section class="problem-section" aria-labelledby="problem-heading">
    <div class="container">
      <SectionTitle
        id="problem-heading"
        kicker="A Realidade Local"
        title="O desafio do isolamento na nossa comunidade"
        subtitle="Identificámos na freguesia de Sermonde três realidades que justificam uma ação comunitária urgente e organizada."
      />

      <div class="challenges-grid">
        <div
          v-for="item in challenges"
          :key="item.title"
          class="card-clean challenge-card"
        >
          <div class="challenge-header">
            <component :is="item.icon" :size="24" class="challenge-icon" aria-hidden="true" />
            <h3 class="challenge-title">{{ item.title }}</h3>
          </div>

          <ul class="clean-list">
            <li v-for="point in item.points" :key="point" class="clean-list-item">
              <span class="bullet" aria-hidden="true">•</span>
              <span>{{ point }}</span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.problem-section {
  padding: 5.5rem 0;
  background-color: var(--color-bg-alt);
  border-bottom: 1px solid var(--color-border);
}

.challenges-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 2rem;
}

@media (min-width: 768px) {
  .challenges-grid {
    grid-template-columns: repeat(3, 1fr);
  }
}

.challenge-card {
  display: flex;
  flex-direction: column;
  padding: 2.25rem 2rem;
}

.challenge-header {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  margin-bottom: 1.5rem;
  padding-bottom: 1rem;
  border-bottom: 1px solid var(--color-border);
}

.challenge-icon {
  color: var(--color-brand);
  flex-shrink: 0;
}

.challenge-title {
  font-size: 1.15rem;
  font-weight: 700;
  color: var(--color-text);
  margin: 0;
  line-height: 1.3;
}

.bullet {
  color: var(--color-brand);
  font-weight: bold;
  font-size: 1.25rem;
  line-height: 1;
}
</style>
