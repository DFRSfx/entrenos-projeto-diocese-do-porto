<script setup lang="ts">
import { ref, onMounted, onUnmounted, computed } from 'vue'

const containerRef = ref<HTMLElement | null>(null)
const screenRef = ref<HTMLElement | null>(null)
const scrollProgress = ref(0)
const isMobile = ref(false)

const checkMobile = () => {
  isMobile.value = typeof window !== 'undefined' && window.innerWidth < 768
}

let ticking = false

const updateScroll = () => {
  if (isMobile.value || !containerRef.value) {
    ticking = false
    return
  }

  const rect = containerRef.value.getBoundingClientRect()
  const windowHeight = window.innerHeight
  const totalScrollable = rect.height - windowHeight

  if (totalScrollable <= 0) {
    ticking = false
    return
  }

  // Progresso relativo ao contentor fixo (0 quando o topo atinge o viewport, 1 no fim do percurso)
  const currentScroll = -rect.top
  const rawProgress = currentScroll / totalScrollable
  const p = Math.max(0, Math.min(1, rawProgress))
  scrollProgress.value = p

  // Associação do Scroll da Página com o Scroll Interno do Tablet
  // Fase 1 (0 -> 0.18): Rotação e escala 3D do tablet
  // Fase 2 (0.18 -> 0.92): O tablet fica fixo no ecrã e o scroll da página move o ecrã interno do tablet
  if (screenRef.value) {
    const maxScroll = screenRef.value.scrollHeight - screenRef.value.clientHeight
    if (maxScroll > 0) {
      if (p <= 0.18) {
        screenRef.value.scrollTop = 0
      } else {
        const innerRaw = Math.min(1, Math.max(0, (p - 0.18) / 0.74))
        // Curva suave natural (Emil Kowalski spring-ease)
        const eased = Math.sin((innerRaw * Math.PI) / 2)
        screenRef.value.scrollTop = Math.round(eased * maxScroll)
      }
    }
  }

  ticking = false
}

const handleScroll = () => {
  if (isMobile.value || !containerRef.value) return

  if (!ticking) {
    window.requestAnimationFrame(updateScroll)
    ticking = true
  }
}

onMounted(() => {
  checkMobile()
  handleScroll()
  window.addEventListener('resize', checkMobile, { passive: true })
  window.addEventListener('scroll', handleScroll, { passive: true })
})

onUnmounted(() => {
  window.removeEventListener('resize', checkMobile)
  window.removeEventListener('scroll', handleScroll)
})

// Rotação 3D: de 20deg a 0deg durante os primeiros 18% do scroll da secção
const rotateX = computed(() => {
  if (isMobile.value) return '0'
  const p = scrollProgress.value
  const p3d = Math.min(1, p / 0.18)
  return (20 * (1 - p3d)).toFixed(2)
})

// Escala do Tablet: de 1.04 a 1.0
const scale = computed(() => {
  if (isMobile.value) return '1'
  const p = scrollProgress.value
  const p3d = Math.min(1, p / 0.18)
  return (1.04 - 0.04 * p3d).toFixed(3)
})

// Deslocamento do Título no cabeçalho
const translateY = computed(() => {
  if (isMobile.value) return '0'
  const p = scrollProgress.value
  const p3d = Math.min(1, p / 0.18)
  return (-35 * p3d).toFixed(1)
})

// Opacidade do Título para focar o tablet durante o scroll profundo
const headerOpacity = computed(() => {
  if (isMobile.value) return '1'
  const p = scrollProgress.value
  if (p <= 0.18) return '1'
  const fadeP = Math.min(1, (p - 0.18) / 0.25)
  return (1 - 0.45 * fadeP).toFixed(2)
})
</script>

<template>
  <div ref="containerRef" class="container-scroll-root" :class="{ 'is-mobile': isMobile }">
    <div class="scroll-perspective-wrapper">
      <!-- Header com animação de subida e foco no scroll -->
      <div
        class="scroll-header"
        :style="{
          transform: `translateY(${translateY}px)`,
          opacity: headerOpacity
        }"
      >
        <slot name="title"></slot>
      </div>

      <!-- Tablet Mockup Card com Perspetiva 3D e Pinned Scroll Track -->
      <div
        class="tablet-mockup-card"
        :style="{
          transform: isMobile ? 'none' : `rotateX(${rotateX}deg) scale(${scale})`,
          transformOrigin: 'top center'
        }"
      >
        <!-- Detalhe da moldura do Tablet: Câmara e Sensores -->
        <div class="tablet-bezel-top" aria-hidden="true">
          <div class="tablet-camera-dot"></div>
          <span v-if="!isMobile" class="tablet-scroll-sync-pill">
            <span class="sync-dot"></span>
            Scroll sincronizado com o website
          </span>
        </div>

        <!-- Ecrã interno do Tablet associado ao Scroll do Website -->
        <div ref="screenRef" class="tablet-screen-inner">
          <slot></slot>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
/* Contentor Raiz do Scroll */
.container-scroll-root {
  min-height: auto;
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
  padding: 1rem 0.75rem 2.5rem 0.75rem;
  width: 100%;
}

@media (min-width: 768px) {
  .container-scroll-root {
    /* Altura que cria a distância de scroll suficiente para ler todo o tablet */
    height: 260vh;
    padding: 0 1.5rem;
  }
}

.scroll-perspective-wrapper {
  width: 100%;
  max-width: 1200px;
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
}

@media (min-width: 768px) {
  .scroll-perspective-wrapper {
    position: sticky;
    top: 4.25rem;
    height: calc(100vh - 5.5rem);
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: flex-start;
    perspective: 1200px;
    z-index: 20;
  }
}

.scroll-header {
  max-width: 58rem;
  margin: 0 auto;
  text-align: center;
  z-index: 10;
  transition: opacity 0.2s ease;
}

/* Moldura do Tablet: Adaptativa para Mobile sem bloqueio de toque */
.tablet-mockup-card {
  max-width: 1100px;
  margin-top: 0;
  width: 100%;
  height: auto;
  background-color: #1e1e24;
  border: 3px solid #52525b;
  border-radius: 24px;
  padding: 0.6rem;
  position: relative;
  display: flex;
  flex-direction: column;
  touch-action: pan-y;
  box-shadow: 0 10px 25px -5px rgba(15, 23, 42, 0.12);
}

@media (min-width: 768px) {
  .tablet-mockup-card {
    margin-top: 0.25rem;
    height: calc(100vh - 13.5rem);
    max-height: 720px;
    border-radius: 36px;
    padding: 1rem;
    border-width: 5px;
    box-shadow: 0 24px 50px -12px rgba(0, 0, 0, 0.28), 0 0 0 1px rgba(255, 255, 255, 0.12) inset;
    will-change: transform;
  }
}

/* Detalhe da câmara do Tablet */
.tablet-bezel-top {
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
  padding-bottom: 0.5rem;
}

.tablet-camera-dot {
  width: 8px;
  height: 8px;
  background-color: #09090b;
  border: 1px solid #3f3f46;
  border-radius: 50%;
}

.tablet-scroll-sync-pill {
  position: absolute;
  right: 0.5rem;
  top: -0.1rem;
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  font-family: var(--font-mono);
  font-size: 0.625rem;
  font-weight: 600;
  color: #a1a1aa;
  background: rgba(255, 255, 255, 0.08);
  padding: 0.15rem 0.55rem;
  border-radius: 9999px;
  letter-spacing: 0.02em;
}

.sync-dot {
  width: 5px;
  height: 5px;
  border-radius: 9999px;
  background-color: #a855f7;
  box-shadow: 0 0 6px #a855f7;
  animation: pulseSync 2s infinite ease-in-out;
}

@keyframes pulseSync {
  0%, 100% { opacity: 0.4; transform: scale(0.9); }
  50% { opacity: 1; transform: scale(1.1); }
}

/* Ecrã de vidro interno: Fluxo contínuo em Mobile e scroll sincronizado em Desktop */
.tablet-screen-inner {
  height: auto;
  width: 100%;
  overflow-y: visible;
  overflow-x: hidden;
  border-radius: 18px;
  background-color: #ffffff;
  position: relative;
  touch-action: pan-y;
}

@media (min-width: 768px) {
  .tablet-screen-inner {
    height: 100%;
    overflow-y: auto;
    border-radius: 24px;
    scrollbar-width: thin;
    scrollbar-color: rgba(124, 58, 237, 0.35) transparent;
  }

  .tablet-screen-inner::-webkit-scrollbar {
    width: 6px;
  }

  .tablet-screen-inner::-webkit-scrollbar-thumb {
    background-color: rgba(124, 58, 237, 0.35);
    border-radius: 9999px;
  }
}
</style>
