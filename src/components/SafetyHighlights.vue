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

const safetyPoints = [
  {
    icon: Users2,
    title: 'Proteção de Menores',
    text: 'Menores de 18 anos não realizam visitas individuais. Participam sempre em grupo, em dupla ou com um adulto responsável e com autorização escrita dos pais.'
  },
  {
    icon: FileCheck2,
    title: 'Validação Institucional',
    text: 'Nenhuma atividade ocorre sem validação prévia. Cada pessoa idosa é encaminhada por uma entidade parceira ou adulto de referência local.'
  },
  {
    icon: ShieldAlert,
    title: 'Limites Estritos de Atuação',
    text: 'Voluntários não administram medicamentos, não gerem contas bancárias nem substituem profissionais de saúde, assistência social ou emergência.'
  },
  {
    icon: Lock,
    title: 'Privacidade e RGPD',
    text: 'Nesta fase de demonstração, o sítio não recolhe nem guarda dados pessoais. Futuramente, apenas serão recolhidos os dados indispensáveis ao acompanhamento.'
  }
]
</script>

<template>
  <section class="safety-highlights-section" aria-labelledby="safety-heading">
    <div class="container">
      <SectionTitle
        id="safety-heading"
        kicker="Compromisso de Confiança"
        title="Cuidar também é garantir segurança."
        subtitle="A relação entre gerações assenta em regras claras de salvaguarda, respeito mútuo e acompanhamento institucional rigoroso."
      />

      <div class="safety-grid">
        <div
          v-for="item in safetyPoints"
          :key="item.title"
          class="card-base safety-card"
        >
          <div class="safety-icon-box" aria-hidden="true">
            <component :is="item.icon" :size="24" />
          </div>
          <h3 class="safety-title">{{ item.title }}</h3>
          <p class="safety-text">{{ item.text }}</p>
        </div>
      </div>

      <div class="safety-cta-row">
        <RouterLink to="/seguranca" class="btn btn-secondary">
          <span>Consultar todas as regras de segurança e privacidade</span>
          <ArrowRight :size="18" aria-hidden="true" />
        </RouterLink>
      </div>
    </div>
  </section>
</template>

<style scoped>
.safety-highlights-section {
  padding: 4.5rem 0;
  background-color: var(--color-bg);
}

.safety-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 1.5rem;
  margin-bottom: 2.25rem;
}

@media (min-width: 640px) {
  .safety-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

.safety-card {
  display: flex;
  flex-direction: column;
  height: 100%;
}

.safety-icon-box {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 48px;
  height: 48px;
  border-radius: var(--radius-sm);
  background-color: var(--color-accent-subtle);
  color: var(--color-accent-dark);
  margin-bottom: 1.25rem;
}

.safety-title {
  font-size: 1.2rem;
  font-weight: 700;
  color: var(--color-primary-dark);
  margin-bottom: 0.65rem;
}

.safety-text {
  font-size: 0.95rem;
  color: var(--color-text-muted);
  line-height: 1.55;
  margin: 0;
}

.safety-cta-row {
  display: flex;
  justify-content: center;
}
</style>
