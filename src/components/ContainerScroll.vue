<script setup lang="ts">
import { ref, onMounted, onUnmounted, computed, nextTick } from 'vue'

const containerRef = ref<HTMLElement | null>(null)
const screenRef = ref<HTMLElement | null>(null)
const contentMoverRef = ref<HTMLElement | null>(null)

const isMobile = ref(false)
const entryProgress = ref(0) // 0 a 1 (animação 3D de entrada do título e tablet)
const internalScrollY = ref(0) // Píxeis que o conteúdo interno do tablet já deslizou
const maxInternalScroll = ref(0) // Total de píxeis que o conteúdo interno pode deslizar
const totalTrackHeight = ref(1200)

// Distância de scroll (em px) usada para endireitar o tablet de 20deg para 0deg
const ENTRY_ANIMATION_PX = 280

const measureLayout = () => {
  if (typeof window === 'undefined') return
  isMobile.value = window.innerWidth < 768

  if (isMobile.value || !screenRef.value || !contentMoverRef.value) {
    maxInternalScroll.value = 0
    return
  }

  // Mede quanto conteúdo existe dentro do tablet vs a janela visível do tablet
  const contentHeight = contentMoverRef.value.scrollHeight
  const screenHeight = screenRef.value.clientHeight
  maxInternalScroll.value = Math.max(0, contentHeight - screenHeight)

  // Altura total da secção = Altura do ecrã + distância da animação 3D + scroll interno do tablet
  totalTrackHeight.value =
    window.innerHeight + ENTRY_ANIMATION_PX + maxInternalScroll.value + 80
}

let ticking = false

const updateScroll = () => {
  if (isMobile.value || !containerRef.value) {
    ticking = false
    return
  }

  const rect = containerRef.value.getBoundingClientRect()

  // Quantos píxeis o utilizador já rolou dentro desta secção
  // Começa a contar assim que o topo da secção se aproxima do topo da janela
  const scrolledIntoSection = -rect.top + 40

  // FASE 1: Rola os primeiros 280px -> inclina o tablet de 20deg até 0deg e sobe o título
  const rawEntry = scrolledIntoSection / ENTRY_ANIMATION_PX
  entryProgress.value = Math.max(0, Math.min(1, rawEntry))

  // FASE 2: Assim que o tablet está direito (entryProgress === 1), todo o scroll seguinte
  // move o conteúdo interno do tablet até ao fundo!
  const remainingScroll = Math.max(0, scrolledIntoSection - ENTRY_ANIMATION_PX)
  internalScrollY.value = Math.min(maxInternalScroll.value, remainingScroll)

  ticking = false
}

const handleScroll = () => {
  if (isMobile.value) return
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

  // Sempre que o utilizador filtrar atividades dentro do tablet, recalcula a altura automaticamente!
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

// Transformações 3D no Desktop (idênticas às tuas, mas sincronizadas com a Fase 1)
const rotateX = computed(() => {
  if (isMobile.value) return '0'
  return (20 * (1 - entryProgress.value)).toFixed(2)
})

const scale = computed(() => {
  if (isMobile.value) return '1'
  return (0.94 + 0.06 * entryProgress.value).toFixed(3)
})

const translateY = computed(() => {
  if (isMobile.value) return '0'
  return (-80 * entryProgress.value).toFixed(1)
})

const headerOpacity = computed(() => {
  if (isMobile.value) return 1
  return Math.max(0, 1 - entryProgress.value * 1.15)
})

// Faz o espaço do título encolher à medida que o tablet sobe para ficar fixo no centro do ecrã
const headerMarginBottom = computed(() => {
  if (isMobile.value) return '0px'
  return `${-155 * entryProgress.value}px`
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
    :style="!isMobile ? { height: `${totalTrackHeight}px` } : {}"
  >
    <!-- Contentor Sticky que mantém o Tablet estacionado no ecrã enquanto dás scroll -->
    <div class="scroll-perspective-wrapper">
      <!-- Header animado -->
      <div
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

        <!-- Ecrã interno do Tablet associado ao scroll único da página -->
        <div ref="screenRef" class="tablet-screen-inner">
          <!-- Barra de Status Fixa no topo do Tablet -->
          <slot name="statusbar"></slot>

          <!-- Área que desliza com o scroll da janela -->
          <div class="tablet-viewport-mask">
            <!-- Scrollbar customizada subtil para mostrar o progresso dentro do tablet -->
            <div
              v-if="!isMobile && maxInternalScroll > 10"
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
                transform: isMobile ? 'none' : `translate3d(0, -${internalScrollY}px, 0)`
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
/* Contentor Raiz do Scroll */
.container-scroll-root {
  min-height: auto;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: flex-start;
  position: relative;
  padding: 1rem 0.75rem 2.5rem 0.75rem;
  width: 100%;
}

@media (min-width: 768px) {
  .container-scroll-root {
    padding: 2.5rem 1.5rem 4rem 1.5rem;
  }
}

/* No Desktop, este wrapper fica STICKY (preso no ecrã) enquanto a página rola */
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
    top: 5.25rem; /* Fica estacionado logo abaixo da tua Navbar */
    perspective: 1000px;
  }
}

.scroll-header {
  max-width: 58rem;
  margin: 0 auto;
  text-align: center;
  z-index: 10;
  will-change: transform, opacity, margin-bottom;
}

/* Moldura do Tablet */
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
  will-change: transform;
  z-index: 20;
}

@media (min-width: 768px) {
  .tablet-mockup-card {
    margin-top: 1rem;
    /* Altura adaptada ao ecrã para o tablet caber inteiro quando estacionado */
    height: calc(100vh - 7.5rem);
    max-height: 46rem;
    border-radius: 40px;
    padding: 1.15rem;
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
  flex-shrink: 0;
}

.tablet-camera-dot {
  width: 8px;
  height: 8px;
  background-color: #09090b;
  border: 1px solid #3f3f46;
  border-radius: 50%;
}

/* Ecrã de vidro interno */
.tablet-screen-inner {
  height: auto;
  width: 100%;
  overflow: hidden;
  border-radius: 18px;
  background-color: #f8fafc;
  position: relative;
  display: flex;
  flex-direction: column;
}

@media (min-width: 768px) {
  .tablet-screen-inner {
    height: 100%;
    border-radius: 24px;
  }
}

.tablet-viewport-mask {
  width: 100%;
  flex: 1;
  min-height: 0;
  overflow: hidden;
  position: relative;
}

.tablet-content-mover {
  width: 100%;
  will-change: transform;
}

/* Indicador de Scroll lateral subtil dentro do tablet */
.tablet-scrollbar-track {
  position: absolute;
  right: 5px;
  top: 10px;
  bottom: 10px;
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