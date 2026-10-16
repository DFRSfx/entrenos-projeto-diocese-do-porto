<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted } from 'vue'
import { RouterLink } from 'vue-router'
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-vue-next'

export interface CarouselSlide {
  title: string
  caption: string
  image: string
  primaryAction?: { label: string; to: string }
  secondaryAction?: { label: string; to: string }
}

interface Props {
  slides?: CarouselSlide[]
  height?: string
  autoplay?: number
  duration?: number
  depth?: number
}

const props = withDefaults(defineProps<Props>(), {
  height: 'min(92vh, 840px)',
  autoplay: 6500,
  duration: 900,
  depth: 1.08,
  slides: () => [
    {
      title: 'Rede de proximidade para combater a solidão e a exclusão digital.',
      caption: 'A iniciativa aproxima jovens voluntários, instituições sociais, paróquia e entidades locais, criando uma rede simples de acompanhamento e apoio de proximidade em Sermonde.',
      image: 'https://images.unsplash.com/photo-1576765608535-5f04d1e3f289?auto=format&fit=crop&w=1920&q=85',
      primaryAction: { label: 'Quero Ser Voluntário', to: '/participar#inscricao' },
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
      primaryAction: { label: 'Fazer Parte Desta Missão', to: '/participar#inscricao' },
      secondaryAction: { label: 'Sobre o Projeto', to: '/sobre' }
    }
  ]
})

const rootRef = ref<HTMLDivElement | null>(null)
const currentIndex = ref(0)
const transition = ref<{ to: number; dir: number; id: number } | null>(null)
const isPaused = ref(false)

const wrap = (val: number, total: number) => (total ? (val % total + total) % total : 0)
const pad2 = (n: number) => (n < 10 ? `0${n}` : String(n))

const totalSlides = computed(() => props.slides.length)
const activeSlideIndex = computed(() => (transition.value ? transition.value.to : currentIndex.value))
const activeSlide = computed(() => props.slides[activeSlideIndex.value] || props.slides[0])

const go = (direction: number) => {
  if (transition.value || totalSlides.value <= 1) return
  const nextIdx = wrap(currentIndex.value + direction, totalSlides.value)
  const tid = Date.now()
  transition.value = { to: nextIdx, dir: direction, id: tid }

  window.setTimeout(() => {
    if (transition.value && transition.value.id === tid) {
      currentIndex.value = nextIdx
      transition.value = null
    }
  }, props.duration)
}

// Suporte para Gestos e Teclado
let touchStartX = 0
const onPointerDown = (e: PointerEvent) => {
  touchStartX = e.clientX
}
const onPointerUp = (e: PointerEvent) => {
  const dx = e.clientX - touchStartX
  if (Math.abs(dx) > 40) {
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
    aria-roledescription="carrossel"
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
            <span class="lens-kicker-dot" aria-hidden="true"></span>
            <span class="lens-kicker-text">Paróquia de Sermonde (São Pedro) · Diocese do Porto</span>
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
              :to="/sobre/.test(activeSlide.primaryAction.to) ? '/sobre' : activeSlide.primaryAction.to"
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
          <div class="lens-counter" aria-hidden="true">
            <span class="lens-count-active">{{ pad2(activeSlideIndex + 1) }}</span>
            <span class="lens-count-sep">/</span>
            <span class="lens-count-total">{{ pad2(totalSlides) }}</span>
          </div>

          <div class="lens-dots" role="tablist" aria-label="Slides do carrossel">
            <button
              v-for="(s, idx) in props.slides"
              :key="idx"
              type="button"
              role="tab"
              class="lens-dot"
              :class="{ 'is-dot-active': idx === activeSlideIndex }"
              :aria-selected="idx === activeSlideIndex"
              :aria-label="`Ir para slide ${idx + 1}: ${s.title}`"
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
              <ChevronLeft :size="18" aria-hidden="true" />
            </button>
            <button
              type="button"
              class="lens-nav-arrow"
              aria-label="Slide seguinte"
              @click="go(1)"
            >
              <ChevronRight :size="18" aria-hidden="true" />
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
  max-width: 100%;
  overflow: hidden;
  background-color: #0b0713;
  color: #ffffff;
  user-select: none;
  touch-action: pan-y;
}

@media (max-width: 767px) {
  .lens-carousel-root {
    min-height: min(100svh, 620px);
  }
}

.lens-carousel-root:focus-visible {
  outline: 2px solid #8e3ccc;
  outline-offset: -2px;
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
  pointer-events: none;
  transform: scale(1);
  will-change: transform, opacity;
  transition: opacity var(--duration) cubic-bezier(0.2, 0.9, 0.3, 1),
              transform var(--duration) cubic-bezier(0.2, 0.9, 0.3, 1);
}

.lens-layer.is-active {
  opacity: 1;
  pointer-events: auto;
  transform: scale(1);
  z-index: 2;
}

.lens-layer.is-incoming {
  opacity: 1;
  transform: scale(var(--zoom-scale));
  z-index: 3;
}

.lens-layer.is-outgoing {
  opacity: 0;
  transform: scale(0.92);
  z-index: 1;
}

.lens-media {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center;
}

.lens-scrim {
  position: absolute;
  inset: 0;
  background: radial-gradient(
      ellipse at 75% 40%,
      rgba(0, 0, 0, 0.15) 0%,
      rgba(0, 0, 0, 0.75) 100%
    ),
    linear-gradient(
      180deg,
      rgba(0, 0, 0, 0.45) 0%,
      rgba(0, 0, 0, 0.1) 40%,
      rgba(0, 0, 0, 0.85) 100%
    );
}

.lens-content-wrap {
  position: relative;
  z-index: 4;
  height: 100%;
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
  padding-bottom: 2rem;
  padding-top: 1.5rem;
}

@media (min-width: 768px) {
  .lens-content-wrap {
    padding-bottom: 6.5rem;
    padding-top: 0;
  }
}

.lens-content-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 1.5rem;
  align-items: flex-end;
  width: 100%;
}

@media (min-width: 992px) {
  .lens-content-grid {
    grid-template-columns: 1fr auto;
    gap: 4rem;
  }
}

.lens-copy-box {
  max-width: 760px;
  width: 100%;
}

.lens-kicker {
  display: flex;
  align-items: flex-start;
  gap: 0.55rem;
  font-family: var(--font-mono, monospace);
  font-size: clamp(0.6875rem, 2.5vw, 0.75rem);
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: #d8b4fe;
  margin-bottom: 0.85rem;
  line-height: 1.45;
}

@media (min-width: 768px) {
  .lens-kicker {
    align-items: center;
    margin-bottom: 1.25rem;
  }
}

.lens-kicker-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background-color: #c084fc;
  flex-shrink: 0;
  margin-top: 0.25rem;
}

@media (min-width: 768px) {
  .lens-kicker-dot {
    margin-top: 0;
  }
}

.lens-kicker-text {
  flex: 1;
  min-width: 0;
}

.lens-title {
  font-family: var(--font-display, inherit);
  font-size: clamp(1.6rem, 5.5vw, 3.75rem);
  font-weight: 800;
  line-height: 1.15;
  letter-spacing: -0.035em;
  color: #ffffff;
  margin-bottom: 0.85rem;
  word-break: break-word;
  overflow-wrap: break-word;
  animation: fadeUp 0.6s cubic-bezier(0.16, 1, 0.3, 1);
}

@media (min-width: 768px) {
  .lens-title {
    margin-bottom: 1.25rem;
    line-height: 1.1;
  }
}

.lens-caption {
  font-size: clamp(0.875rem, 3.2vw, 1.15rem);
  line-height: 1.6;
  color: rgba(255, 255, 255, 0.85);
  margin-bottom: 1.5rem;
  max-width: 62ch;
  animation: fadeUp 0.75s cubic-bezier(0.16, 1, 0.3, 1);
}

@media (min-width: 768px) {
  .lens-caption {
    line-height: 1.65;
    margin-bottom: 2rem;
  }
}

.lens-actions {
  display: flex;
  flex-direction: column;
  align-items: stretch;
  gap: 0.65rem;
  width: 100%;
}

@media (min-width: 640px) {
  .lens-actions {
    flex-direction: row;
    flex-wrap: wrap;
    align-items: center;
    gap: 1rem;
    width: auto;
  }
}

.lens-btn-primary {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.6rem;
  padding: 0.75rem 1.4rem;
  min-height: 44px;
  border-radius: 9999px;
  background-color: #ffffff;
  color: #0f172a;
  font-weight: 700;
  font-size: 0.92rem;
  text-decoration: none;
  transition: all 0.25s ease;
  box-shadow: 0 4px 14px rgba(0, 0, 0, 0.25);
  touch-action: manipulation;
}

.lens-btn-primary:hover {
  background-color: #8e3ccc;
  color: #ffffff;
  transform: translateY(-2px);
}

.lens-btn-secondary {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 0.75rem 1.35rem;
  min-height: 44px;
  border-radius: 9999px;
  background-color: rgba(255, 255, 255, 0.12);
  color: #ffffff;
  font-weight: 600;
  font-size: 0.92rem;
  text-decoration: none;
  border: 1px solid rgba(255, 255, 255, 0.25);
  backdrop-filter: blur(10px);
  -webkit-backdrop-filter: blur(10px);
  transition: all 0.25s ease;
  touch-action: manipulation;
}

.lens-btn-secondary:hover {
  background-color: rgba(255, 255, 255, 0.2);
  border-color: #ffffff;
}

.lens-pagination-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  width: 100%;
}

@media (min-width: 992px) {
  .lens-pagination-bar {
    justify-content: flex-end;
    gap: 1.5rem;
    width: auto;
  }
}

.lens-counter {
  font-family: var(--font-mono, monospace);
  font-size: 0.85rem;
  letter-spacing: 0.1em;
  color: rgba(255, 255, 255, 0.6);
}

.lens-count-active {
  font-weight: 800;
  color: #ffffff;
}

.lens-dots {
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.lens-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background-color: rgba(255, 255, 255, 0.3);
  border: none;
  padding: 0;
  cursor: pointer;
  touch-action: manipulation;
  transition: all 0.3s ease;
}

.lens-dot.is-dot-active {
  width: 24px;
  border-radius: 4px;
  background-color: #c084fc;
}

.lens-nav-buttons {
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.lens-nav-arrow {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 44px;
  height: 44px;
  border-radius: 50%;
  background-color: rgba(255, 255, 255, 0.1);
  color: #ffffff;
  border: 1px solid rgba(255, 255, 255, 0.25);
  cursor: pointer;
  transition: all 0.2s ease;
  touch-action: manipulation;
}

.lens-nav-arrow:hover {
  background-color: rgba(255, 255, 255, 0.25);
  border-color: #ffffff;
  transform: scale(1.05);
}

@keyframes fadeUp {
  from {
    opacity: 0;
    transform: translateY(12px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}
</style>
