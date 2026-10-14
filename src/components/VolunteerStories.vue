<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'
import { RouterLink } from 'vue-router'
import SectionTitle from '@/components/SectionTitle.vue'
import {
  ArrowRight,
  Heart,
  ChevronLeft,
  ChevronRight,
  FileText,
  Quote
} from 'lucide-vue-next'

interface ProposalQuote {
  id: number
  quote: string
  section: string
  source: string
}

// Citações literais e princípios constantes na candidatura oficial (PDF)
const proposalQuotes: ProposalQuote[] = [
  {
    id: 1,
    quote: 'Nenhuma pessoa deve sentir que está sozinha na sua própria comunidade. O EntreNós pretende transformar tempo disponível em presença, conhecimento em ajuda e tecnologia em proximidade.',
    section: 'Secção 15 — Conclusão',
    source: 'Candidatura Oficial EntreNós'
  },
  {
    id: 2,
    quote: 'O centro do projeto será o contacto humano: conversar, acompanhar, ensinar, ouvir e criar relações de confiança.',
    section: 'Secção 1 — Enquadramento & Missão',
    source: 'Proposta do Grupo de Jovens de Sermonde'
  },
  {
    id: 3,
    quote: 'Uma relação intergeracional bidirecional: os jovens apoiam as pessoas idosas, mas também aprendem com as suas histórias, conhecimentos e experiências de vida.',
    section: 'Secção 4 — O que distingue o EntreNós',
    source: 'Dossiê do Concurso «Atreve-te a Sonhar!»'
  },
  {
    id: 4,
    quote: 'O projeto-piloto não começa por uma aplicação complexa: começa por uma rede humana, acompanhada por uma solução digital simples e segura.',
    section: 'Secção 14 — Sustentabilidade e Continuidade',
    source: 'Documento de Candidatura à Diocese do Porto'
  },
  {
    id: 5,
    quote: 'Os jovens e a comunidade não precisam de esperar para agir: com pequenos passos, boa organização e o apoio da diocese, é possível construir uma presença concreta que faz a diferença na vida das pessoas.',
    section: 'Secção 15 — Mensagem Final',
    source: 'Grupo de Jovens de Sermonde (São Pedro)'
  }
]

// Controlo do carrossel (3 dots)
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

// Auto-play suave a cada 8s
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
          kicker="Palavras da Candidatura Oficial"
          title="Princípios e Visão do EntreNós"
          subtitle="Declarações literais extraídas da proposta apresentada pelo Grupo de Jovens de Sermonde ao concurso diocesano."
        />
      </div>
    </div>

    <!-- Fita Contínua do Carrossel -->
    <div class="testimonials-rail-wrapper">
      <!-- Botão Anterior Discreto -->
      <button
        type="button"
        class="rail-arrow-btn arrow-prev"
        aria-label="Citações anteriores"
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
          v-for="item in proposalQuotes"
          :key="item.id"
          class="testimonial-item"
        >
          <!-- Ícone Editorial em destaque -->
          <div class="author-photo-wrapper">
            <div class="quote-badge-icon">
              <Quote :size="28" />
            </div>
          </div>

          <!-- Citação Editorial Limpa com Aspas -->
          <blockquote class="testimonial-quote">
            “ {{ item.quote }} ”
          </blockquote>

          <!-- Secção e Fonte Oficial do Documento -->
          <cite class="testimonial-author">
            <span class="section-tag">{{ item.section }}</span>
            <span class="source-tag">— {{ item.source }}</span>
          </cite>
        </div>
      </div>

      <!-- Botão Seguinte Discreto -->
      <button
        type="button"
        class="rail-arrow-btn arrow-next"
        aria-label="Próximas citações"
        @click="scrollNext"
      >
        <ChevronRight :size="24" />
      </button>
    </div>

    <!-- Indicadores de Pontos (Dots: 3 pontos minimalistas) -->
    <div class="carousel-dots-container" role="tablist" aria-label="Paginação das citações">
      <button
        v-for="(_, index) in totalDots"
        :key="index"
        type="button"
        class="carousel-dot"
        :class="{ active: activeDot === index }"
        :aria-label="`Ver grupo de citações ${index + 1}`"
        :aria-selected="activeDot === index"
        role="tab"
        @click="goToDot(index)"
      ></button>
    </div>

    <!-- Ação de Fecho -->
    <div class="testimonials-action-wrap">
      <div class="container">
        <div class="action-flex-clean">
          <RouterLink to="/participar" class="btn btn-primary action-btn">
            <span>Fazer Parte Como Voluntário</span>
            <ArrowRight :size="16" aria-hidden="true" />
          </RouterLink>
          <a
            href="/Projeto_EntreNos_Grupo_Jovens_Sermonde.pdf"
            target="_blank"
            rel="noopener noreferrer"
            class="btn btn-outline action-btn"
          >
            <FileText :size="16" aria-hidden="true" />
            <span>Ler o Documento Completo (PDF)</span>
          </a>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.testimonials-section {
  padding: 5rem 0 4rem 0;
  background-color: var(--color-surface, #ffffff);
  border-top: 1px solid var(--color-border, #e5e7eb);
  overflow: hidden;
  position: relative;
}

.testimonials-header-wrap {
  margin-bottom: 2.5rem;
}

.testimonials-rail-wrapper {
  position: relative;
  width: 100%;
  max-width: 1300px;
  margin: 0 auto;
  display: flex;
  align-items: center;
}

.testimonials-track {
  display: flex;
  overflow-x: auto;
  scroll-snap-type: x mandatory;
  scroll-behavior: smooth;
  gap: 2.5rem;
  padding: 1rem 5vw 2rem 5vw;
  width: 100%;
  scrollbar-width: none;
  -ms-overflow-style: none;
}

.testimonials-track::-webkit-scrollbar {
  display: none;
}

.testimonial-item {
  flex: 0 0 calc(100% - 2rem);
  max-width: 480px;
  scroll-snap-align: center;
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  user-select: none;
  background: transparent;
}

@media (min-width: 768px) {
  .testimonial-item {
    flex: 0 0 calc(50% - 1.5rem);
    max-width: 440px;
  }
}

@media (min-width: 1024px) {
  .testimonial-item {
    flex: 0 0 calc(33.333% - 1.7rem);
    max-width: 380px;
  }
}

.author-photo-wrapper {
  margin-bottom: 1.25rem;
  width: 68px;
  height: 68px;
  border-radius: 50%;
  background-color: rgba(142, 60, 204, 0.08);
  border: 1px solid rgba(142, 60, 204, 0.2);
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--color-primary, #6d28d9);
}

.quote-badge-icon {
  display: flex;
  align-items: center;
  justify-content: center;
}

.testimonial-quote {
  font-family: var(--font-body, system-ui, -apple-system, sans-serif);
  font-size: 0.975rem;
  line-height: 1.7;
  color: var(--color-ink, #1e293b);
  font-style: italic;
  margin: 0 0 1.25rem 0;
  padding: 0;
  display: -webkit-box;
  -webkit-line-clamp: 5;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.testimonial-author {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.25rem;
  font-style: normal;
}

.section-tag {
  font-family: var(--font-mono, monospace);
  font-size: 0.75rem;
  font-weight: 700;
  color: var(--color-primary, #6d28d9);
  background-color: rgba(142, 60, 204, 0.08);
  padding: 0.2rem 0.5rem;
  border-radius: 4px;
}

.source-tag {
  font-size: 0.8125rem;
  font-weight: 500;
  color: var(--color-ink-muted, #64748b);
}

.rail-arrow-btn {
  position: absolute;
  top: 40%;
  transform: translateY(-50%);
  width: 44px;
  height: 44px;
  border-radius: 50%;
  background-color: #ffffff;
  border: 1px solid var(--color-border, #e5e7eb);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--color-ink, #1e293b);
  cursor: pointer;
  z-index: 10;
  transition: all 0.2s ease;
}

.rail-arrow-btn:hover {
  background-color: var(--color-bg, #f8fafc);
  color: var(--color-primary, #6d28d9);
  border-color: var(--color-primary, #6d28d9);
}

.arrow-prev {
  left: 0.5rem;
}

.arrow-next {
  right: 0.5rem;
}

@media (max-width: 640px) {
  .rail-arrow-btn {
    display: none;
  }
}

.carousel-dots-container {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 0.5rem;
  margin-top: 1rem;
}

.carousel-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background-color: var(--color-border, #cbd5e1);
  border: none;
  padding: 0;
  cursor: pointer;
  transition: all 0.25s ease;
}

.carousel-dot.active {
  width: 24px;
  border-radius: 4px;
  background-color: var(--color-primary, #6d28d9);
}

.testimonials-action-wrap {
  margin-top: 2.5rem;
}

.action-flex-clean {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: center;
  gap: 1rem;
}

.action-btn {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
}
</style>
