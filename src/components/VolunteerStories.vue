<script setup lang="ts">
import { RouterLink } from 'vue-router'
import SectionTitle from '@/components/SectionTitle.vue'
import { Quote, ArrowRight } from '@lucide/vue'

const testimonials = [
  {
    quote: 'Ajudar a D. Maria a fazer uma videochamada para ver o neto que está em França foi dos momentos mais marcantes do meu ano. Em meia hora ganhei uma amiga para a vida.',
    name: 'Inês Silva',
    role: '17 anos · Estudante',
    parish: 'Grupo de Jovens de Sermonde'
  },
  {
    quote: 'Dedico duas horas ao sábado. Conversamos, damos um passeio pelo centro cívico e oiço histórias sobre como era Sermonde antigamente. Aprendo muito com eles.',
    name: 'Tiago Rocha',
    role: '19 anos · Voluntário',
    parish: 'Paróquia de Sermonde'
  },
  {
    quote: 'Muitos idosos passam a semana inteira sem receber uma visita. Saber que a nossa presença ao fim de semana lhes devolve o sorriso dá um sentido muito especial ao nosso grupo.',
    name: 'Beatriz Moreira',
    role: '18 anos · Voluntária',
    parish: 'Grupo de Jovens de Sermonde'
  }
]
</script>

<template>
  <section class="volunteers-section" aria-labelledby="volunteers-heading">
    <div class="container">
      <SectionTitle
        id="volunteers-heading"
        kicker="A Nossa Comunidade"
        title="A voz dos jovens de Sermonde"
        subtitle="O testemunho simples de quem escolhe estar presente, ouvir com atenção e ajudar quem mais precisa."
      />

      <div class="testimonials-grid">
        <article
          v-for="item in testimonials"
          :key="item.name"
          class="card-clean testimonial-card"
        >
          <div class="quote-icon-box" aria-hidden="true">
            <Quote :size="24" />
          </div>

          <blockquote class="testimonial-quote">
            "{{ item.quote }}"
          </blockquote>

          <div class="testimonial-author">
            <div class="author-avatar" aria-hidden="true">
              {{ item.name.charAt(0) }}
            </div>
            <div class="author-info">
              <strong class="author-name">{{ item.name }}</strong>
              <span class="author-role">{{ item.role }}</span>
              <span class="author-parish">{{ item.parish }}</span>
            </div>
          </div>
        </article>
      </div>

      <!-- Caixa de Chamada para Ação com Respiro -->
      <div class="join-banner">
        <div class="join-content">
          <h3 class="join-title">Também queres fazer a diferença na vida de um idoso?</h3>
          <p class="join-text">
            Basta ter disponibilidade de cerca de 2 horas por semana.
            As visitas são sempre feitas em duplas de voluntários e com apoio dos adultos da paróquia.
          </p>
        </div>
        <RouterLink to="/participar" class="btn btn-primary join-btn">
          <span>Quero Ser Voluntário</span>
          <ArrowRight :size="16" aria-hidden="true" />
        </RouterLink>
      </div>
    </div>
  </section>
</template>

<style scoped>
.volunteers-section {
  padding: 5.5rem 0;
  background-color: var(--color-bg);
  border-bottom: 1px solid var(--color-border);
}

.testimonials-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 2rem;
  margin-bottom: 3.5rem;
}

@media (min-width: 768px) {
  .testimonials-grid {
    grid-template-columns: repeat(3, 1fr);
  }
}

.testimonial-card {
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  padding: 2.25rem 1.75rem;
}

.quote-icon-box {
  color: var(--color-brand);
  opacity: 0.6;
  margin-bottom: 1rem;
}

.testimonial-quote {
  font-size: 0.975rem;
  color: var(--color-text);
  line-height: 1.65;
  margin: 0 0 1.75rem 0;
  font-style: italic;
}

.testimonial-author {
  display: flex;
  align-items: center;
  gap: 0.85rem;
  padding-top: 1.25rem;
  border-top: 1px solid var(--color-border);
}

.author-avatar {
  width: 42px;
  height: 42px;
  border-radius: var(--radius-full);
  background-color: var(--color-brand-subtle);
  border: 1px solid var(--color-brand-border);
  color: var(--color-brand);
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 700;
  font-size: 1.1rem;
  flex-shrink: 0;
}

.author-info {
  display: flex;
  flex-direction: column;
}

.author-name {
  font-size: 0.95rem;
  color: var(--color-text);
}

.author-role {
  font-size: 0.8125rem;
  color: var(--color-text-muted);
}

.author-parish {
  font-size: 0.75rem;
  color: var(--color-text-light);
}

/* Faixa de Inscrição com Espaço Generoso */
.join-banner {
  background-color: var(--color-brand-subtle);
  border: 1px solid var(--color-brand-border);
  border-radius: var(--radius-lg);
  padding: 2.5rem;
  display: flex;
  flex-direction: column;
  gap: 1.75rem;
  align-items: flex-start;
}

@media (min-width: 768px) {
  .join-banner {
    flex-direction: row;
    align-items: center;
    justify-content: space-between;
  }
}

.join-content {
  max-width: 680px;
}

.join-title {
  font-size: 1.3rem;
  color: var(--color-brand-dark);
  margin-bottom: 0.5rem;
}

.join-text {
  font-size: 0.95rem;
  color: var(--color-text-muted);
  line-height: 1.6;
  margin: 0;
}

.join-btn {
  flex-shrink: 0;
  white-space: nowrap;
}
</style>
