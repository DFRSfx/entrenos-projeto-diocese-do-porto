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
  // Calcular o progresso de 0 (quando o contentor entra) a 1 (quando está centrado/rolado)
  const totalDistance = rect.height - windowHeight * 0.2
  const currentScroll = windowHeight - rect.top
  const rawProgress = currentScroll / totalDistance
  const clamped = Math.max(0, Math.min(1, rawProgress))
  scrollProgress.value = clamped
  ticking = false
}

const handleScroll = () => {
  if (isMobile.value || !containerRef.value) return

  if (!ticking) {
    window.requestAnimationFrame(updateScroll)
    ticking = true
  }
}

// Ao fazer scroll fora do tablet (na janela), mexe também no conteúdo interno do tablet até chegar ao final
const onWheel = (e: WheelEvent) => {
  if (isMobile.value || !screenRef.value || !containerRef.value) return

  // Se o cursor já estiver dentro do tablet, o scroll nativo do elemento atua normalmente
  if (screenRef.value.contains(e.target as Node)) {
    return
  }

  const rect = containerRef.value.getBoundingClientRect()
  const windowHeight = window.innerHeight

  // O tablet está em foco e centrado no viewport
  const tabletInView = rect.top <= windowHeight * 0.35 && rect.bottom >= windowHeight * 0.55

  if (!tabletInView) return

  const screen = screenRef.value
  const maxScroll = screen.scrollHeight - screen.clientHeight
  if (maxScroll <= 0) return

  if (e.deltaY > 0) {
    // Scroll para baixo: mexe no tablet até atingir o fundo
    if (screen.scrollTop < maxScroll - 1) {
      e.preventDefault()
      screen.scrollTop = Math.min(maxScroll, screen.scrollTop + e.deltaY)
    }
  } else if (e.deltaY < 0) {
    // Scroll para cima: mexe no tablet até atingir o topo
    if (screen.scrollTop > 1) {
      e.preventDefault()
      screen.scrollTop = Math.max(0, screen.scrollTop + e.deltaY)
    }
  }
}

onMounted(() => {
  checkMobile()
  handleScroll()
  window.addEventListener('resize', checkMobile, { passive: true })
  window.addEventListener('scroll', handleScroll, { passive: true })
  window.addEventListener('wheel', onWheel, { passive: false })
})

onUnmounted(() => {
  window.removeEventListener('resize', checkMobile)
  window.removeEventListener('scroll', handleScroll)
  window.removeEventListener('wheel', onWheel)
})

// Mapeamento idêntico ao Framer Motion:
// rotate: mobile [0deg fixo], desktop [20deg -> 0deg]
const rotateX = computed(() => {
  if (isMobile.value) return '0'
  const p = scrollProgress.value
  return (20 * (1 - p)).toFixed(2)
})

// scale: mobile [1 fixo para legibilidade e toque perfeito], desktop [1.05 -> 1]
const scale = computed(() => {
  if (isMobile.value) return '1'
  const p = scrollProgress.value
  return (1.05 - 0.05 * p).toFixed(3)
})

// translate: mobile [0px], desktop [0 -> -60px]
const translateY = computed(() => {
  if (isMobile.value) return '0'
  const p = scrollProgress.value
  return (-60 * p).toFixed(1)
})
</script>

<template>
  <div ref="containerRef" class="container-scroll-root" :class="{ 'is-mobile': isMobile }">
    <div class="scroll-perspective-wrapper">
      <!-- Header animado -->
      <div
        class="scroll-header"
        :style="{
          transform: `translateY(${translateY}px)`
        }"
      >
        <slot name="title"></slot>
      </div>

      <!-- Tablet Card 3D animado (Desktop) / Moldura Fluida Natural (Mobile) -->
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
        </div>

        <!-- Ecrã interno do Tablet associado ao scroll -->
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
    min-height: 75rem;
    padding: 3rem 1.5rem 5rem 1.5rem;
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
    perspective: 1000px;
  }
}

.scroll-header {
  max-width: 58rem;
  margin: 0 auto;
  text-align: center;
  z-index: 10;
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
    margin-top: -1.5rem;
    height: 48rem;
    border-radius: 40px;
    padding: 1.25rem;
    border-width: 6px;
    box-shadow: 0 24px 48px -12px rgba(0, 0, 0, 0.22);
  }
}

/* Detalhe da câmara do Tablet */
.tablet-bezel-top {
  display: flex;
  align-items: center;
  justify-content: center;
  padding-bottom: 0.5rem;
}

.tablet-camera-dot {
  width: 8px;
  height: 8px;
  background-color: #09090b;
  border: 1px solid #3f3f46;
  border-radius: 50%;
}

/* Ecrã de vidro interno: Fluxo contínuo sem aprisionamento de toque em Mobile */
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
    scrollbar-color: rgba(124, 58, 237, 0.3) transparent;
  }

  .tablet-screen-inner::-webkit-scrollbar {
    width: 6px;
  }

  .tablet-screen-inner::-webkit-scrollbar-thumb {
    background-color: rgba(124, 58, 237, 0.3);
    border-radius: 9999px;
  }
}
</style>
