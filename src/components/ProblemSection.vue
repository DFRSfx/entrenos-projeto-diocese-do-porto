<script setup lang="ts">
import SectionTitle from '@/components/SectionTitle.vue'
import {
  HeartCrack,
  WifiOff,
  UserX,
  Compass
} from '@lucide/vue'

const challenges = [
  {
    icon: UserX,
    title: 'Solidão e Isolamento',
    description:
      'Pessoas idosas que vivem sozinhas e passam dias inteiros sem contacto ou conversa com vizinhos ou familiares.'
  },
  {
    icon: WifiOff,
    title: 'Exclusão Digital e Barreiras',
    description:
      'Dificuldades em utilizar o telemóvel, aceder a serviços públicos essenciais, saúde ou contactar familiares distantes.'
  },
  {
    icon: HeartCrack,
    title: 'Pobreza Relacional',
    description:
      'A pobreza não é apenas económica: traduz-se também na ausência de laços comunitários e de redes de proximidade.'
  },
  {
    icon: Compass,
    title: 'Vontade Jovem por Canalizar',
    description:
      'Jovens que querem ajudar a sua comunidade mas precisam de um enquadramento organizado, seguro e com adultos de referência.'
  }
]
</script>

<template>
  <section class="problem-section" aria-labelledby="problem-heading">
    <div class="container">
      <SectionTitle
        id="problem-heading"
        kicker="Porque é necessário?"
        title="A solidão pode afastar pessoas da comunidade."
        subtitle="O isolamento relacional e a exclusão digital retiram autonomia e bem-estar. O EntreNós nasce para reconstruir pontes de proximidade em Sermonde."
      />

      <div class="challenges-grid">
        <div
          v-for="item in challenges"
          :key="item.title"
          class="card-base challenge-card"
        >
          <div class="challenge-icon-box" aria-hidden="true">
            <component :is="item.icon" :size="24" />
          </div>
          <h3 class="challenge-title">{{ item.title }}</h3>
          <p class="challenge-desc">{{ item.description }}</p>
        </div>
      </div>

      <div class="manifesto-card">
        <div class="manifesto-quote-mark" aria-hidden="true">“</div>
        <p class="manifesto-text">
          O <strong>EntreNós</strong> acredita que nenhuma pessoa deve sentir que está sozinha
          na sua própria comunidade. Queremos responder à pobreza relacional e de acesso,
          sem substituir as instituições sociais, mas reforçando o carinho vicinal.
        </p>
      </div>
    </div>
  </section>
</template>

<style scoped>
.problem-section {
  padding: 4.5rem 0;
  background-color: var(--color-bg);
}

.challenges-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 1.5rem;
  margin-bottom: 2.5rem;
}

@media (min-width: 640px) {
  .challenges-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (min-width: 1024px) {
  .challenges-grid {
    grid-template-columns: repeat(4, 1fr);
  }
}

.challenge-card {
  display: flex;
  flex-direction: column;
  height: 100%;
  border-top: 4px solid var(--color-primary-light);
}

.challenge-icon-box {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 48px;
  height: 48px;
  border-radius: var(--radius-sm);
  background-color: var(--color-primary-subtle);
  color: var(--color-primary);
  margin-bottom: 1.25rem;
}

.challenge-title {
  font-size: 1.15rem;
  font-weight: 700;
  margin-bottom: 0.65rem;
  color: var(--color-primary-dark);
}

.challenge-desc {
  font-size: 0.95rem;
  color: var(--color-text-muted);
  line-height: 1.55;
  margin-bottom: 0;
}

.manifesto-card {
  position: relative;
  background: linear-gradient(
    135deg,
    var(--color-primary-subtle),
    var(--color-accent-subtle)
  );
  border: 1px solid var(--color-accent-border);
  border-radius: var(--radius-md);
  padding: 2.25rem 2.5rem;
  margin-top: 1rem;
}

.manifesto-quote-mark {
  font-family: var(--font-display);
  font-size: 5rem;
  line-height: 1;
  position: absolute;
  top: -10px;
  left: 20px;
  color: var(--color-accent);
  opacity: 0.2;
}

.manifesto-text {
  position: relative;
  z-index: 1;
  font-size: clamp(1.05rem, 2vw, 1.25rem);
  font-weight: 600;
  color: var(--color-primary-dark);
  line-height: 1.6;
  margin: 0;
  max-width: 900px;
}
</style>
