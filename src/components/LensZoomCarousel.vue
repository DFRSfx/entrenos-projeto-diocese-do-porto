<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted } from 'vue'
import { RouterLink } from 'vue-router'
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-vue-next'

export interface CarouselSlide {
  image: string
  title: string
  caption: string
  primaryAction?: {
    label: string
    to: string
  }
  secondaryAction?: {
    label: string
    to: string
  }
}

interface Props {
  slides?: CarouselSlide[]
  height?: string
  duration?: number
  depth?: number
  autoplay?: number
  ink?: string
}

const props = withDefaults(defineProps<Props>(), {
  height: '100svh',
  duration: 1050,
  depth: 1.35,
  autoplay: 6500,
  ink: '#ffffff',
  slides: () => [
    {
      title: 'Rede de proximidade para combater a solidão e a exclusão digital.',
      caption: 'A iniciativa aproxima jovens voluntários, instituições sociais, paróquia e entidades locais, criando uma rede simples de acompanhamento e apoio de proximidade em Sermonde.',
      image: 'https://images.unsplash.com/photo-1576765608535-5f04d1e3f289?auto=format&fit=crop&w=1920&q=85',
      primaryAction: { label: 'Quero Ser Voluntário', to: '/participar' },
      secondaryAction: { label: 'Como Funciona o Apoio', to: '/como-funciona' }
    },
    {
      title: 'A tecnologia como instrumento; o contacto humano no centro.',
      caption: 'Conversar, acompanhar, ensinar, ouvir e criar relações de confiança. Apoio prático com telemóveis, serviços online, chamadas e segurança digital.',
      image: 'https://images.unsplash.com/photo-1620856902651-ce18d6d31d42?auto=format&fit=crop&w=1920&q=85',
      primaryAction: { label: 'Sinalizar ou Pedir Apoio', to: '/pedir-apoio' },
      secondaryAction: { label: 'Ver Regras de Segurança', to: '/seguranca' }
    },
    {
      title: 'Uma relação intergeracional bidirecional.',
      caption: 'Os jovens apoiam as pessoas idosas, mas também aprendem com as suas histórias, conhecimentos e experiências de vida.',
      image: 'https://images.unsplash.com/photo-1773227055597-dcee26f392f0?auto=format&fit=crop&w=1920&q=85',
      primaryAction: { label: 'Conhecer o Projeto', to: '/sobre' },
      secondaryAction: { label: 'Ver Indicadores do Piloto', to: '/impacto' }
    },
    {
      title: 'Grupo de Jovens da Paróquia de Sermonde (São Pedro).',
      caption: 'Candidatura à 4.ª edição do concurso de ideias «Atreve-te a Sonhar!», promovido pelo Secretariado da Pastoral Social da Diocese do Porto.',
      image: 'https://images.unsplash.com/photo-1559027615-cd4628902d4a?auto=format&fit=crop&w=1920&q=85',
      primaryAction: { label: 'Fazer Parte Desta Missão', to: '/participar' },
      secondaryAction: { label: 'Sobre o Projeto', to: '/sobre' }
    }
  ]
})

const rootRef = ref<HTMLDivElement | null>(null)
const currentIndex = ref(0)
const transition = ref<{ to: number; dir: number; id: number } | null>(null)
const isPaused = ref(false)

const wrap = (val: number, total: number) => (total ? (val % total + total) % total : 0)
const ghostScale = (d: number, step: number) => d + (d - 1) * 0.6 * (step + 1)
const pad2 = (n: number) => (n < 10 ? `0${n}` : String(n))

const totalSlides = computed(() => props.slides.length)
const activeSlideIndex = computed(() => (transition.value ? transition.value.to : currentIndex.value))
const activeSlide = computed(() => props.slides[activeSlideIndex.value] || props.slides[0])

const go = (direction: number) => {
  if (transition.value || totalSlides.value < 2) return
  transition.value = {
    to: wrap(currentIndex.value + direction, totalSlides.value),
    dir: direction,
    id: Date.now()
  }
}

const commit = () => {
  if (transition.value) {
    currentIndex.value = transition.value.to
    transition.value = null
  }
}

// Suporte a swipe gestual
let pointerDownX = 0
let pointerDownY = 0

const onPointerDown = (e: PointerEvent) => {
  pointerDownX = e.clientX
  pointerDownY = e.clientY
}

const onPointerUp = (e: PointerEvent) => {
  const dx = e.clientX - pointerDownX
  const dy = e.clientY - pointerDownY
  if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) {
    go(dx < 0 ? 1 : -1)
  }
}

const onKeyDown = (e: KeyboardEvent) => {
  if (e.key === 'ArrowRight') {
    go(1)
    e.preventDefault()
  } else if (e.key === 'ArrowLeft') {
    go(-1)
    e.preventDefault()
  }
}

let timer: number | null = null
const startAutoplay = () => {
  if (props.autoplay > 0) {
    stopAutoplay()
    timer = window.setInterval(() => {
      if (!isPaused.value && !transition.value) {
        go(1)
      }
    }, props.autoplay)
  }
}
const stopAutoplay = () => {
  if (timer !== null) {
    clearInterval(timer)
    timer = null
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
  <div
    ref="rootRef"
    class="lens-carousel-root"
    :style="{ height: props.height }"
    role="region"
    aria-label="Destaques do Projeto EntreNós"
    tabindex="0"
    @pointerdown="onPointerDown"
    @pointerup="onPointerUp"
    @keydown="onKeyDown"
    @mouseenter="isPaused = true"
    @mouseleave="isPaused = false"
  >
    <!-- Camadas de Imagem com Lens Zoom Transform -->
    <div class="lens-stage">
      <div
        v-for="(slide, idx) in props.slides"
        :key="slide.title"
        class="lens-layer"
        :class="{
          'is-active': idx === currentIndex && !transition,
          'is-incoming': transition && idx === transition.to,
          'is-outgoing': transition && idx === currentIndex
        }"
        :style="{
          '--duration': `${props.duration}ms`,
          '--zoom-scale': props.depth
        }"
      >
        <img
          :src="slide.image"
          :alt="slide.title"
          class="lens-media"
          loading="eager"
        />
        <div class="lens-scrim"></div>
      </div>
    </div>

    <!-- Conteúdo Tipográfico Editorial -->
    <div class="lens-content-wrap">
      <div class="content-wrap lens-content-grid">
        <div class="lens-copy-box">
          <!-- Kicker de Contexto Paroquial -->
          <div class="lens-kicker">
            <span class="lens-kicker-dot"></span>
            <span>Paróquia de Sermonde (São Pedro) · Diocese do Porto</span>
          </div>

          <!-- Título com Transição de Desvanecimento -->
          <h1 class="lens-title" :key="`title-${activeSlideIndex}`">
            {{ activeSlide.title }}
          </h1>

          <!-- Legenda Informativa -->
          <p class="lens-caption" :key="`cap-${activeSlideIndex}`">
            {{ activeSlide.caption }}
          </p>

          <!-- Ações Primárias e Secundárias -->
          <div class="lens-actions">
            <RouterLink
              v-if="activeSlide.primaryAction"
              :to="activeSlide.primaryAction.to"
              class="lens-btn-primary"
            >
              <span>{{ activeSlide.primaryAction.label }}</span>
              <ArrowRight :size="16" aria-hidden="true" />
            </RouterLink>

            <RouterLink
              v-if="activeSlide.secondaryAction"
              :to="activeSlide.secondaryAction.to"
              class="lens-btn-secondary"
            >
              {{ activeSlide.secondaryAction.label }}
            </RouterLink>
          </div>
        </div>

        <!-- Barra Lateral de Paginação & Navegação Editorial -->
        <div class="lens-pagination-bar">
          <div class="lens-counter">
            <span class="lens-count-active">{{ pad2(activeSlideIndex + 1) }}</span>
            <span class="lens-count-sep">/</span>
            <span class="lens-count-total">{{ pad2(totalSlides) }}</span>
          </div>

          <div class="lens-dots" role="tablist" aria-label="Slides do carrossel">
            <button
              v-for="(_, idx) in props.slides"
              :key="idx"
              type="button"
              class="lens-dot"
              :class="{ 'is-dot-active': idx === activeSlideIndex }"
              :aria-label="`Ir para slide ${idx + 1}`"
              @click="go(idx - currentIndex)"
            ></button>
          </div>

          <div class="lens-nav-buttons">
            <button
              type="button"
              class="lens-nav-arrow"
              aria-label="Slide anterior"
              @click="go(-1)"
            >
              <ChevronLeft :size="18" />
            </button>
            <button
              type="button"
              class="lens-nav-arrow"
              aria-label="Slide seguinte"
              @click="go(1)"
            >
              <ChevronRight :size="18" />
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.lens-carousel-root {
  position: relative;
  width: 100%;
  overflow: hidden;
  background-color: #0b0713;
  color: #ffffff;
  outline: none;
}

.lens-stage {
  position: absolute;
  inset: 0;
  overflow: hidden;
}

.lens-layer {
  position: absolute;
  inset: 0;
  opacity: 0;
  visibility: hidden;
  pointer-events: none;
  transform: scale(1.02);
  transition: opacity var(--duration) cubic-bezier(0.16, 1, 0.3, 1),
              transform calc(var(--duration) * 1.5) cubic-bezier(0.16, 1, 0.3, 1),
              visibility var(--duration);
}

.lens-layer.is-active {
  opacity: 1;
  visibility: visible;
  pointer-events: auto;
  transform: scale(1);
  z-index: 1;
}

.lens-layer.is-incoming {
  opacity: 1;
  visibility: visible;
  z-index: 2;
  transform: scale(1);
}

.lens-layer.is-outgoing {
  opacity: 0;
  visibility: hidden;
  z-index: 1;
  transform: scale(var(--zoom-scale));
}

.lens-media {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center;
  filter: brightness(0.72) contrast(1.08);
}

.lens-scrim {
  position: absolute;
  inset: 0;
  background: linear-gradient(
    180deg,
    rgba(15, 8, 30, 0.6) 0%,
    rgba(15, 8, 30, 0.45) 40%,
    rgba(15, 8, 30, 0.88) 100%
  );
}

.lens-content-wrap {
  position: relative;
  z-index: 5;
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  pointer-events: none;
}

.lens-content-grid {
  width: 100%;
  display: grid;
  grid-template-columns: 1fr;
  align-items: flex-end;
  gap: 2.5rem;
  padding-top: 5rem;
  padding-bottom: 4rem;
}

@media (min-width: 1024px) {
  .lens-content-grid {
    grid-template-columns: 1fr auto;
    align-items: flex-end;
    padding-bottom: 5.5rem;
  }
}

.lens-copy-box {
  max-width: 44rem;
  pointer-events: auto;
  display: flex;
  flex-direction: column;
  gap: 1.25rem;
}

.lens-kicker {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  font-size: 0.8125rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: #e9d5ff;
}

.lens-kicker-dot {
  width: 7px;
  height: 7px;
  border-radius: 9999px;
  background-color: #a855f7;
  box-shadow: 0 0 10px #c084fc;
}

.lens-title {
  font-size: 2.25rem;
  line-height: 1.15;
  font-weight: 800;
  letter-spacing: -0.03em;
  color: #ffffff;
  margin: 0;
  text-wrap: balance;
  animation: lensFadeUp 0.6s cubic-bezier(0.16, 1, 0.3, 1) both;
}

@media (min-width: 640px) {
  .lens-title {
    font-size: 3rem;
  }
}

@media (min-width: 1024px) {
  .lens-title {
    font-size: 3.65rem;
  }
}

.lens-caption {
  font-size: 1rem;
  line-height: 1.6;
  color: rgba(255, 255, 255, 0.82);
  margin: 0;
  max-width: 38rem;
  animation: lensFadeUp 0.7s 0.08s cubic-bezier(0.16, 1, 0.3, 1) both;
}

@media (min-width: 640px) {
  .lens-caption {
    font-size: 1.125rem;
  }
}

.lens-actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 1rem;
  padding-top: 0.5rem;
  animation: lensFadeUp 0.8s 0.15s cubic-bezier(0.16, 1, 0.3, 1) both;
}

.lens-btn-primary {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.85rem 1.75rem;
  border-radius: 9999px;
  background-color: #7c3aed;
  color: #ffffff;
  font-size: 0.9375rem;
  font-weight: 700;
  text-decoration: none;
  box-shadow: 0 10px 25px -5px rgba(124, 58, 237, 0.5);
  transition: transform 0.15s ease, background-color 0.15s ease;
}

.lens-btn-primary:hover {
  background-color: #6d28d9;
  transform: translateY(-2px);
}

.lens-btn-secondary {
  display: inline-flex;
  align-items: center;
  padding: 0.85rem 1.5rem;
  border-radius: 9999px;
  background-color: rgba(255, 255, 255, 0.12);
  backdrop-filter: blur(8px);
  border: 1px solid rgba(255, 255, 255, 0.2);
  color: #ffffff;
  font-size: 0.9375rem;
  font-weight: 600;
  text-decoration: none;
  transition: background-color 0.15s ease, border-color 0.15s ease;
}

.lens-btn-secondary:hover {
  background-color: rgba(255, 255, 255, 0.22);
  border-color: rgba(255, 255, 255, 0.4);
}

.lens-pagination-bar {
  pointer-events: auto;
  display: flex;
  align-items: center;
  gap: 1.5rem;
  padding: 0.75rem 1.25rem;
  border-radius: 9999px;
  background-color: rgba(0, 0, 0, 0.4);
  backdrop-filter: blur(12px);
  border: 1px solid rgba(255, 255, 255, 0.15);
  width: fit-content;
}

.lens-counter {
  font-family: var(--font-mono, monospace);
  font-size: 0.8125rem;
  font-weight: 700;
  display: flex;
  align-items: center;
  gap: 0.25rem;
}

.lens-count-active {
  color: #ffffff;
}

.lens-count-sep,
.lens-count-total {
  color: rgba(255, 255, 255, 0.5);
}

.lens-dots {
  display: flex;
  align-items: center;
  gap: 0.4rem;
}

.lens-dot {
  width: 8px;
  height: 8px;
  border-radius: 9999px;
  background-color: rgba(255, 255, 255, 0.35);
  border: none;
  padding: 0;
  cursor: pointer;
  transition: all 0.2s ease;
}

.lens-dot.is-dot-active {
  width: 22px;
  background-color: #a855f7;
}

.lens-nav-buttons {
  display: flex;
  align-items: center;
  gap: 0.35rem;
}

.lens-nav-arrow {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 28px;
  height: 28px;
  border-radius: 9999px;
  background-color: rgba(255, 255, 255, 0.1);
  border: none;
  color: #ffffff;
  cursor: pointer;
  transition: background-color 0.15s ease;
}

.lens-nav-arrow:hover {
  background-color: rgba(255, 255, 255, 0.25);
}

@keyframes lensFadeUp {
  from {
    opacity: 0;
    transform: translateY(14px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}
</style>
