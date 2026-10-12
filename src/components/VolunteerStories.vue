<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'
import { RouterLink } from 'vue-router'
import SectionTitle from '@/components/SectionTitle.vue'
import {
  ArrowRight,
  Heart,
  ChevronLeft,
  ChevronRight
} from 'lucide-vue-next'

import photoSofia from '@/assets/testimonials/sofia.jpg'
import photoLeonor from '@/assets/testimonials/leonor.jpg'
import photoCristina from '@/assets/testimonials/cristina.jpg'
import photoTiago from '@/assets/testimonials/tiago.jpg'
import photoMaria from '@/assets/testimonials/maria.jpg'

interface Testimonial {
  id: number
  quote: string
  author: string
  photo: string
}

const testimonials: Testimonial[] = [
  {
    id: 1,
    quote: 'Enquanto voluntários, deparamo-nos com pessoas nas mais diversas situações de fragilidade e que nos dão verdadeiras lições de vida e de como enfrentar e resistir à adversidade. E invariavelmente, em cada um desses encontros, recebo sempre mais do que dou.',
    author: 'Sofia Pedrosa',
    photo: photoSofia
  },
  {
    id: 2,
    quote: 'Ajudar os outros sempre foi um princípio bastante vinculado na minha vida. Desde muito pequenina que transformei esta determinação numa atividade recorrente — o voluntariado. Saber que uma tarde de sábado devolve o sorriso à D. Maria dá um sentido pleno à nossa juventude.',
    author: 'Leonor Oliveira',
    photo: photoLeonor
  },
  {
    id: 3,
    quote: 'O meu envolvimento com o projeto EntreNós é total. O mais importante é a relação genuína que criamos com os seniores de Sermonde e como podemos ser uma referência e um abraço amigo para quem passa dias inteiros em silêncio.',
    author: 'Cristina Costa',
    photo: photoCristina
  },
  {
    id: 4,
    quote: 'Dedico duas horas ao sábado. Conversamos, damos um pequeno passeio pelo adro da igreja e ajudo no telemóvel a falar com a família. Descobri que a solidão se combate com gestos simples e presença constante.',
    author: 'Tiago Rocha',
    photo: photoTiago
  },
  {
    id: 5,
    quote: 'Antes passava a semana inteira calada a olhar para a janela. Agora tenho os jovens da nossa paróquia que vêm cá a casa com tanto carinho e paciência. Sinto que voltei a fazer parte da vida da nossa terra.',
    author: 'D. Maria Antónia',
    photo: photoMaria
  }
]

// Controlo do carrossel (3 páginas/estados para os 3 dots como na referência)
const activeDot = ref(0)
const totalDots = 3
const sliderTrackRef = ref<HTMLElement | null>(null)

const goToDot = (index: number) => {
  activeDot.value = index
  if (sliderTrackRef.value) {
    const maxScroll = sliderTrackRef.value.scrollWidth - sliderTrackRef.value.clientWidth
    const targetScroll = (maxScroll / (totalDots - 1)) * index
    sliderTrackRef.value.scrollTo({
      left: targetScroll,
      behavior: 'smooth'
    })
  }
}

const scrollPrev = () => {
  if (activeDot.value > 0) {
    goToDot(activeDot.value - 1)
  } else {
    goToDot(totalDots - 1)
  }
}

const scrollNext = () => {
  if (activeDot.value < totalDots - 1) {
    goToDot(activeDot.value + 1)
  } else {
    goToDot(0)
  }
}

const onScroll = () => {
  if (!sliderTrackRef.value) return
  const { scrollLeft, scrollWidth, clientWidth } = sliderTrackRef.value
  const maxScroll = scrollWidth - clientWidth
  if (maxScroll <= 0) return
  const ratio = scrollLeft / maxScroll
  activeDot.value = Math.min(totalDots - 1, Math.max(0, Math.round(ratio * (totalDots - 1))))
}

// Auto-play subtil a cada 8s
let autoplayTimer: ReturnType<typeof setInterval> | null = null

const startAutoplay = () => {
  stopAutoplay()
  autoplayTimer = setInterval(() => {
    scrollNext()
  }, 8000)
}

const stopAutoplay = () => {
  if (autoplayTimer) {
    clearInterval(autoplayTimer)
    autoplayTimer = null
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
    class="testimonials-section"
    aria-labelledby="testimonials-heading"
    @mouseenter="stopAutoplay"
    @mouseleave="startAutoplay"
  >
    <div class="testimonials-header-wrap">
      <div class="container">
        <SectionTitle
          id="testimonials-heading"
          kicker="Vozes da Comunidade"
          title="O testemunho de quem escolhe estar presente"
          subtitle="A experiência direta dos jovens voluntários e dos seniores de Sermonde numa corrente de afeto e proximidade."
        />
      </div>
    </div>

    <!-- Fita Contínua do Carrossel (Estilo Serve the City: Sem caixas, fundo limpo, peeking lateral) -->
    <div class="testimonials-rail-wrapper">
      <!-- Botão Anterior Discreto -->
      <button
        type="button"
        class="rail-arrow-btn arrow-prev"
        aria-label="Testemunhos anteriores"
        @click="scrollPrev"
      >
        <ChevronLeft :size="24" />
      </button>

      <!-- Scroll Track com Overflow Suave -->
      <div
        ref="sliderTrackRef"
        class="testimonials-track"
        @scroll="onScroll"
      >
        <div
          v-for="item in testimonials"
          :key="item.id"
          class="testimonial-item"
        >
          <!-- Fotografia Circular Real -->
          <div class="author-photo-wrapper">
            <img
              :src="item.photo"
              :alt="`Fotografia de ${item.author}`"
              class="author-photo"
              loading="lazy"
              width="86"
              height="86"
            />
          </div>

          <!-- Citação Editorial Limpa com Aspas -->
          <blockquote class="testimonial-quote">
            “ {{ item.quote }} ”
          </blockquote>

          <!-- Nome do Autor com Travessão -->
          <cite class="testimonial-author">
            — {{ item.author }}
          </cite>
        </div>
      </div>

      <!-- Botão Seguinte Discreto -->
      <button
        type="button"
        class="rail-arrow-btn arrow-next"
        aria-label="Próximos testemunhos"
        @click="scrollNext"
      >
        <ChevronRight :size="24" />
      </button>
    </div>

    <!-- Indicadores de Pontos (Dots: 3 pontos minimalistas como na referência) -->
    <div class="carousel-dots-container" role="tablist" aria-label="Paginação dos testemunhos">
      <button
        v-for="(_, index) in totalDots"
        :key="index"
        type="button"
        class="carousel-dot"
        :class="{ active: activeDot === index }"
        :aria-label="`Ver grupo de testemunhos ${index + 1}`"
        :aria-selected="activeDot === index"
        role="tab"
        @click="goToDot(index)"
      ></button>
    </div>

    <!-- Faixa Sóbria e Limpa de Inscrição -->
    <div class="container">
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
/* ==========================================================================
   Secção de Testemunhos "Clear" — Inspirada no Serve the City
   ========================================================================== */
.testimonials-section {
  padding: 4.5rem 0 5rem 0;
  background-color: #ffffff; /* Fundo limpo puro sem caixas */
  border-bottom: 1px solid var(--color-border);
  overflow: hidden;
  position: relative;
}

@media (min-width: 768px) {
  .testimonials-section {
    padding: 6.5rem 0 6rem 0;
  }
}

.testimonials-header-wrap {
  margin-bottom: 1.5rem;
}

/* Fita Contínua do Carrossel */
.testimonials-rail-wrapper {
  position: relative;
  width: 100%;
  max-width: 1600px;
  margin: 0 auto;
}

.testimonials-track {
  display: flex;
  gap: 2.5rem;
  overflow-x: auto;
  scroll-snap-type: x mandatory;
  scroll-behavior: smooth;
  padding: 1.5rem 1.5rem 2rem 1.5rem;
  scrollbar-width: none; /* Oculta barra nativa no Firefox */
  -ms-overflow-style: none; /* IE e Edge */
}

.testimonials-track::-webkit-scrollbar {
  display: none; /* Chrome, Safari, Opera */
}

@media (min-width: 768px) {
  .testimonials-track {
    gap: 3.5rem;
    padding: 1.5rem 3rem 2.5rem 3rem;
  }
}

@media (min-width: 1200px) {
  .testimonials-track {
    gap: 4.5rem;
    padding: 1.5rem 5rem 2.5rem 5rem;
  }
}

/* Item de Testemunho Individual (Sem moldura, texto puro centrado) */
.testimonial-item {
  flex: 0 0 88%;
  max-width: 88%;
  scroll-snap-align: center;
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
}

@media (min-width: 640px) {
  .testimonial-item {
    flex: 0 0 45%;
    max-width: 45%;
  }
}

@media (min-width: 1024px) {
  .testimonial-item {
    flex: 0 0 29.5%; /* Exatamente 3 visíveis + peeking nas bordas como na foto */
    max-width: 29.5%;
  }
}

/* Fotografia Circular Real */
.author-photo-wrapper {
  width: 86px;
  height: 86px;
  border-radius: var(--radius-full);
  overflow: hidden;
  margin-bottom: 1.75rem;
  box-shadow: 0 6px 18px rgba(15, 23, 42, 0.1);
  border: 3px solid #ffffff;
  background-color: var(--color-bg-alt);
  flex-shrink: 0;
}

.author-photo {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

/* Citação Tipográfica */
.testimonial-quote {
  font-family: var(--font-sans);
  font-size: 0.95rem;
  font-weight: 400;
  line-height: 1.75;
  color: #334155;
  margin: 0 0 1.5rem 0;
  max-width: 420px;
  font-style: normal;
  display: -webkit-box;
  -webkit-line-clamp: 6;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

@media (min-width: 1024px) {
  .testimonial-quote {
    font-size: 0.965rem;
    line-height: 1.72;
    min-height: 140px; /* Alinhamento uniforme dos nomes */
  }
}

/* Assinatura do Autor com Travessão */
.testimonial-author {
  font-family: var(--font-sans);
  font-size: 0.875rem;
  font-weight: 500;
  color: #64748b;
  font-style: normal;
}

/* Botões de Navegação nas Bordas (Discretos e acessíveis) */
.rail-arrow-btn {
  display: none;
  position: absolute;
  top: 40%;
  transform: translateY(-50%);
  width: 44px;
  height: 44px;
  border-radius: var(--radius-full);
  background-color: rgba(255, 255, 255, 0.95);
  border: 1px solid var(--color-border);
  color: var(--color-text);
  align-items: center;
  justify-content: center;
  cursor: pointer;
  z-index: 10;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
  transition: all 0.15s ease;
}

@media (min-width: 1024px) {
  .rail-arrow-btn {
    display: flex;
  }
}

.rail-arrow-btn:hover {
  background-color: #ffffff;
  color: var(--color-brand);
  box-shadow: 0 6px 16px rgba(0, 0, 0, 0.12);
}

.arrow-prev {
  left: 1.25rem;
}

.arrow-next {
  right: 1.25rem;
}

/* Indicadores de Pontos (Dots: 3 círculos minimalistas como na referência) */
.carousel-dots-container {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.55rem;
  margin: 1rem 0 3.75rem 0;
}

.carousel-dot {
  width: 7px;
  height: 7px;
  border-radius: var(--radius-full);
  background-color: #cbd5e1;
  border: none;
  cursor: pointer;
  padding: 0;
  transition: all 0.2s ease;
}

.carousel-dot.active {
  background-color: #64748b; /* Cinzento sutil e elegante como no Serve the City */
  transform: scale(1.3);
}

/* Faixa de Inscrição no Final */
.volunteer-invitation {
  background-color: var(--color-bg-alt);
  border: 1px solid var(--color-border);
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
