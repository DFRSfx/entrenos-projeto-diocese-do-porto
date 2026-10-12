<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted } from 'vue'
import { RouterLink } from 'vue-router'
import SectionTitle from '@/components/SectionTitle.vue'
import {
  ChevronLeft,
  ChevronRight,
  ArrowRight,
  Heart
} from 'lucide-vue-next'

interface Story {
  id: number
  quote: string
  author: string
  role: string
  location: string
  avatarInitial: string
  avatarBg: string
}

const stories: Story[] = [
  {
    id: 1,
    quote: 'Ajudar a D. Maria a fazer uma videochamada para ver o neto que está em França foi dos momentos mais marcantes do meu ano. Em meia hora, ganhei uma amiga para a vida inteira.',
    author: 'Inês Silva',
    role: 'Voluntária · 17 anos',
    location: 'Sermonde',
    avatarInitial: 'IS',
    avatarBg: '#4c1d95'
  },
  {
    id: 2,
    quote: 'Dedico duas horas ao sábado. Conversamos, damos um pequeno passeio pelo adro e oiço histórias de como era a nossa terra antigamente. Aprendo tanto com eles quanto eles comigo.',
    author: 'Tiago Rocha',
    role: 'Voluntário · 19 anos',
    location: 'Sermonde',
    avatarInitial: 'TR',
    avatarBg: '#0f766e'
  },
  {
    id: 3,
    quote: 'Muitos idosos passam a semana inteira à espera do sábado. Saber que a nossa presença lhes devolve a vontade de sorrir dá um sentido muito prático e vivo à nossa juventude.',
    author: 'Beatriz Moreira',
    role: 'Apoio Digital & Familiar · 18 anos',
    location: 'Sermonde',
    avatarInitial: 'BM',
    avatarBg: '#9f1239'
  },
  {
    id: 4,
    quote: 'Antes passava dias sem falar com ninguém a não ser a televisão. Agora, ao sábado à tarde, sei que tenho quem me venha ouvir e ajudar com as mensagens dos meus netos.',
    author: 'D. Maria Antónia',
    role: 'Sénior Acompanhada · 76 anos',
    location: 'Sermonde',
    avatarInitial: 'MA',
    avatarBg: '#6d28d9'
  },
  {
    id: 5,
    quote: 'Ter os jovens da nossa paróquia a visitar a minha mãe trouxe-nos uma paz imensa. Ela aguarda ansiosa cada visita e ganhou novo ânimo no dia a dia.',
    author: 'Carlos Ferreira',
    role: 'Familiar · Filho de Sénior',
    location: 'Vila Nova de Gaia',
    avatarInitial: 'CF',
    avatarBg: '#1e3a8a'
  }
]

// Controlo do Carousel
const currentIndex = ref(0)
const totalSlides = stories.length

const nextSlide = () => {
  currentIndex.value = (currentIndex.value + 1) % totalSlides
}

const prevSlide = () => {
  currentIndex.value = (currentIndex.value - 1 + totalSlides) % totalSlides
}

const goToSlide = (index: number) => {
  currentIndex.value = index
}

// Auto-play suave com pausa ao focar/hover
let autoplayInterval: ReturnType<typeof setInterval> | null = null

const startAutoplay = () => {
  stopAutoplay()
  autoplayInterval = setInterval(() => {
    nextSlide()
  }, 7000)
}

const stopAutoplay = () => {
  if (autoplayInterval) {
    clearInterval(autoplayInterval)
    autoplayInterval = null
  }
}

onMounted(() => {
  startAutoplay()
})

onUnmounted(() => {
  stopAutoplay()
})
</script>

<template>
  <section
    class="volunteers-section"
    aria-labelledby="volunteers-heading"
    @mouseenter="stopAutoplay"
    @mouseleave="startAutoplay"
  >
    <div class="container">
      <SectionTitle
        id="volunteers-heading"
        kicker="Vozes da Comunidade"
        title="O testemunho de quem escolhe estar presente"
        subtitle="A experiência direta dos jovens voluntários e dos seniores de Sermonde numa corrente de afeto e proximidade."
      />

      <!-- Carousel de Testemunhos Inspirado no Serve the City (Clear & Editorial) -->
      <div class="carousel-wrapper">
        <!-- Botão Anterior -->
        <button
          type="button"
          class="carousel-nav-btn prev-btn"
          aria-label="Testemunho anterior"
          @click="prevSlide"
        >
          <ChevronLeft :size="22" />
        </button>

        <!-- Pista do Carousel -->
        <div class="carousel-viewport">
          <div
            class="carousel-track"
            :style="{ transform: `translateX(-${currentIndex * 100}%)` }"
          >
            <div
              v-for="story in stories"
              :key="story.id"
              class="carousel-slide"
            >
              <article class="clear-testimonial-card">
                <!-- Avatar Circular no Topo -->
                <div
                  class="testimonial-avatar"
                  :style="{ backgroundColor: story.avatarBg }"
                  aria-hidden="true"
                >
                  <span>{{ story.avatarInitial }}</span>
                </div>

                <!-- Citação Limpa com Aspas Tipográficas -->
                <blockquote class="testimonial-quote">
                  “ {{ story.quote }} ”
                </blockquote>

                <!-- Autor com Travessão Característico -->
                <footer class="testimonial-author">
                  <span class="author-dash">—</span>
                  <div class="author-info">
                    <strong class="author-name">{{ story.author }}</strong>
                    <span class="author-meta">{{ story.role }} · {{ story.location }}</span>
                  </div>
                </footer>
              </article>
            </div>
          </div>
        </div>

        <!-- Botão Seguinte -->
        <button
          type="button"
          class="carousel-nav-btn next-btn"
          aria-label="Próximo testemunho"
          @click="nextSlide"
        >
          <ChevronRight :size="22" />
        </button>
      </div>

      <!-- Indicadores de Pontos (Dots de Paginação) -->
      <div class="carousel-dots" role="tablist" aria-label="Navegação de testemunhos">
        <button
          v-for="(_, index) in stories"
          :key="index"
          type="button"
          class="carousel-dot"
          :class="{ active: currentIndex === index }"
          :aria-label="`Ir para testemunho ${index + 1}`"
          :aria-selected="currentIndex === index"
          role="tab"
          @click="goToSlide(index)"
        ></button>
      </div>

      <!-- Faixa Sóbria e Limpa de Inscrição -->
      <div class="volunteer-invitation">
        <div class="invitation-text">
          <div class="invitation-badge">
            <Heart :size="14" aria-hidden="true" />
            <span>Participação Paroquial</span>
          </div>
          <h3 class="invitation-title">Queres juntar-te a nós na próxima ronda de visitas?</h3>
          <p class="invitation-desc">
            Basta ter disponibilidade de cerca de duas horas ao fim de semana. As visitas são sempre realizadas em duplas e acompanhadas por animadores da paróquia.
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
  padding: 4rem 0 4.5rem 0;
  background-color: var(--color-bg-alt);
  border-bottom: 1px solid var(--color-border);
}

@media (min-width: 768px) {
  .volunteers-section {
    padding: 6.5rem 0;
  }
}

/* Estrutura do Carousel */
.carousel-wrapper {
  position: relative;
  max-width: 860px;
  margin: 0 auto;
  display: flex;
  align-items: center;
}

.carousel-viewport {
  width: 100%;
  overflow: hidden;
  border-radius: var(--radius-lg);
}

.carousel-track {
  display: flex;
  transition: transform 0.45s cubic-bezier(0.16, 1, 0.3, 1);
  width: 100%;
}

.carousel-slide {
  min-width: 100%;
  box-sizing: border-box;
  padding: 0.5rem;
}

/* Card Minimalista "Clear" — Inspirado no Serve the City */
.clear-testimonial-card {
  background-color: #ffffff;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-xl);
  padding: 2.5rem 1.75rem 2.25rem 1.75rem;
  box-shadow: var(--shadow-card);
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  min-height: 280px;
  justify-content: center;
}

@media (min-width: 640px) {
  .clear-testimonial-card {
    padding: 3.5rem 3.5rem 3rem 3.5rem;
    min-height: 290px;
  }
}

.testimonial-avatar {
  width: 58px;
  height: 58px;
  border-radius: var(--radius-full);
  color: #ffffff;
  font-family: var(--font-sans);
  font-weight: 800;
  font-size: 1.15rem;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 1.5rem;
  box-shadow: 0 4px 12px rgba(15, 23, 42, 0.08);
  border: 3px solid #ffffff;
}

.testimonial-quote {
  font-family: var(--font-sans);
  font-size: 1.05rem;
  font-weight: 500;
  line-height: 1.75;
  color: var(--color-text);
  margin: 0 0 1.75rem 0;
  max-width: 680px;
  font-style: normal;
}

@media (min-width: 640px) {
  .testimonial-quote {
    font-size: 1.18rem;
    line-height: 1.7;
  }
}

.testimonial-author {
  display: flex;
  align-items: center;
  gap: 0.45rem;
  justify-content: center;
}

.author-dash {
  color: var(--color-brand);
  font-weight: 700;
  font-size: 1.25rem;
}

.author-info {
  display: flex;
  align-items: baseline;
  flex-wrap: wrap;
  gap: 0.4rem;
  justify-content: center;
}

.author-name {
  font-family: var(--font-sans);
  font-weight: 700;
  font-size: 0.95rem;
  color: var(--color-text);
}

.author-meta {
  font-family: var(--font-sans);
  font-size: 0.8125rem;
  color: var(--color-text-muted);
}

/* Botões de Navegação do Carousel */
.carousel-nav-btn {
  display: none;
  align-items: center;
  justify-content: center;
  width: 44px;
  height: 44px;
  border-radius: var(--radius-full);
  background-color: #ffffff;
  border: 1px solid var(--color-border);
  color: var(--color-text);
  cursor: pointer;
  transition: all 0.15s ease;
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  z-index: 10;
  box-shadow: var(--shadow-subtle);
}

@media (min-width: 860px) {
  .carousel-nav-btn {
    display: flex;
  }
}

.carousel-nav-btn:hover {
  background-color: var(--color-brand-subtle);
  border-color: var(--color-brand-border);
  color: var(--color-brand);
}

.prev-btn {
  left: -22px;
}

.next-btn {
  right: -22px;
}

/* Indicadores de Pontos (Dots) */
.carousel-dots {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.65rem;
  margin: 1.75rem 0 3.5rem 0;
}

.carousel-dot {
  width: 10px;
  height: 10px;
  border-radius: var(--radius-full);
  background-color: #cbd5e1;
  border: none;
  cursor: pointer;
  padding: 0;
  transition: all 0.2s ease;
}

.carousel-dot.active {
  background-color: var(--color-brand);
  width: 26px;
}

/* Faixa de Inscrição */
.volunteer-invitation {
  background-color: #ffffff;
  border: 1px solid var(--color-brand-border);
  border-left: 4px solid var(--color-brand);
  border-radius: var(--radius-lg);
  padding: 1.75rem 1.25rem;
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
  align-items: flex-start;
  box-shadow: var(--shadow-subtle);
}

@media (min-width: 640px) {
  .volunteer-invitation {
    padding: 2.25rem 2rem;
  }
}

@media (min-width: 860px) {
  .volunteer-invitation {
    flex-direction: row;
    align-items: center;
    justify-content: space-between;
    padding: 2.5rem 2.25rem;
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
  margin-bottom: 0.4rem;
}

.invitation-title {
  font-size: 1.15rem;
  font-weight: 700;
  color: var(--color-text);
  margin-bottom: 0.4rem;
}

.invitation-desc {
  font-size: 0.885rem;
  color: var(--color-text-muted);
  line-height: 1.6;
  margin: 0;
  max-width: 620px;
}

.invitation-btn {
  width: 100%;
  justify-content: center;
}

@media (min-width: 860px) {
  .invitation-btn {
    width: auto;
    flex-shrink: 0;
  }
}
</style>
