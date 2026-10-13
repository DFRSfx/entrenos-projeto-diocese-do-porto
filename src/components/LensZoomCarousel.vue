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
      title: 'Aproximamos os jovens e os mais velhos na nossa freguesia.',
      caption: 'Visitas semanais e conversas acolhedoras que quebram o isolamento social dos seniores de Sermonde através do encontro humano autêntico.',
      image: 'https://images.unsplash.com/photo-1576765608535-5f04d1e3f289?auto=format&fit=crop&w=1920&q=85',
      primaryAction: { label: 'Quero Ser Voluntário', to: '/participar' },
      secondaryAction: { label: 'Como Funciona o Apoio', to: '/como-funciona' }
    },
    {
      title: 'Apoio digital paciente, sem pressas nem receios.',
      caption: 'Aprender a fazer videochamadas com a família, rever os netos e guardar contactos essenciais com o apoio dedicado dos nossos jovens voluntários.',
      image: 'https://images.unsplash.com/photo-1620856902651-ce18d6d31d42?auto=format&fit=crop&w=1920&q=85',
      primaryAction: { label: 'Sinalizar ou Pedir Apoio', to: '/pedir-apoio' },
      secondaryAction: { label: 'Ver Medidas de Segurança', to: '/seguranca' }
    },
    {
      title: 'Ouvir memórias que constroem a história de Sermonde.',
      caption: 'Cada conversa aos sábados é uma partilha valiosa de tradições locais, momentos marcantes e afetos que fortalecem toda a nossa comunidade.',
      image: 'https://images.unsplash.com/photo-1773227055597-dcee26f392f0?auto=format&fit=crop&w=1920&q=85',
      primaryAction: { label: 'Conhecer o Projeto', to: '/sobre' },
      secondaryAction: { label: 'Área de Demonstração', to: '/demo' }
    },
    {
      title: 'Voluntariado paroquial com energia jovem e coração.',
      caption: 'Uma iniciativa do Grupo de Jovens de Sermonde acolhida no concurso "Atreve-te a Sonhar!" do SDPJ Porto para cuidar de quem mais precisa.',
      image: 'https://images.unsplash.com/photo-1559027615-cd4628902d4a?auto=format&fit=crop&w=1920&q=85',
      primaryAction: { label: 'Fazer Parte Desta Missão', to: '/participar' },
      secondaryAction: { label: 'Sobre Nós', to: '/sobre' }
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

let observer: IntersectionObserver | null = null

const syncVisibility = () => {
  isPaused.value = document.hidden
}

onMounted(() => {
  if (rootRef.value) {
    observer = new IntersectionObserver(([entry]) => {
      isPaused.value = !entry.isIntersecting || document.hidden
    })
    observer.observe(rootRef.value)
  }
  document.addEventListener('visibilitychange', syncVisibility)
})

onUnmounted(() => {
  if (observer) observer.disconnect()
  document.removeEventListener('visibilitychange', syncVisibility)
})
</script>

<template>
  <div
    ref="rootRef"
    class="lz-root"
    :data-moving="transition ? '1' : '0'"
    :data-paused="isPaused ? '1' : '0'"
    :style="{
      height: height,
      '--lz-ink': ink,
      '--lz-d': `${duration}ms`,
      '--lz-auto': `${autoplay}ms`
    }"
    role="region"
    aria-roledescription="carousel"
    aria-label="EntreNós — Voluntariado Intergeracional de Sermonde"
    tabindex="0"
    @keydown="onKeyDown"
    @pointerdown="onPointerDown"
    @pointerup="onPointerUp"
  >
    <!-- Imagem Base (Slide Atual) -->
    <div class="lz-base">
      <img
        v-if="slides[currentIndex]"
        :src="slides[currentIndex].image"
        :alt="slides[currentIndex].title"
        class="lz-img"
        draggable="false"
      />
    </div>

    <!-- Imagem Entrante com Efeito Lens Zoom e Ghosts -->
    <div
      v-if="transition"
      :key="transition.id"
      class="lz-in"
      :style="{
        '--lz-depth': String(transition.dir >= 0 ? depth : 1 / depth)
      }"
      aria-hidden="true"
      @animationend="commit"
    >
      <!-- Imagem Principal com Zoom Blur Ótico -->
      <img
        :src="slides[transition.to].image"
        alt=""
        class="lz-img lz-main"
        draggable="false"
      />
      <!-- Elementos Ghost com Atraso Progressivo (Reflexo de Lente Fotográfica) -->
      <img
        v-for="p in [1, 0]"
        :key="p"
        :src="slides[transition.to].image"
        alt=""
        class="lz-img lz-ghost"
        draggable="false"
        :style="{
          '--lz-g': String(ghostScale(transition.dir >= 0 ? depth : 1 / depth, p)),
          animationDelay: `${p * 40}ms`
        }"
      />
    </div>

    <!-- Gradiente Escuro Cinematográfico (Garante Contraste WCAG AAA no Texto) -->
    <div class="lz-shade" aria-hidden="true"></div>

    <!-- Conteúdo Textual com Animação de Surgimento (lz-rise) -->
    <div :key="`slide-content-${activeSlideIndex}`" class="lz-text" data-grid-avoid>
      <!-- Título de Alto Impacto em Branco Puro -->
      <h1 class="lz-line lz-title">
        <span>{{ activeSlide.title }}</span>
      </h1>

      <!-- Legenda Editorial Humana -->
      <p v-if="activeSlide.caption" class="lz-line lz-cap">
        <span>{{ activeSlide.caption }}</span>
      </p>

      <!-- Botões de Ação na Base -->
      <div class="lz-actions">
        <RouterLink
          v-if="activeSlide.primaryAction"
          :to="activeSlide.primaryAction.to"
          class="lz-btn-primary"
        >
          <span>{{ activeSlide.primaryAction.label }}</span>
          <ArrowRight :size="16" aria-hidden="true" />
        </RouterLink>

        <RouterLink
          v-if="activeSlide.secondaryAction"
          :to="activeSlide.secondaryAction.to"
          class="lz-btn-secondary"
        >
          <span>{{ activeSlide.secondaryAction.label }}</span>
        </RouterLink>
      </div>
    </div>

    <!-- Navegação Numérica e Setas Circulares -->
    <div class="lz-nav">
      <span class="lz-count" aria-hidden="true">
        {{ pad2(activeSlideIndex + 1) }} / {{ pad2(totalSlides) }}
      </span>

      <button
        type="button"
        class="lz-nav-btn"
        aria-label="Slide anterior"
        @click="go(-1)"
        @pointerdown.stop
      >
        <ChevronLeft :size="20" aria-hidden="true" />
      </button>

      <button
        type="button"
        class="lz-nav-btn"
        aria-label="Próximo slide"
        @click="go(1)"
        @pointerdown.stop
      >
        <ChevronRight :size="20" aria-hidden="true" />
      </button>
    </div>

    <!-- Barra de Progresso do Autoplay -->
    <div class="lz-track" aria-hidden="true">
      <div
        :key="`fill-${currentIndex}`"
        class="lz-fill"
        :data-run="autoplay > 0 && totalSlides > 1 && !transition ? '1' : '0'"
        @animationend="go(1)"
      ></div>
    </div>

    <!-- Anúncio de Acessibilidade para Leitores de Ecrã -->
    <div class="lz-sr" aria-live="polite">
      Slide {{ activeSlideIndex + 1 }} de {{ totalSlides }}: {{ activeSlide.title }}
    </div>
  </div>
</template>

<style scoped>
/* ==========================================================================
   LensZoomCarousel — Design Puro e Editorial (21st.dev Kedhareswer Naidu)
   ========================================================================== */
.lz-root {
  position: relative;
  width: 100%;
  overflow: hidden;
  background-color: #0b0c10;
  color: var(--lz-ink);
  user-select: none;
  -webkit-user-select: none;
  touch-action: pan-y;
  outline: none;
}

.lz-root:focus-visible {
  box-shadow: inset 0 0 0 2px var(--lz-ink);
}

.lz-base {
  position: absolute;
  inset: 0;
  transition: filter 0.9s ease, transform 1.4s cubic-bezier(0.2, 0.7, 0.2, 1);
}

.lz-root[data-moving='1'] .lz-base {
  filter: brightness(0.42);
  transform: scale(1.04);
}

.lz-img {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  max-width: none;
  object-fit: cover;
  object-position: center 38%;
  display: block;
  pointer-events: none;
}

.lz-in {
  position: absolute;
  inset: 0;
  overflow: hidden;
  animation: lz-show var(--lz-d) cubic-bezier(0.2, 0.75, 0.2, 1) both;
}

.lz-main {
  animation: lz-zoom var(--lz-d) cubic-bezier(0.16, 0.8, 0.2, 1) both;
}

.lz-ghost {
  opacity: 0;
  mix-blend-mode: screen;
  animation: lz-ghost var(--lz-d) cubic-bezier(0.16, 0.8, 0.2, 1) both;
}

.lz-shade {
  position: absolute;
  inset: 0;
  background: linear-gradient(
    180deg,
    rgba(10, 12, 22, 0.6) 0%,
    rgba(10, 12, 22, 0.2) 28%,
    rgba(10, 12, 22, 0.45) 55%,
    rgba(10, 12, 22, 0.94) 100%
  );
  pointer-events: none;
}

.lz-text {
  position: absolute;
  left: clamp(20px, 6vw, 84px);
  bottom: clamp(74px, 12vh, 120px);
  right: clamp(20px, 18vw, 360px);
  pointer-events: auto;
  z-index: 20;
}

.lz-line {
  display: block;
  overflow: hidden;
  padding-bottom: 0.12em;
}

.lz-line > span {
  display: block;
  animation: lz-rise 0.9s cubic-bezier(0.2, 0.8, 0.2, 1) both;
}

/* Título em Branco Puro com Contraste Absoluto */
.lz-title {
  font-family: var(--font-sans) !important;
  color: #ffffff !important;
  font-weight: 800 !important;
  font-size: clamp(2.2rem, 4.6vw, 4rem) !important;
  line-height: 1.12 !important;
  letter-spacing: -0.03em !important;
  margin: 0 !important;
  text-shadow: 0 4px 20px rgba(0, 0, 0, 0.65);
}

.lz-cap {
  margin-top: 1.25rem;
  font-family: var(--font-sans);
  color: rgba(255, 255, 255, 0.94) !important;
  font-size: clamp(1.05rem, 1.35vw, 1.25rem);
  line-height: 1.65;
  max-width: 620px;
  text-shadow: 0 2px 10px rgba(0, 0, 0, 0.5);
}

.lz-cap > span {
  animation-delay: 0.08s;
}

/* Botões de Ação na Base do Slide */
.lz-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 0.9rem;
  margin-top: 2rem;
}

.lz-btn-primary {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.6rem;
  min-height: 48px;
  padding: 0.75rem 1.6rem;
  border-radius: 9999px;
  background-color: #ffffff;
  color: #0f172a;
  font-family: var(--font-sans);
  font-size: 0.95rem;
  font-weight: 700;
  text-decoration: none;
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.3);
  transition: all 0.2s cubic-bezier(0.16, 1, 0.3, 1);
}

.lz-btn-primary:hover {
  background-color: #f8fafc;
  color: #4c1d95;
  transform: translateY(-2px);
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.4);
}

.lz-btn-secondary {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-height: 48px;
  padding: 0.75rem 1.5rem;
  border-radius: 9999px;
  background-color: rgba(255, 255, 255, 0.12);
  backdrop-filter: blur(8px);
  -webkit-backdrop-filter: blur(8px);
  border: 1px solid rgba(255, 255, 255, 0.35);
  color: #ffffff;
  font-family: var(--font-sans);
  font-size: 0.95rem;
  font-weight: 600;
  text-decoration: none;
  transition: all 0.2s ease;
}

.lz-btn-secondary:hover {
  background-color: rgba(255, 255, 255, 0.25);
  border-color: #ffffff;
  color: #ffffff;
  transform: translateY(-2px);
}

/* Navegação e Controlo */
.lz-nav {
  position: absolute;
  right: clamp(20px, 6vw, 84px);
  bottom: clamp(74px, 12vh, 120px);
  display: flex;
  align-items: center;
  gap: 12px;
  z-index: 25;
}

.lz-count {
  font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
  font-weight: 600;
  font-size: 0.875rem;
  letter-spacing: 0.18em;
  color: rgba(255, 255, 255, 0.95);
  margin-right: 0.5rem;
  text-shadow: 0 2px 6px rgba(0, 0, 0, 0.5);
}

.lz-nav-btn {
  appearance: none;
  width: 48px;
  height: 48px;
  border-radius: 50%;
  border: 1px solid rgba(255, 255, 255, 0.35);
  background: rgba(255, 255, 255, 0.12);
  backdrop-filter: blur(8px);
  -webkit-backdrop-filter: blur(8px);
  color: #ffffff;
  display: grid;
  place-items: center;
  cursor: pointer;
  transition: all 0.2s ease;
}

.lz-nav-btn:hover {
  background: #ffffff;
  color: #0f172a;
  transform: scale(1.08);
}

.lz-nav-btn:focus-visible {
  outline: 2px solid #ffffff;
  outline-offset: 3px;
}

/* Barra de Progresso Linear */
.lz-track {
  position: absolute;
  left: clamp(20px, 6vw, 84px);
  right: clamp(20px, 6vw, 84px);
  bottom: clamp(24px, 4.5vh, 44px);
  height: 2px;
  background: rgba(255, 255, 255, 0.22);
  z-index: 25;
  border-radius: 2px;
  overflow: hidden;
}

.lz-fill {
  height: 100%;
  background: #ffffff;
  transform-origin: left;
  transform: scaleX(0);
}

.lz-fill[data-run='1'] {
  animation: lz-fill var(--lz-auto) linear forwards;
}

.lz-root[data-paused='1'] .lz-fill {
  animation-play-state: paused;
}

/* Acessibilidade */
.lz-sr {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip: rect(0 0 0 0);
  white-space: nowrap;
}

/* Keyframes */
@keyframes lz-show {
  from { opacity: 0; }
  35% { opacity: 1; }
  to { opacity: 1; }
}

@keyframes lz-zoom {
  from {
    transform: scale(var(--lz-depth));
    filter: blur(14px) brightness(1.2);
  }
  to {
    transform: none;
    filter: none;
  }
}

@keyframes lz-ghost {
  from {
    transform: scale(var(--lz-g));
    opacity: 0.45;
    filter: blur(6px);
  }
  to {
    transform: scale(1);
    opacity: 0;
    filter: blur(0);
  }
}

@keyframes lz-rise {
  from {
    transform: translateY(105%);
    opacity: 0;
  }
  to {
    transform: none;
    opacity: 1;
  }
}

@keyframes lz-fill {
  to { transform: scaleX(1); }
}

@keyframes lz-fade {
  from { opacity: 0; }
  to { opacity: 1; }
}

@media (prefers-reduced-motion: reduce) {
  .lz-in,
  .lz-main {
    animation-name: lz-fade;
  }
  .lz-ghost {
    display: none;
  }
  .lz-line > span {
    animation: none;
  }
  .lz-base {
    transition: none;
  }
}

@media (max-width: 640px) {
  .lz-text {
    right: 20px;
    bottom: 86px;
  }
  .lz-nav {
    bottom: 24px;
    right: 20px;
    gap: 8px;
  }
  .lz-nav-btn {
    width: 38px;
    height: 38px;
  }
  .lz-count {
    font-size: 0.75rem;
  }
  .lz-track {
    bottom: 12px;
  }
}
</style>
