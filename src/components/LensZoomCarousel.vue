<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'
import { RouterLink } from 'vue-router'
import {
  ChevronLeft,
  ChevronRight,
  Sparkles,
  ArrowRight,
  ExternalLink,
  ShieldCheck,
  Pause,
  Play
} from 'lucide-vue-next'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'

interface SlideItem {
  title: string
  caption: string
  image: string
  primaryAction?: { label: string; to: string }
  secondaryAction?: { label: string; to: string }
}

interface Props {
  slides?: SlideItem[]
  autoplayInterval?: number
  height?: string
}

const props = withDefaults(defineProps<Props>(), {
  slides: () => [
    {
      title: 'Estar presente também é cuidar: encontros intergeracionais em Sermonde.',
      caption: 'A proposta aproxima o Grupo de Jovens, entidades parceiras locais e a comunidade, planeando 12 workshops gratuitos ao longo de 3 meses no Centro Social de Sermonde.',
      image: 'https://images.unsplash.com/photo-1576765608535-5f04d1e3f289?auto=format&fit=crop&w=1920&q=85',
      primaryAction: { label: 'Conhecer o Projeto', to: '/como-funciona' },
      secondaryAction: { label: 'Como Participar', to: '/participar' }
    },
    {
      title: 'A tecnologia como instrumento; o contacto humano no centro.',
      caption: 'Apoio paciente e prático com os telemóveis dos próprios participantes (chamadas, mensagens e segurança), sem retenção de palavras-passe nem formalidades complexas.',
      image: 'https://images.unsplash.com/photo-1620856902651-ce18d6d31d42?auto=format&fit=crop&w=1920&q=85',
      primaryAction: { label: 'Como Participar', to: '/participar' },
      secondaryAction: { label: 'Ver Consola Demo', to: '/demo' }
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
      primaryAction: { label: 'Apresentação do Projeto', to: '/como-funciona' },
      secondaryAction: { label: 'Colaboração Jovem', to: '/participar' }
    }
  ],
  autoplayInterval: 6500,
  height: '85svh'
})

const currentIndex = ref(0)
const isPlaying = ref(true)
let timer: ReturnType<typeof setInterval> | null = null

const startAutoplay = () => {
  stopAutoplay()
  if (isPlaying.value) {
    timer = setInterval(() => {
      nextSlide()
    }, props.autoplayInterval)
  }
}

const stopAutoplay = () => {
  if (timer) {
    clearInterval(timer)
    timer = null
  }
}

const nextSlide = () => {
  currentIndex.value = (currentIndex.value + 1) % props.slides.length
}

const prevSlide = () => {
  currentIndex.value = (currentIndex.value - 1 + props.slides.length) % props.slides.length
}

const goToSlide = (idx: number) => {
  currentIndex.value = idx
  startAutoplay()
}

const togglePlay = () => {
  isPlaying.value = !isPlaying.value
  if (isPlaying.value) {
    startAutoplay()
  } else {
    stopAutoplay()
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
    class="relative w-full overflow-hidden bg-slate-950 text-white select-none"
    :style="{ height }"
    aria-label="Apresentação em destaque"
    role="region"
  >
    <!-- Slides com Transição e Efeito Ken Burns Suave -->
    <div
      v-for="(slide, index) in slides"
      :key="index"
      class="absolute inset-0 transition-opacity duration-1000 ease-out"
      :class="index === currentIndex ? 'opacity-100 z-10' : 'opacity-0 z-0 pointer-events-none'"
      :aria-hidden="index !== currentIndex"
    >
      <!-- Imagem de Fundo com Zoom Suave (Ken Burns Effect) -->
      <div
        class="absolute inset-0 bg-cover bg-center transition-transform duration-[7000ms] ease-out will-change-transform"
        :class="index === currentIndex ? 'scale-105' : 'scale-100'"
        :style="{ backgroundImage: `url(${slide.image})` }"
      ></div>

      <!-- Gradientes Sobrepostos para Contraste Editorial e Leitura Perfeita -->
      <div class="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/70 to-slate-950/40"></div>
      <div class="absolute inset-0 bg-gradient-to-r from-slate-950/90 via-slate-950/60 to-transparent"></div>

      <!-- Conteúdo do Slide -->
      <div class="relative h-full flex flex-col justify-end pb-16 sm:pb-20 md:pb-24 px-4 sm:px-6 md:px-12 max-w-7xl mx-auto z-20">
        <div class="max-w-3xl space-y-4 md:space-y-6">
          <!-- Kicker de Contexto -->
          <div class="flex items-center gap-2 flex-wrap">
            <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-violet-500/20 text-violet-200 border border-violet-400/30 backdrop-blur-md">
              <Sparkles :size="13" class="text-violet-300" />
              <span>Concurso «Atreve-te a Sonhar!» · Diocese do Porto</span>
            </span>
            <span class="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium bg-white/10 text-slate-200 border border-white/10 backdrop-blur-md">
              12 Workshops · Centro Social de Sermonde
            </span>
          </div>

          <!-- Título Principal com Tipografia Editorial -->
          <h1 class="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black text-white tracking-tight leading-[1.08] drop-shadow-sm">
            {{ slide.title }}
          </h1>

          <!-- Legenda Informativa com Alta Legibilidade -->
          <p class="text-base sm:text-lg md:text-xl text-slate-200 leading-relaxed font-normal max-w-2xl text-shadow">
            {{ slide.caption }}
          </p>

          <!-- Ações Primária e Secundária -->
          <div class="pt-2 flex flex-wrap items-center gap-3 sm:gap-4">
            <RouterLink
              v-if="slide.primaryAction"
              :to="slide.primaryAction.to"
              class="inline-flex"
            >
              <Button size="lg" class="bg-violet-600 hover:bg-violet-700 text-white font-bold text-sm sm:text-base px-6 shadow-lg shadow-violet-950/50 flex items-center gap-2">
                <span>{{ slide.primaryAction.label }}</span>
                <ArrowRight :size="16" />
              </Button>
            </RouterLink>

            <RouterLink
              v-if="slide.secondaryAction"
              :to="slide.secondaryAction.to"
              class="inline-flex"
            >
              <Button
                variant="outline"
                size="lg"
                class="bg-white/10 hover:bg-white/20 text-white border-white/20 font-semibold text-sm sm:text-base backdrop-blur-md"
              >
                <span>{{ slide.secondaryAction.label }}</span>
              </Button>
            </RouterLink>
          </div>
        </div>
      </div>
    </div>

    <!-- Controlos Inferiores: Indicadores de Barra e Pausa -->
    <div class="absolute bottom-6 left-0 right-0 z-30 px-4 sm:px-6 md:px-12 max-w-7xl mx-auto flex items-center justify-between pointer-events-none">
      <!-- Indicadores de Passos com Barras de Progresso -->
      <div class="flex items-center gap-2 pointer-events-auto">
        <button
          v-for="(_, idx) in slides"
          :key="idx"
          @click="goToSlide(idx)"
          class="group relative h-2 transition-all duration-300 rounded-full overflow-hidden"
          :class="idx === currentIndex ? 'w-10 bg-white' : 'w-3 bg-white/30 hover:bg-white/50'"
          :aria-label="`Ir para o diapositivo ${idx + 1}`"
          :aria-current="idx === currentIndex"
        >
          <span class="sr-only">Slide {{ idx + 1 }}</span>
        </button>
      </div>

      <!-- Controlos de Navegação e Reprodução -->
      <div class="flex items-center gap-2 pointer-events-auto">
        <button
          @click="togglePlay"
          class="w-9 h-9 rounded-full bg-slate-900/60 hover:bg-slate-900/90 text-white/80 hover:text-white flex items-center justify-center border border-white/10 backdrop-blur-md transition-colors"
          :aria-label="isPlaying ? 'Pausar apresentação automática' : 'Retomar apresentação automática'"
        >
          <Pause v-if="isPlaying" :size="14" />
          <Play v-else :size="14" class="ml-0.5" />
        </button>

        <button
          @click="prevSlide"
          class="w-9 h-9 rounded-full bg-slate-900/60 hover:bg-slate-900/90 text-white/80 hover:text-white flex items-center justify-center border border-white/10 backdrop-blur-md transition-colors"
          aria-label="Diapositivo anterior"
        >
          <ChevronLeft :size="18" />
        </button>

        <button
          @click="nextSlide"
          class="w-9 h-9 rounded-full bg-slate-900/60 hover:bg-slate-900/90 text-white/80 hover:text-white flex items-center justify-center border border-white/10 backdrop-blur-md transition-colors"
          aria-label="Próximo diapositivo"
        >
          <ChevronRight :size="18" />
        </button>
      </div>
    </div>
  </section>
</template>

<style scoped>
.text-shadow {
  text-shadow: 0 2px 8px rgba(0, 0, 0, 0.4);
}
</style>
