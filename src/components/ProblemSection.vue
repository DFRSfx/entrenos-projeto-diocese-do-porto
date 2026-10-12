<script setup lang="ts">
import SectionTitle from '@/components/SectionTitle.vue'
import {
  FileText,
  UserX,
  WifiOff,
  HeartCrack,
  Compass,
  Quote
} from '@lucide/vue'

const diagnosticAreas = [
  {
    num: '01',
    icon: UserX,
    title: 'Solidão e Isolamento na Freguesia',
    description:
      'Em muitas habitações de Sermonde vivem pessoas idosas com reduzida ou nula interação diária. Dias inteiros sem diálogo aumentam a deterioração cognitiva e a sensação de esquecimento.'
  },
  {
    num: '02',
    icon: WifiOff,
    title: 'Fosso Digital e Perda de Autonomia',
    description:
      'A transição para serviços públicos digitais e a dependência de smartphones geram desamparo. Tarefas simples como marcar uma consulta ou ver fotografias dos netos tornam-se barreiras instransponíveis.'
  },
  {
    num: '03',
    icon: HeartCrack,
    title: 'Pobreza Relacional Silenciosa',
    description:
      'A vulnerabilidade não se esgota nas carências económicas materiais. A pobreza de vínculos fraternos é uma das formas mais dolorosas de marginalização contemporânea.'
  },
  {
    num: '04',
    icon: Compass,
    title: 'Mobilização da Juventude Paroquial',
    description:
      'Existe uma generosa disponibilidade no Grupo de Jovens de Sermonde para servir a comunidade. Torna-se indispensável providenciar um quadro organizado, seguro e com adultos de referência.'
  }
]
</script>

<template>
  <section class="problem-section" aria-labelledby="problem-heading">
    <div class="container">
      <SectionTitle
        id="problem-heading"
        kicker="Diagnóstico Territorial e Social"
        title="O imperativo da proximidade na nossa comunidade"
        subtitle="A análise das necessidades locais de Sermonde evidencia que o combate ao isolamento e à exclusão digital requer presença humana e compromisso organizado."
      />

      <!-- Grelha de Diagnóstico Estruturado -->
      <div class="diagnostic-grid">
        <article
          v-for="item in diagnosticAreas"
          :key="item.title"
          class="diagnostic-card"
        >
          <div class="diagnostic-card-header">
            <span class="diagnostic-index">{{ item.num }}</span>
            <component :is="item.icon" :size="20" class="diagnostic-icon" aria-hidden="true" />
          </div>
          <h3 class="diagnostic-title">{{ item.title }}</h3>
          <p class="diagnostic-desc">{{ item.description }}</p>
        </article>
      </div>

      <!-- Citação Pastoral / Doutrina Social -->
      <div class="doctrinal-quote-box">
        <div class="quote-icon-col" aria-hidden="true">
          <Quote :size="28" />
        </div>
        <div class="quote-content-col">
          <blockquote class="doctrinal-quote">
            "A solidão dos idosos é uma das pobrezas mais graves da sociedade atual.
            Cada comunidade paroquial é chamada a ser um oásis de proximidade onde nenhuma pessoa
            seja descartada nem esquecida pelo ritmo acelerado dos tempos."
          </blockquote>
          <cite class="doctrinal-source">
            — Inspirado na reflexão da Igreja e no magistério pastoral sobre a solidariedade intergeracional
          </cite>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.problem-section {
  padding: 4.5rem 0;
  background-color: var(--color-bg);
  border-bottom: 1px solid var(--color-border);
}

.diagnostic-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 1.5rem;
  margin-bottom: 2.75rem;
}

@media (min-width: 640px) {
  .diagnostic-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (min-width: 1024px) {
  .diagnostic-grid {
    grid-template-columns: repeat(4, 1fr);
  }
}

.diagnostic-card {
  background-color: #ffffff;
  border: 1px solid var(--color-border);
  border-top: 3px solid var(--color-primary);
  border-radius: var(--radius-xs);
  padding: 1.75rem 1.5rem;
  display: flex;
  flex-direction: column;
}

.diagnostic-card-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 1.25rem;
}

.diagnostic-index {
  font-family: var(--font-sans);
  font-size: 0.8rem;
  font-weight: 800;
  color: var(--color-accent);
  letter-spacing: 0.05em;
}

.diagnostic-icon {
  color: var(--color-primary);
}

.diagnostic-title {
  font-family: var(--font-serif);
  font-size: 1.15rem;
  font-weight: 600;
  color: var(--color-primary-dark);
  margin-bottom: 0.75rem;
  line-height: 1.3;
}

.diagnostic-desc {
  font-size: 0.9rem;
  color: var(--color-text-muted);
  line-height: 1.6;
  margin: 0;
}

/* Caixa de Citação Doutrinária */
.doctrinal-quote-box {
  display: flex;
  flex-direction: column;
  gap: 1.25rem;
  background-color: #ffffff;
  border: 1px solid var(--color-border);
  border-left: 4px solid var(--color-gold);
  border-radius: var(--radius-xs);
  padding: 2rem 2.25rem;
}

@media (min-width: 768px) {
  .doctrinal-quote-box {
    flex-direction: row;
    align-items: flex-start;
  }
}

.quote-icon-col {
  color: var(--color-gold);
  flex-shrink: 0;
  margin-top: 0.2rem;
}

.quote-content-col {
  flex: 1;
}

.doctrinal-quote {
  font-family: var(--font-serif);
  font-size: 1.1rem;
  font-style: italic;
  color: var(--color-primary-dark);
  line-height: 1.65;
  margin: 0 0 0.85rem 0;
}

.doctrinal-source {
  display: block;
  font-family: var(--font-sans);
  font-size: 0.8125rem;
  font-style: normal;
  color: var(--color-text-light);
  font-weight: 600;
}
</style>
