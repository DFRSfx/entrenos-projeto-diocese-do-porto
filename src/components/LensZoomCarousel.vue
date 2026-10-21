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
      title: 'Encontros e workshops intergeracionais em Sermonde.',
      caption: 'A proposta aproxima o Grupo de Jovens, entidades parceiras locais e a comunidade, planeando 12 workshops gratuitos ao longo de 3 meses no Centro Social de Sermonde.',
      image: 'https://images.unsplash.com/photo-1576765608535-5f04d1e3f289?auto=format&fit=crop&w=1920&q=85',
      primaryAction: { label: 'Conhecer o Modelo', to: '/como-funciona' },
      secondaryAction: { label: 'Como Participar', to: '/participar' }
    },
    {
      title: 'A tecnologia como instrumento; o contacto humano no centro.',
      caption: 'Apoio paciente e prático com os telemóveis dos próprios participantes (chamadas, mensagens e segurança), sem retenção de palavras-passe nem formalidades complexas.',
      image: 'https://images.unsplash.com/photo-1620856902651-ce18d6d31d42?auto=format&fit=crop&w=1920&q=85',
      primaryAction: { label: 'Como Participar', to: '/participar' },
      secondaryAction: { label: 'Área de Demonstração', to: '/demo' }
    },
    {
      title: 'Uma relação intergeracional de reciprocidade.',
      caption: 'Não se trata de apoio unilateral: idosos e jovens colaboram e partilham histórias, ritmos tradicionais, música e vivências, valorizando quem vive em Sermonde.',
      image: 'https://images.unsplash.com/photo-1773227055597-dcee26f392f0?auto=format&fit=crop&w=1920&q=85',
      primaryAction: { label: 'Os 12 Workshops', to: '/como-funciona' },
      secondaryAction: { label: 'Área de Demonstração', to: '/demo' }
    },
    {
      title: 'Grupo de Jovens da Paróquia de Sermonde (São Pedro).',
      caption: 'Candidatura à 4.ª edição do concurso de ideias «Atreve-te a Sonhar!», promovido pelo Secretariado da Pastoral Social da Diocese do Porto.',
      image: 'https://images.unsplash.com/photo-1559027615-cd4628902d4a?auto=format&fit=crop&w=1920&q=85',
      primaryAction: { label: 'Conhecer a Proposta', to: '/como-funciona' },
      secondaryAction: { label: 'Participar no Projeto', to: '/participar' }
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
const clearTimer = () => {
  if (timer) {
    window.clearInterval(timer)
    timer = null
  }
}

const startTimer = () => {
  clearTimer()
  if (props.autoplay > 0 && totalSlides.value > 1) {
    timer = window.setInterval(() => {
      if (!isPaused.value && !transition.value) {
        go(1)
      }
    }, props.autoplay)
  }
}

onMounted(() => {
  startTimer()
  window.addEventListener('keydown', onKeyDown)
})

onUnmounted(() => {
  clearTimer()
  window.removeEventListener('keydown', onKeyDown)
})
</script>

<template>
  <section
    ref="rootRef"
    class="lens-carousel"
    :style="{ minHeight: height }"
    role="region"
    aria-roledescription="carousel"
    aria-label="Apresentação do Projeto EntreNós"
    @pointerdown="onPointerDown"
    @pointerup="onPointerUp"
    @mouseenter="isPaused = true"
    @mouseleave="isPaused = false"
    @focusin="isPaused = true"
    @focusout="isPaused = false"
  >
    <!-- Slides de Fundo com Transição de Zoom e Fade -->
    <div class="lens-viewport" aria-hidden="true">
      <div
        v-for="(slide, idx) in slides"
        :key="slide.title"
        class="lens-layer"
        :class="{
          'is-active': idx === currentIndex && !transition,
          'is-incoming': transition && transition.to === idx,
          'is-outgoing': transition && currentIndex === idx
        }"
      >
        <img
          :src="slide.image"
          :alt="slide.title"
          class="lens-img"
          decoding="async"
          :loading="idx === 0 ? 'eager' : 'lazy'"
        />
        <div class="lens-scrim-dark"></div>
        <div class="lens-scrim-editorial"></div>
      </div>
    </div>

    <!-- Conteúdo Editorial Centrado e Alinhado à Esquerda -->
    <div class="lens-content-wrap">
      <div class="lens-container">
        <div class="lens-caption-block">
          <!-- Tag de Edição e Localização em formato de Pill elegante -->
          <div class="lens-kicker-row">
            <span class="lens-kicker-dot"></span>
            <span class="lens-kicker-text">
              <span class="kicker-mobile">«Atreve-te a Sonhar!» · 4.ª Edição</span>
              <span class="kicker-desktop">Concurso «Atreve-te a Sonhar!» · 4.ª Edição · Sermonde</span>
            </span>
          </div>

          <!-- Título com Transição Suave -->
          <Transition name="text-fade" mode="out-in">
            <h1 :key="activeSlide.title" class="lens-title">
              {{ activeSlide.title }}
            </h1>
          </Transition>

          <!-- Descrição do Slide -->
          <Transition name="text-fade" mode="out-in">
            <p :key="activeSlide.caption" class="lens-caption">
              {{ activeSlide.caption }}
            </p>
          </Transition>

          <!-- Ações Primária e Secundária com Estilo Suíço -->
          <Transition name="text-fade" mode="out-in">
            <div :key="activeSlide.title + '-actions'" class="lens-actions-row">
              <RouterLink
                v-if="activeSlide.primaryAction"
                :to="activeSlide.primaryAction.to"
                class="lens-btn-primary"
              >
                <span>{{ activeSlide.primaryAction.label }}</span>
                <ArrowRight :size="15" aria-hidden="true" />
              </RouterLink>

              <RouterLink
                v-if="activeSlide.secondaryAction"
                :to="activeSlide.secondaryAction.to"
                class="lens-btn-secondary"
              >
                <span>{{ activeSlide.secondaryAction.label }}</span>
              </RouterLink>
            </div>
          </Transition>
        </div>
      </div>
    </div>

    <!-- Controles Inferiores do Carousel (Contador Numérico e Setas) -->
    <div class="lens-controls-bar">
      <div class="lens-container lens-controls-inner">
        <!-- Contador Numérico Suíço: 01 / 04 -->
        <div class="lens-counter" aria-live="polite" aria-atomic="true">
          <span class="counter-current">{{ pad2(activeSlideIndex + 1) }}</span>
          <span class="counter-divider" aria-hidden="true">/</span>
          <span class="counter-total">{{ pad2(totalSlides) }}</span>
        </div>

        <!-- Indicadores de Barra (Dots Horizontais) -->
        <div class="lens-bars" role="tablist" aria-label="Escolher diapositivo">
          <button
            v-for="(_, i) in slides"
            :key="i"
            type="button"
            role="tab"
            class="lens-bar-btn"
            :class="{ 'is-active': i === activeSlideIndex }"
            :aria-label="`Ir para diapositivo ${i + 1} de ${totalSlides}`"
            :aria-selected="i === activeSlideIndex"
            @click="go(i - currentIndex)"
          >
            <span class="bar-fill"></span>
          </button>
        </div>

        <!-- Setas de Navegação Manual -->
        <div class="lens-nav-buttons">
          <button
            type="button"
            class="lens-nav-btn"
            aria-label="Diapositivo anterior"
            @click="go(-1)"
          >
            <ChevronLeft :size="18" aria-hidden="true" />
          </button>
          <button
            type="button"
            class="lens-nav-btn"
            aria-label="Próximo diapositivo"
            @click="go(1)"
          >
            <ChevronRight :size="18" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.lens-carousel {
  width: 100%;
  position: relative;
  overflow: hidden;
  background-color: var(--color-ink);
  color: #ffffff;
  display: flex;
  flex-direction: column;
  justify-content: flex-start;
  user-select: none;
  touch-action: pan-y;
}

.lens-viewport {
  position: absolute;
  inset: 0;
  overflow: hidden;
}

.lens-layer {
  position: absolute;
  inset: 0;
  opacity: 0;
  transform: scale(1.02);
  transition: opacity 0.8s ease, transform 1s ease;
}

.lens-layer.is-active {
  opacity: 1;
  transform: scale(1);
  z-index: 1;
}

.lens-layer.is-incoming {
  opacity: 1;
  transform: scale(1);
  z-index: 2;
}

.lens-layer.is-outgoing {
  opacity: 0;
  transform: scale(1.04);
  z-index: 1;
}

.lens-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center;
}

.lens-scrim-dark {
  position: absolute;
  inset: 0;
  background: linear-gradient(
    to bottom,
    rgba(15, 23, 42, 0.45) 0%,
    rgba(15, 23, 42, 0.7) 45%,
    rgba(10, 5, 25, 0.94) 100%
  );
}

.lens-scrim-editorial {
  position: absolute;
  inset: 0;
  background: radial-gradient(
    ellipse 80% 80% at 20% 50%,
    rgba(46, 16, 101, 0.4) 0%,
    transparent 70%
  );
}

.lens-content-wrap {
  position: relative;
  z-index: 10;
  width: 100%;
  margin-top: auto;
  padding-top: 1.25rem;
  padding-bottom: 1rem;
}

@media (min-width: 640px) {
  .lens-content-wrap {
    padding-top: 3rem;
    padding-bottom: 3rem;
  }
}

@media (min-width: 1024px) {
  .lens-content-wrap {
    padding-top: 4rem;
    padding-bottom: 4.5rem;
  }
}

.lens-container {
  width: 100%;
  max-width: 82rem;
  margin: 0 auto;
  padding: 0 1rem;
}

@media (min-width: 480px) {
  .lens-container {
    padding: 0 1.5rem;
  }
}

@media (min-width: 640px) {
  .lens-container {
    padding: 0 2rem;
  }
}

@media (min-width: 1024px) {
  .lens-container {
    padding: 0 2.5rem;
  }
}

.lens-caption-block {
  max-width: 48rem;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 0.65rem;
}

@media (min-width: 640px) {
  .lens-caption-block {
    gap: 1.15rem;
  }
}

.lens-kicker-row {
  display: inline-flex;
  align-items: center;
  align-self: flex-start;
  width: fit-content;
  max-width: 100%;
  gap: 0.45rem;
  padding: 0.25rem 0.65rem;
  border-radius: 9999px;
  background-color: rgba(15, 23, 42, 0.7);
  border: 1px solid rgba(255, 255, 255, 0.2);
  backdrop-filter: blur(8px);
  -webkit-backdrop-filter: blur(8px);
}

.lens-kicker-dot {
  width: 0.4rem;
  height: 0.4rem;
  border-radius: 9999px;
  background-color: #a855f7;
  box-shadow: 0 0 8px #a855f7;
  flex-shrink: 0;
}

.lens-kicker-text {
  font-family: var(--font-sans);
  font-size: 0.65rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  color: #f1f5f9;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.kicker-mobile {
  display: inline;
}

.kicker-desktop {
  display: none;
}

@media (min-width: 640px) {
  .lens-kicker-row {
    padding: 0.35rem 0.85rem;
    gap: 0.5rem;
  }

  .lens-kicker-text {
    font-size: 0.72rem;
  }

  .kicker-mobile {
    display: none;
  }

  .kicker-desktop {
    display: inline;
  }
}

.lens-title {
  font-size: 1.45rem;
  font-weight: 800;
  letter-spacing: -0.025em;
  line-height: 1.15;
  color: #ffffff;
  text-shadow: 0 2px 10px rgba(0, 0, 0, 0.35);
  margin: 0;
}

@media (min-width: 380px) {
  .lens-title {
    font-size: 1.65rem;
  }
}

@media (min-width: 480px) {
  .lens-title {
    font-size: 1.95rem;
  }
}

@media (min-width: 640px) {
  .lens-title {
    font-size: 2.35rem;
  }
}

@media (min-width: 1024px) {
  .lens-title {
    font-size: 3rem;
  }
}

.lens-caption {
  font-size: 0.9rem;
  line-height: 1.5;
  color: #e2e8f0;
  margin: 0;
  max-width: 42rem;
  text-shadow: 0 1px 4px rgba(0, 0, 0, 0.5);
}

@media (min-width: 480px) {
  .lens-caption {
    font-size: 0.975rem;
  }
}

@media (min-width: 640px) {
  .lens-caption {
    font-size: 1.05rem;
    line-height: 1.6;
  }
}

.lens-actions-row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.65rem;
  margin-top: 0.25rem;
}

@media (min-width: 640px) {
  .lens-actions-row {
    gap: 1rem;
    margin-top: 0.5rem;
  }
}

.lens-btn-primary {
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
  background-color: #ffffff;
  color: #3b0764;
  font-weight: 700;
  font-size: 0.85rem;
  padding: 0.65rem 1.15rem;
  border-radius: 9999px;
  text-decoration: none;
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.25);
  transition: transform 0.2s ease, background-color 0.2s ease;
}

@media (min-width: 640px) {
  .lens-btn-primary {
    font-size: 0.95rem;
    padding: 0.85rem 1.5rem;
    gap: 0.5rem;
  }
}

.lens-btn-primary:hover {
  background-color: #f5f3ff;
  transform: translateY(-2px);
}

.lens-btn-secondary {
  display: inline-flex;
  align-items: center;
  background-color: rgba(255, 255, 255, 0.15);
  border: 1px solid rgba(255, 255, 255, 0.35);
  color: #ffffff;
  font-weight: 600;
  font-size: 0.85rem;
  padding: 0.65rem 1.15rem;
  border-radius: 9999px;
  text-decoration: none;
  backdrop-filter: blur(8px);
  -webkit-backdrop-filter: blur(8px);
  transition: transform 0.2s ease, background-color 0.2s ease, border-color 0.2s ease;
}

@media (min-width: 640px) {
  .lens-btn-secondary {
    font-size: 0.95rem;
    padding: 0.85rem 1.5rem;
  }
}

.lens-btn-secondary:hover {
  background-color: rgba(255, 255, 255, 0.25);
  border-color: #ffffff;
  transform: translateY(-2px);
}

/* Controles Inferiores */
.lens-controls-bar {
  position: relative;
  z-index: 10;
  width: 100%;
  padding: 0.65rem 0 0.85rem;
  background: linear-gradient(to top, rgba(10, 5, 25, 0.95), transparent);
}

@media (min-width: 640px) {
  .lens-controls-bar {
    padding: 1.25rem 0 1.5rem;
  }
}

.lens-controls-inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1.25rem;
}

.lens-counter {
  font-family: var(--font-sans);
  font-size: 0.8rem;
  font-weight: 700;
  display: flex;
  align-items: center;
  gap: 0.35rem;
  color: #e2e8f0;
}

@media (min-width: 640px) {
  .lens-counter {
    font-size: 0.85rem;
    gap: 0.4rem;
  }
}

.counter-current {
  color: #ffffff;
  font-size: 0.95rem;
}

@media (min-width: 640px) {
  .counter-current {
    font-size: 1rem;
  }
}

.counter-divider {
  opacity: 0.4;
}

.counter-total {
  opacity: 0.6;
}

.lens-bars {
  display: flex;
  align-items: center;
  gap: 0.4rem;
  flex: 1;
  max-width: 12rem;
}

@media (min-width: 640px) {
  .lens-bars {
    gap: 0.5rem;
    max-width: 14rem;
  }
}

.lens-bar-btn {
  flex: 1;
  height: 4px;
  background-color: rgba(255, 255, 255, 0.2);
  border: none;
  padding: 0;
  cursor: pointer;
  border-radius: 9999px;
  position: relative;
  transition: background-color 0.3s ease;
}

.lens-bar-btn:hover {
  background-color: rgba(255, 255, 255, 0.4);
}

.lens-bar-btn.is-active {
  background-color: #a855f7;
}

.lens-nav-buttons {
  display: flex;
  align-items: center;
  gap: 0.45rem;
}

.lens-nav-btn {
  width: 2.1rem;
  height: 2.1rem;
  border-radius: 9999px;
  background-color: rgba(255, 255, 255, 0.1);
  border: 1px solid rgba(255, 255, 255, 0.2);
  color: #ffffff;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: background-color 0.2s ease, border-color 0.2s ease;
}

@media (min-width: 640px) {
  .lens-nav-btn {
    width: 2.25rem;
    height: 2.25rem;
  }
}

.lens-nav-btn:hover {
  background-color: rgba(255, 255, 255, 0.25);
  border-color: rgba(255, 255, 255, 0.5);
}

/* Transições de Texto */
.text-fade-enter-active,
.text-fade-leave-active {
  transition: opacity 0.3s cubic-bezier(0.16, 1, 0.3, 1), transform 0.3s cubic-bezier(0.16, 1, 0.3, 1);
}

.text-fade-enter-from {
  opacity: 0;
  transform: translateY(8px);
}

.text-fade-leave-to {
  opacity: 0;
  transform: translateY(-8px);
}
</style>
