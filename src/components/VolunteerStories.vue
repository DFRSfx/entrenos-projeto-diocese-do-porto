<script setup lang="ts">
import { RouterLink } from 'vue-router'
import SectionTitle from '@/components/SectionTitle.vue'
import { Quote, ArrowRight, Heart } from '@lucide/vue'

const secondaryStories = [
  {
    name: 'Tiago Rocha',
    age: '19 anos · Sermonde',
    role: 'Voluntário de Fim de Semana',
    text: 'Dedico duas horas ao sábado. Conversamos, damos um pequeno passeio e oiço histórias sobre como era Sermonde antigamente. Aprendo tanto com eles quanto eles comigo.'
  },
  {
    name: 'Beatriz Moreira',
    age: '18 anos · Sermonde',
    role: 'Apoio Digital & Família',
    text: 'Muitos idosos passam a semana inteira à espera da visita. Saber que a nossa presença de sábado lhes devolve a vontade de sorrir dá um sentido muito vivo ao nosso grupo de jovens.'
  }
]
</script>

<template>
  <section class="volunteers-section" aria-labelledby="volunteers-heading">
    <div class="container">
      <SectionTitle
        id="volunteers-heading"
        kicker="Vozes da Comunidade"
        title="O testemunho de quem escolhe estar presente"
        subtitle="A experiência direta dos jovens de Sermonde que doam algumas horas por semana para fazer companhia a quem mais precisa."
      />

      <!-- Layout Editorial: Testemunho Protagonista + Notas de Campo -->
      <div class="stories-editorial-grid">
        <!-- Testemunho Protagonista -->
        <article class="featured-story-card">
          <div class="quote-mark" aria-hidden="true">
            <Quote :size="32" />
          </div>

          <blockquote class="lead-quote">
            "Ajudar a D. Maria a fazer uma videochamada para ver o neto que está em França foi dos momentos mais marcantes do meu ano. Em meia hora, ganhei uma amiga para a vida inteira."
          </blockquote>

          <div class="lead-author">
            <div class="author-avatar-prominent">
              <span>IS</span>
            </div>
            <div class="author-details">
              <strong class="author-fullname">Inês Silva</strong>
              <span class="author-context">17 anos · Estudante · Grupo de Jovens de Sermonde</span>
              <span class="author-badge">Voluntária desde o início do piloto</span>
            </div>
          </div>
        </article>

        <!-- Coluna de Notas de Campo -->
        <div class="secondary-stories-col">
          <article
            v-for="story in secondaryStories"
            :key="story.name"
            class="field-note-card"
          >
            <p class="field-note-text">
              "{{ story.text }}"
            </p>
            <div class="field-note-footer">
              <strong class="field-author-name">{{ story.name }}</strong>
              <span class="field-author-meta">{{ story.age }} · {{ story.role }}</span>
            </div>
          </article>
        </div>
      </div>

      <!-- Faixa Sóbria de Inscrição -->
      <div class="volunteer-invitation">
        <div class="invitation-text">
          <div class="invitation-badge">
            <Heart :size="14" aria-hidden="true" />
            <span>Participação Paroquial</span>
          </div>
          <h3 class="invitation-title">Queres juntar-te a nós na próxima ronda de visitas?</h3>
          <p class="invitation-desc">
            Basta ter disponibilidade de cerca de duas horas ao fim de semana. As visitas são sempre realizadas em duplas e acompanhadas por animadores paroquiais.
          </p>
        </div>

        <RouterLink to="/participar" class="btn btn-primary invitation-btn">
          <span>Inscrever no Voluntariado</span>
          <ArrowRight :size="16" aria-hidden="true" />
        </RouterLink>
      </div>
    </div>
  </section>
</template>

<style scoped>
.volunteers-section {
  padding: 6.5rem 0;
  background-color: var(--color-bg-alt);
  border-bottom: 1px solid var(--color-border);
}

.stories-editorial-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 2rem;
  margin-bottom: 3.5rem;
}

@media (min-width: 960px) {
  .stories-editorial-grid {
    grid-template-columns: 1.3fr 1fr;
    gap: 2.5rem;
    align-items: stretch;
  }
}

/* Testemunho Protagonista */
.featured-story-card {
  background-color: #ffffff;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-lg);
  padding: 3rem 2.5rem;
  box-shadow: var(--shadow-subtle);
  display: flex;
  flex-direction: column;
  justify-content: space-between;
}

.quote-mark {
  color: var(--color-brand);
  opacity: 0.5;
  margin-bottom: 1.5rem;
}

.lead-quote {
  font-family: var(--font-serif);
  font-size: clamp(1.35rem, 2vw, 1.75rem);
  font-style: italic;
  font-weight: 500;
  color: var(--color-text);
  line-height: 1.5;
  margin: 0 0 2.5rem 0;
}

.lead-author {
  display: flex;
  align-items: center;
  gap: 1.25rem;
  padding-top: 1.75rem;
  border-top: 1px solid var(--color-border);
}

.author-avatar-prominent {
  width: 52px;
  height: 52px;
  border-radius: var(--radius-full);
  background-color: var(--color-brand);
  color: #ffffff;
  font-family: var(--font-sans);
  font-weight: 700;
  font-size: 1.15rem;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.author-details {
  display: flex;
  flex-direction: column;
  gap: 0.2rem;
}

.author-fullname {
  font-size: 1.05rem;
  font-weight: 700;
  color: var(--color-text);
}

.author-context {
  font-size: 0.85rem;
  color: var(--color-text-muted);
}

.author-badge {
  font-size: 0.75rem;
  font-weight: 600;
  color: var(--color-brand);
}

/* Coluna de Notas de Campo */
.secondary-stories-col {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}

.field-note-card {
  background-color: #ffffff;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-lg);
  padding: 2rem;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  box-shadow: var(--shadow-subtle);
}

.field-note-text {
  font-size: 0.95rem;
  color: var(--color-text-muted);
  line-height: 1.65;
  font-style: italic;
  margin: 0 0 1.5rem 0;
}

.field-note-footer {
  display: flex;
  flex-direction: column;
  padding-top: 1rem;
  border-top: 1px solid var(--color-border);
}

.field-author-name {
  font-size: 0.925rem;
  color: var(--color-text);
}

.field-author-meta {
  font-size: 0.775rem;
  color: var(--color-text-light);
}

/* Faixa de Inscrição */
.volunteer-invitation {
  background-color: #ffffff;
  border: 1px solid var(--color-brand-border);
  border-left: 4px solid var(--color-brand);
  border-radius: var(--radius-lg);
  padding: 2.75rem 2.5rem;
  display: flex;
  flex-direction: column;
  gap: 2rem;
  align-items: flex-start;
  box-shadow: var(--shadow-subtle);
}

@media (min-width: 860px) {
  .volunteer-invitation {
    flex-direction: row;
    align-items: center;
    justify-content: space-between;
  }
}

.invitation-badge {
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  font-size: 0.75rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  color: var(--color-brand);
  margin-bottom: 0.5rem;
}

.invitation-title {
  font-size: 1.25rem;
  color: var(--color-text);
  margin-bottom: 0.5rem;
}

.invitation-desc {
  font-size: 0.925rem;
  color: var(--color-text-muted);
  line-height: 1.6;
  margin: 0;
  max-width: 620px;
}

.invitation-btn {
  flex-shrink: 0;
}
</style>
