<script setup lang="ts">
import { ref, onMounted, onUnmounted, computed, nextTick } from 'vue'

const containerRef = ref<HTMLElement | null>(null)
const headerRef = ref<HTMLElement | null>(null)
const screenRef = ref<HTMLElement | null>(null)
const contentMoverRef = ref<HTMLElement | null>(null)

const isMobile = ref(false)
const headerNaturalHeight = ref(240)
const entryProgress = ref(0) // 0 a 1 (animação de entrada do título e docking do tablet)
const internalScrollY = ref(0) // Píxeis que o conteúdo interno do tablet já deslizou
const maxInternalScroll = ref(0) // Total de píxeis que o conteúdo interno pode deslizar
const totalTrackHeight = ref(1200)

const entryAnimationDistance = computed(() => {
  return isMobile.value ? 220 : 260
})

const measureHeader = () => {
  if (!headerRef.value) return
  const child = headerRef.value.firstElementChild as HTMLElement | null
  if (child) {
    headerNaturalHeight.value = child.offsetHeight
  } else {
    headerNaturalHeight.value = headerRef.value.offsetHeight
  }
}

const measureLayout = () => {
  if (typeof window === 'undefined') return
  isMobile.value = window.innerWidth < 768
  measureHeader()

  if (!screenRef.value || !contentMoverRef.value) {
    maxInternalScroll.value = 0
    return
  }

  // Mede quanto conteúdo existe dentro do tablet vs a janela visível do tablet
  const contentHeight = contentMoverRef.value.scrollHeight
  const screenHeight = screenRef.value.clientHeight
  maxInternalScroll.value = Math.max(0, contentHeight - screenHeight)

  // Altura total da secção = Altura do ecrã + distância da animação de entrada + scroll interno do tablet + margem final
  totalTrackHeight.value =
    window.innerHeight + entryAnimationDistance.value + maxInternalScroll.value + 60
}

let ticking = false

const updateScroll = () => {
  if (!containerRef.value) {
    ticking = false
    return
  }

  const rect = containerRef.value.getBoundingClientRect()
  const entryPx = entryAnimationDistance.value
  const stickyTop = isMobile.value ? 60 : 76

  // Quantos píxeis o utilizador já rolou dentro desta secção
  const scrolledIntoSection = -rect.top + stickyTop

  // FASE 1: Rola os primeiros entryPx -> alinha o tablet direito (0deg) e recolhe o título suavemente
  const rawEntry = scrolledIntoSection / entryPx
  entryProgress.value = Math.max(0, Math.min(1, rawEntry))

  // FASE 2: Assim que o tablet está perfeitamente estacionado (entryProgress === 1),
  // todo o scroll seguinte desliza o conteúdo interno do tablet até ao fim!
  const remainingScroll = Math.max(0, scrolledIntoSection - entryPx)
  internalScrollY.value = Math.min(maxInternalScroll.value, remainingScroll)

  ticking = false
}

const handleScroll = () => {
  if (!ticking) {
    window.requestAnimationFrame(updateScroll)
    ticking = true
  }
}

const handleResize = () => {
  measureLayout()
  updateScroll()
}

let resizeObserver: ResizeObserver | null = null

onMounted(async () => {
  await nextTick()
  measureLayout()
  updateScroll()

  window.addEventListener('resize', handleResize, { passive: true })
  window.addEventListener('scroll', handleScroll, { passive: true })

  // Recalcula dinamicamente quando os workshops forem filtrados pelo utilizador
  if (contentMoverRef.value) {
    resizeObserver = new ResizeObserver(() => {
      measureLayout()
      updateScroll()
    })
    resizeObserver.observe(contentMoverRef.value)
  }
})

onUnmounted(() => {
  window.removeEventListener('resize', handleResize)
  window.removeEventListener('scroll', handleScroll)
  resizeObserver?.disconnect()
})

// Rotação suave 3D até ficar 100% alinhado
const rotateX = computed(() => {
  if (isMobile.value) {
    return (8 * (1 - entryProgress.value)).toFixed(2)
  }
  return (18 * (1 - entryProgress.value)).toFixed(2)
})

const scale = computed(() => {
  if (isMobile.value) {
    return (0.97 + 0.03 * entryProgress.value).toFixed(3)
  }
  return (0.94 + 0.06 * entryProgress.value).toFixed(3)
})

const translateY = computed(() => {
  return (-50 * entryProgress.value).toFixed(1)
})

const headerOpacity = computed(() => {
  return Math.max(0, 1 - entryProgress.value * 1.25)
})

// O cabeçalho encolhe dinamicamente até 0px para o tablet ocupar o topo da área sticky sem empurrar a base para fora
const headerMarginBottom = computed(() => {
  const h = headerNaturalHeight.value || 240
  return `${-Math.round(h * entryProgress.value)}px`
})

// Progresso da barra de scroll visual do tablet (0% a 100%)
const scrollBarThumbTop = computed(() => {
  if (maxInternalScroll.value <= 0) return 0
  return (internalScrollY.value / maxInternalScroll.value) * 82
})
</script>

<template>
  <div
    ref="containerRef"
    class="container-scroll-root"
    :class="{ 'is-mobile': isMobile }"
    :style="{ height: `${totalTrackHeight}px` }"
  >
    <!-- Contentor Sticky que mantém o Tablet estacionado no ecrã com a base 100% visível em todas as resoluções -->
    <div class="scroll-perspective-wrapper">
      <!-- Header com animação de subida e desvanecimento -->
      <div
        ref="headerRef"
        class="scroll-header"
        :style="{
          transform: `translateY(${translateY}px)`,
          opacity: headerOpacity,
          marginBottom: headerMarginBottom,
          pointerEvents: entryProgress > 0.7 ? 'none' : 'auto'
        }"
      >
        <slot name="title"></slot>
      </div>

      <!-- Moldura do Tablet com dimensões adaptadas ao ecrã para nunca cortar na base -->
      <div
        class="tablet-mockup-card"
        :style="{
          transform: `rotateX(${rotateX}deg) scale(${scale})`,
          transformOrigin: 'top center'
        }"
      >
        <!-- Detalhe da moldura do Tablet: Câmara e Sensores -->
        <div class="tablet-bezel-top" aria-hidden="true">
          <div class="tablet-camera-dot"></div>
        </div>

        <!-- Ecrã interno do Tablet associado ao scroll fluido -->
        <div ref="screenRef" class="tablet-screen-inner">
          <!-- Barra de Status Fixa no topo do Tablet -->
          <slot name="statusbar"></slot>

          <!-- Área visível do Tablet que desliza com o scroll da janela -->
          <div class="tablet-viewport-mask">
            <!-- Scrollbar personalizada subtil para indicar o progresso do dashboard -->
            <div
              v-if="maxInternalScroll > 10"
              class="tablet-scrollbar-track"
              aria-hidden="true"
            >
              <div
                class="tablet-scrollbar-thumb"
                :style="{ top: `${scrollBarThumbTop}%` }"
              ></div>
            </div>

            <div
              ref="contentMoverRef"
              class="tablet-content-mover"
              :style="{
                transform: `translate3d(0, -${internalScrollY}px, 0)`
              }"
            >
              <slot></slot>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
/* Contentor Raiz do Percurso de Scroll */
.container-scroll-root {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: flex-start;
  position: relative;
  padding: 1rem 0.75rem 2rem 0.75rem;
  width: 100%;
}

@media (min-width: 768px) {
  .container-scroll-root {
    padding: 1.5rem 1.5rem 3rem 1.5rem;
  }
}

/* Wrapper STICKY que mantém o Tablet perfeitamente estacionado logo abaixo da Navbar */
.scroll-perspective-wrapper {
  width: 100%;
  max-width: 1200px;
  position: sticky;
  top: 3.75rem; /* ~60px, folga visual abaixo da Navbar móvel */
  display: flex;
  flex-direction: column;
  align-items: center;
  perspective: 1000px;
  z-index: 20;
}

@media (min-width: 768px) {
  .scroll-perspective-wrapper {
    top: 4.75rem; /* ~76px, folga visual abaixo da Navbar desktop */
    perspective: 1200px;
  }
}

.scroll-header {
  max-width: 58rem;
  margin: 0 auto;
  text-align: center;
  z-index: 10;
  will-change: transform, opacity, margin-bottom;
}

/* Moldura do Tablet: Dimensões calculadas para a base NUNCA ser cortada pelo fundo do ecrã */
.tablet-mockup-card {
  max-width: 1100px;
  margin-top: 0;
  width: 100%;
  /* Em Mobile: top é 3.75rem (60px) + margem inferior de 1rem (16px) = 4.75rem */
  height: calc(100vh - 4.75rem);
  height: calc(100dvh - 4.75rem);
  background-color: #1e1e24;
  border: 3px solid #52525b;
  border-radius: 22px;
  padding: 0.5rem;
  position: relative;
  display: flex;
  flex-direction: column;
  touch-action: pan-y;
  box-shadow: 0 10px 25px -5px rgba(15, 23, 42, 0.15);
  will-change: transform;
  z-index: 20;
}

@media (min-width: 768px) {
  .tablet-mockup-card {
    /* Em Desktop: top é 4.75rem (76px) + margem inferior de 1.5rem (24px) = 6.25rem */
    height: min(calc(100vh - 6.25rem), 46rem);
    height: min(calc(100dvh - 6.25rem), 46rem);
    border-radius: 36px;
    padding: 0.85rem;
    border-width: 5px;
    box-shadow: 0 24px 48px -12px rgba(0, 0, 0, 0.24);
  }
}

/* Detalhe da câmara do Tablet */
.tablet-bezel-top {
  display: flex;
  align-items: center;
  justify-content: center;
  padding-bottom: 0.35rem;
  flex-shrink: 0;
}

@media (min-width: 768px) {
  .tablet-bezel-top {
    padding-bottom: 0.5rem;
  }
}

.tablet-camera-dot {
  width: 7px;
  height: 7px;
  background-color: #09090b;
  border: 1px solid #3f3f46;
  border-radius: 50%;
}

@media (min-width: 768px) {
  .tablet-camera-dot {
    width: 8px;
    height: 8px;
  }
}

/* Ecrã de vidro interno */
.tablet-screen-inner {
  height: 100%;
  width: 100%;
  overflow: hidden;
  border-radius: 16px;
  background-color: #f8fafc;
  position: relative;
  display: flex;
  flex-direction: column;
}

@media (min-width: 768px) {
  .tablet-screen-inner {
    border-radius: 24px;
  }
}

.tablet-viewport-mask {
  width: 100%;
  flex: 1;
  min-height: 0;
  overflow: hidden;
  position: relative;
  touch-action: pan-y;
}

.tablet-content-mover {
  width: 100%;
  will-change: transform;
}

/* Indicador de Scroll lateral subtil dentro do tablet */
.tablet-scrollbar-track {
  position: absolute;
  right: 4px;
  top: 8px;
  bottom: 8px;
  width: 5px;
  background-color: rgba(124, 58, 237, 0.08);
  border-radius: 9999px;
  z-index: 30;
  pointer-events: none;
}

.tablet-scrollbar-thumb {
  position: absolute;
  left: 0;
  width: 100%;
  height: 18%;
  background-color: rgba(124, 58, 237, 0.35);
  border-radius: 9999px;
}
</style>
