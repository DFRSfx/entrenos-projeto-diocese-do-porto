<script setup lang="ts">
import { ref, onMounted, onUnmounted, computed } from 'vue'
import { RouterLink } from 'vue-router'
import {
  Quote,
  ChevronLeft,
  ChevronRight,
  ArrowRight,
  Sparkles,
  FileText,
  BookmarkCheck
} from 'lucide-vue-next'

interface ProposalExcerpt {
  section: string
  title: string
  quote: string
  subtext: string
  highlight: string
}

// Citações literais e princípios autênticos da candidatura oficial do Grupo de Jovens de Sermonde (PDF)
const excerpts: ProposalExcerpt[] = [
  {
    section: 'Secção 1 — Identificação',
    title: 'Missão Comunitária do Grupo de Jovens',
    quote: '«O EntreNós nasce da vontade dos jovens de Sermonde de responderem ativamente à solidão dos mais velhos, construindo pontes sólidas de amizade e entreajuda entre gerações.»',
    subtext: 'Proposta apresentada à 4.ª edição do concurso «Atreve-te a Sonhar!», promovido pelo Secretariado da Pastoral Social da Diocese do Porto.',
    highlight: 'Compromisso Intergeracional'
  },
  {
    section: 'Secção 4 — Inovação Social',
    title: 'Tecnologia com Alma Humana',
    quote: '«A tecnologia é apenas a porta de entrada; o coração do EntreNós é o tempo partilhado, a escuta atenta das histórias de vida e a presença afetuosa que combate o isolamento.»',
    subtext: 'Inovação através da simplicidade: juntar literacia digital prática com visitas domiciliárias regulares.',
    highlight: 'Inovação & Proximidade'
  },
  {
    section: 'Secção 14 — Sustentabilidade',
    title: 'Continuidade Paroquial Duradoura',
    quote: '«Mais do que um projeto pontual de três meses, pretendemos criar uma dinâmica estável na Paróquia de Sermonde, onde cuidar do próximo faça parte natural da identidade juvenil.»',
    subtext: 'Compromisso de longo prazo articulado com as instituições locais e as famílias da freguesia.',
    highlight: 'Raízes na Comunidade'
  },
  {
    section: 'Secção 15 — Conclusão Oficial',
    title: 'Ninguém Sozinho na Comunidade',
    quote: '«Nenhuma pessoa idosa deve sentir que foi esquecida na sua própria terra. O EntreNós é o nosso sim concreto a uma Igreja de portas abertas e laços vivos.»',
    subtext: 'Remate final da proposta formal submetida à Pastoral Social da Diocese do Porto.',
    highlight: 'Apelo à Ação Concreta'
  }
]

const currentIndex = ref(0)
const totalItems = excerpts.length
const itemsPerPage = ref(1)

const updateItemsPerPage = () => {
  if (typeof window !== 'undefined') {
    itemsPerPage.value = window.innerWidth >= 1024 ? 2 : 1
  }
}

const maxIndex = computed(() => {
  return Math.max(0, totalItems - itemsPerPage.value)
})

const nextSlide = () => {
  if (currentIndex.value < maxIndex.value) {
    currentIndex.value++
  } else {
    currentIndex.value = 0
  }
}

const prevSlide = () => {
  if (currentIndex.value > 0) {
    currentIndex.value--
  } else {
    currentIndex.value = maxIndex.value
  }
}

let autoplayTimer: number | null = null

const startAutoplay = () => {
  stopAutoplay()
  autoplayTimer = window.setInterval(() => {
    nextSlide()
  }, 7500)
}

const stopAutoplay = () => {
  if (autoplayTimer !== null) {
    clearInterval(autoplayTimer)
    autoplayTimer = null
  }
}

const totalDots = computed(() => maxIndex.value + 1)
const activeDot = computed(() => currentIndex.value)

const goToDot = (index: number) => {
  currentIndex.value = index
}

onMounted(() => {
  updateItemsPerPage()
  window.addEventListener('resize', updateItemsPerPage)
  startAutoplay()
})

onUnmounted(() => {
  window.removeEventListener('resize', updateItemsPerPage)
  stopAutoplay()
})
</script>

<template>
  <section
    class="testimonials-section"
    aria-labelledby="testimonials-title"
    @mouseenter="stopAutoplay"
    @mouseleave="startAutoplay"
  >
    <!-- Cabeçalho Editorial com Kicker de Estilo Suíço -->
    <div class="container">
      <div class="header-box">
        <div class="kicker-wrap">
          <span class="kicker-dot" aria-hidden="true"></span>
          <span class="kicker-label">Dossiê Oficial · Princípios da Candidatura</span>
        </div>
        <h2 id="testimonials-title" class="section-title">
          A voz e a visão do Grupo de Jovens de Sermonde.
        </h2>
        <p class="section-subtitle">
          Excertos literais do documento oficial submetido ao Secretariado da Pastoral Social da Diocese do Porto (concurso <em>«Atreve-te a Sonhar!»</em>).
        </p>
      </div>
    </div>

    <!-- Pista do Carrossel com Track Suave -->
    <div class="carousel-container-outer" role="region" aria-roledescription="carrossel" aria-label="Excertos da candidatura oficial">
      <div class="container">
        <div class="carousel-track-wrapper">
          <div
            class="carousel-track"
            :style="{
              transform: `translateX(-${currentIndex * (100 / itemsPerPage)}%)`
            }"
          >
            <div
              v-for="item in excerpts"
              :key="item.section"
              class="carousel-slide"
              :style="{ width: `${100 / itemsPerPage}%` }"
            >
              <article class="proposal-card">
                <div class="card-quote-icon" aria-hidden="true">
                  <Quote :size="24" />
                </div>
                
                <div class="card-header-meta">
                  <span class="badge-pill">
                    <BookmarkCheck :size="13" aria-hidden="true" />
                    <span>{{ item.section }}</span>
                  </span>
                  <span class="highlight-tag">{{ item.highlight }}</span>
                </div>

                <h3 class="card-section-title">
                  {{ item.title }}
                </h3>

                <blockquote class="card-quote-body">
                  {{ item.quote }}
                </blockquote>

                <footer class="card-footer-box">
                  <p class="card-subtext">{{ item.subtext }}</p>
                </footer>
              </article>
            </div>
          </div>
        </div>
      </div>

      <!-- Controlos de Navegação com Setas -->
      <button
        type="button"
        class="carousel-arrow carousel-arrow-prev"
        aria-label="Citação anterior"
        @click="prevSlide"
      >
        <ChevronLeft :size="24" aria-hidden="true" />
      </button>

      <button
        type="button"
        class="carousel-arrow carousel-arrow-next"
        aria-label="Citação seguinte"
        @click="nextSlide"
      >
        <ChevronRight :size="24" aria-hidden="true" />
      </button>
    </div>

    <!-- Indicadores de Pontos (Dots minimalistas) -->
    <div class="carousel-dots-container" role="tablist" aria-label="Paginação das citações">
      <button
        v-for="(_, index) in totalDots"
        :key="index"
        type="button"
        class="carousel-dot"
        :class="{ active: activeDot === index }"
        :aria-label="`Ver grupo de citações ${index + 1}`"
        :aria-selected="activeDot === index"
        role="tab"
        @click="goToDot(index)"
      ></button>
    </div>

    <!-- Ação de Fecho -->
    <div class="testimonials-action-wrap">
      <div class="container">
        <div class="action-flex-clean">
          <RouterLink to="/participar#inscricao" class="btn btn-primary action-btn">
            <span>Fazer Parte Como Voluntário</span>
            <ArrowRight :size="16" aria-hidden="true" />
          </RouterLink>
          <a
            href="/Projeto_EntreNos_Grupo_Jovens_Sermonde.pdf"
            target="_blank"
            rel="noopener noreferrer"
            class="btn btn-outline action-btn"
            aria-label="Ler o Documento Completo em formato PDF (abre num novo separador)"
          >
            <FileText :size="16" aria-hidden="true" />
            <span>Ler o Documento Completo (PDF)</span>
            <span class="sr-only">(abre num novo separador)</span>
          </a>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.testimonials-section {
  padding: 5rem 0 4rem 0;
  background-color: var(--color-surface, #ffffff);
  border-top: 1px solid var(--color-border, #e5e7eb);
  overflow: hidden;
  position: relative;
}

@media (min-width: 768px) {
  .testimonials-section {
    padding: 6.5rem 0 5.5rem 0;
  }
}

.header-box {
  max-width: 760px;
  margin-bottom: 3.5rem;
}

.kicker-wrap {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  margin-bottom: 0.75rem;
}

.kicker-dot {
  width: 6px;
  height: 6px;
  border-radius: 9999px;
  background-color: var(--color-brand, #4c1d95);
}

.kicker-label {
  font-family: var(--font-mono, monospace);
  font-size: 0.8125rem;
  font-weight: 700;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: var(--color-brand, #4c1d95);
}

.section-title {
  font-size: clamp(1.85rem, 3.2vw, 2.75rem);
  font-weight: 800;
  line-height: 1.15;
  letter-spacing: -0.03em;
  color: var(--color-text, #0f172a);
  margin-bottom: 0.85rem;
}

.section-subtitle {
  font-size: 1.05rem;
  line-height: 1.6;
  color: var(--color-text-muted, #475569);
  margin: 0;
}

.section-subtitle em {
  font-style: italic;
  font-weight: 600;
}

.carousel-container-outer {
  position: relative;
  width: 100%;
}

.carousel-track-wrapper {
  overflow: hidden;
  margin: 0 -0.75rem;
  padding: 0.5rem 0.75rem 1.5rem 0.75rem;
}

.carousel-track {
  display: flex;
  transition: transform 0.5s cubic-bezier(0.16, 1, 0.3, 1);
  will-change: transform;
}

.carousel-slide {
  flex-shrink: 0;
  padding: 0 0.75rem;
}

.proposal-card {
  position: relative;
  background-color: #ffffff;
  border: 1px solid #e2e8f0;
  border-radius: 1.25rem;
  padding: 2.25rem;
  height: 100%;
  display: flex;
  flex-direction: column;
  box-shadow: 0 4px 16px -2px rgba(0, 0, 0, 0.05);
  transition: transform 0.3s ease, box-shadow 0.3s ease, border-color 0.3s ease;
}

.proposal-card:hover {
  transform: translateY(-3px);
  border-color: #cbd5e1;
  box-shadow: 0 12px 28px -4px rgba(76, 29, 149, 0.08);
}

.card-quote-icon {
  position: absolute;
  top: 1.75rem;
  right: 1.75rem;
  color: #ede9fe;
}

.card-header-meta {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.5rem;
  margin-bottom: 1.25rem;
  flex-wrap: wrap;
}

.badge-pill {
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  font-family: var(--font-mono, monospace);
  font-size: 0.725rem;
  font-weight: 700;
  color: #4c1d95;
  background-color: #f5f3ff;
  border: 1px solid #ddd6fe;
  padding: 0.25rem 0.65rem;
  border-radius: 9999px;
}

.highlight-tag {
  font-size: 0.725rem;
  font-weight: 600;
  color: #64748b;
  text-transform: uppercase;
  letter-spacing: 0.04em;
}

.card-section-title {
  font-size: 1.2rem;
  font-weight: 800;
  color: #0f172a;
  letter-spacing: -0.02em;
  margin-bottom: 1rem;
  line-height: 1.3;
}

.card-quote-body {
  margin: 0 0 1.5rem 0;
  font-size: 1rem;
  line-height: 1.68;
  color: #334155;
  font-style: italic;
  flex-grow: 1;
}

.card-footer-box {
  padding-top: 1.25rem;
  border-top: 1px solid #f1f5f9;
}

.card-subtext {
  margin: 0;
  font-size: 0.8125rem;
  line-height: 1.5;
  color: #64748b;
}

.carousel-arrow {
  display: none;
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  width: 44px;
  height: 44px;
  border-radius: 50%;
  background-color: #ffffff;
  border: 1px solid #e2e8f0;
  color: #0f172a;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
  transition: all 0.2s ease;
  z-index: 10;
}

@media (min-width: 1200px) {
  .carousel-arrow {
    display: flex;
  }
}

.carousel-arrow:hover {
  background-color: #4c1d95;
  color: #ffffff;
  border-color: #4c1d95;
}

.carousel-arrow-prev {
  left: 1.5rem;
}

.carousel-arrow-next {
  right: 1.5rem;
}

.carousel-dots-container {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  margin-top: 2rem;
}

.carousel-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background-color: #cbd5e1;
  border: none;
  padding: 0;
  cursor: pointer;
  transition: all 0.25s ease;
}

.carousel-dot.active {
  width: 24px;
  border-radius: 9999px;
  background-color: #4c1d95;
}

.testimonials-action-wrap {
  margin-top: 3.5rem;
}

.action-flex-clean {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 1rem;
}

@media (min-width: 640px) {
  .action-flex-clean {
    flex-direction: row;
  }
}

.action-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  padding: 0.85rem 1.65rem;
}
</style>
