<script setup lang="ts">
import { ref, onMounted, onUnmounted, computed, nextTick } from 'vue'

const containerRef = ref<HTMLElement | null>(null)
const headerRef = ref<HTMLElement | null>(null)
const screenRef = ref<HTMLElement | null>(null)
const contentMoverRef = ref<HTMLElement | null>(null)

const isMobile = ref(false)
const windowHeight = ref(800)
const navHeight = ref(108) // Altura dinâmica da barra de navegação superior
const headerNaturalHeight = ref(240) // Altura dinâmica do texto do cabeçalho
const entryProgress = ref(0) // 0 a 1 (animação de entrada do título e docking do tablet)
const internalScrollY = ref(0) // Píxeis que o conteúdo interno do tablet já deslizou
const maxInternalScroll = ref(0) // Total de píxeis que o conteúdo interno pode deslizar
const totalTrackHeight = ref(1200)

// Folgas ergonómicas entre navbar, tablet e fundo do ecrã
const topGap = computed(() => (isMobile.value ? 10 : 16))
const bottomGap = computed(() => (isMobile.value ? 14 : 20))
// Espaço generoso e elegante entre o texto introdutório e o início da moldura do tablet
const headerGap = computed(() => (isMobile.value ? 32 : 48))

// Ponto sticky exato: o tablet estaciona logo abaixo da navbar com folga de segurança
const stickyTop = computed(() => navHeight.value + topGap.value)

// Altura do tablet calculada para que a base NUNCA seja cortada em qualquer resolução
const tabletHeight = computed(() => {
  const available = windowHeight.value - (navHeight.value + topGap.value + bottomGap.value)
  const maxCap = isMobile.value ? 850 : 760
  return Math.max(380, Math.min(available, maxCap))
})

const entryAnimationDistance = computed(() => {
  return isMobile.value ? 220 : 260
})

const measureNav = () => {
  if (typeof document === 'undefined') return
  const siteHeader = document.querySelector('header.site-header')
  if (siteHeader) {
    navHeight.value = Math.round(siteHeader.getBoundingClientRect().height)
  }
}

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
  windowHeight.value = window.innerHeight
  isMobile.value = window.innerWidth < 768
  measureNav()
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
    windowHeight.value + entryAnimationDistance.value + maxInternalScroll.value + 80
}

let ticking = false

const updateScroll = () => {
  if (!containerRef.value) {
    ticking = false
    return
  }

  const rect = containerRef.value.getBoundingClientRect()
  const entryPx = entryAnimationDistance.value

  // Quantos píxeis o utilizador já rolou dentro desta secção (inicia perfeitamente a 0 no scroll topo)
  const scrolledIntoSection = Math.max(0, -rect.top + navHeight.value)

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
let navObserver: ResizeObserver | null = null

onMounted(async () => {
  await nextTick()
  measureLayout()
  updateScroll()

  window.addEventListener('resize', handleResize, { passive: true })
  window.addEventListener('scroll', handleScroll, { passive: true })

  // Observa alterações de dimensões na barra de navegação do site
  const siteHeader = document.querySelector('header.site-header')
  if (siteHeader) {
    navObserver = new ResizeObserver(() => {
      measureLayout()
      updateScroll()
    })
    navObserver.observe(siteHeader)
  }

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
  navObserver?.disconnect()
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
  return (-35 * entryProgress.value).toFixed(1)
})

const headerOpacity = computed(() => {
  return Math.max(0, 1 - entryProgress.value * 1.3)
})

// Recolhe do gap inicial (+48px desktop / +32px mobile) até -headerNaturalHeight
const headerMarginBottom = computed(() => {
  const h = headerNaturalHeight.value || 240
  const gap = headerGap.value
  const val = Math.round(gap * (1 - entryProgress.value) - h * entryProgress.value)
  return `${val}px`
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
    <!-- Contentor Sticky com topo dinâmico para nunca ficar sob a barra de navegação -->
    <div
      class="scroll-perspective-wrapper"
      :style="{ top: `${stickyTop}px` }"
    >
      <!-- Header com animação de subida, desvanecimento e espaço generoso até ao tablet -->
      <div
        ref="headerRef"
        class="scroll-header"
        :style="{
          transform: `translateY(${translateY}px)`,
          opacity: headerOpacity,
          marginBottom: headerMarginBottom,
          pointerEvents: entryProgress > 0.6 ? 'none' : 'auto'
        }"
      >
        <slot name="title"></slot>
      </div>

      <!-- Moldura do Tablet com altura e topo adaptados para nunca cortar nem no topo nem na base -->
      <div
        class="tablet-mockup-card"
        :style="{
          height: `${tabletHeight}px`,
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
/* Contentor Raiz do Percurso de Scroll com folga superior graciosa */
.container-scroll-root {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: flex-start;
  position: relative;
  padding: 1.5rem 0.75rem 2.5rem 0.75rem;
  width: 100%;
}

@media (min-width: 768px) {
  .container-scroll-root {
    padding: 2.25rem 1.5rem 3.5rem 1.5rem;
  }
}

/* Wrapper STICKY que mantém o Tablet perfeitamente estacionado logo abaixo da Navbar */
.scroll-perspective-wrapper {
  width: 100%;
  max-width: 1200px;
  position: sticky;
  display: flex;
  flex-direction: column;
  align-items: center;
  perspective: 1000px;
  z-index: 20;
}

@media (min-width: 768px) {
  .scroll-perspective-wrapper {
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

/* Moldura do Tablet: Dimensões calculadas para nunca cortar nem no topo nem na base */
.tablet-mockup-card {
  max-width: 1100px;
  margin-top: 0;
  width: 100%;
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
