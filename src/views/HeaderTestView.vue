<script setup lang="ts">
import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { headerTestState, LOGO_METADATA } from '@/services/headerVariant'
import LensZoomCarousel from '@/components/LensZoomCarousel.vue'
import ProjectOverviewAndPdf from '@/components/ProjectOverviewAndPdf.vue'
import SupportCards from '@/components/SupportCards.vue'
import PilotMetrics from '@/components/PilotMetrics.vue'
import { Sparkles, Eye, Columns, ArrowRight } from 'lucide-vue-next'

const route = useRoute()
const router = useRouter()

const currentLogoNum = computed(() => {
  const m = route.path.match(/^\/header([1-4])$/)
  return m ? parseInt(m[1], 10) : 1
})

const logoMeta = computed(() => {
  return LOGO_METADATA.find(l => l.id === currentLogoNum.value) || LOGO_METADATA[0]
})
</script>

<template>
  <div class="header-test-wrapper">
    <!-- Faixa de Contexto de Teste -->
    <div class="test-notice-banner" role="status">
      <div class="container banner-inner">
        <div class="banner-left">
          <span class="banner-pill">Modo de Teste #{{ currentLogoNum }}</span>
          <p class="banner-desc">
            <strong>{{ logoMeta.title }}</strong>: {{ logoMeta.description }}
          </p>
        </div>
        <div class="banner-right">
          <RouterLink to="/header-comparar" class="banner-compare-link">
            <Columns :size="14" />
            <span>Comparar os 4 Logótipos Lado a Lado</span>
            <ArrowRight :size="12" />
          </RouterLink>
        </div>
      </div>
    </div>

    <!-- Conteúdo Real do Website para Avaliação em Contexto -->
    <LensZoomCarousel height="calc(100svh - 7.5rem)" />
    <ProjectOverviewAndPdf />
    <SupportCards />
    <PilotMetrics />
  </div>
</template>

<style scoped>
.header-test-wrapper {
  display: flex;
  flex-direction: column;
}

.test-notice-banner {
  background: linear-gradient(90deg, #4c1d95 0%, #3b0764 100%);
  color: #ffffff;
  padding: 0.55rem 0;
  border-bottom: 1px solid rgba(255, 255, 255, 0.15);
  font-family: var(--font-sans);
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.08);
}

.banner-inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  flex-wrap: wrap;
}

.banner-left {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  flex-wrap: wrap;
}

.banner-pill {
  display: inline-flex;
  align-items: center;
  font-size: 0.75rem;
  font-weight: 800;
  background-color: #facc15;
  color: #451a03;
  padding: 0.15rem 0.55rem;
  border-radius: 9999px;
  text-transform: uppercase;
  letter-spacing: 0.04em;
}

.banner-desc {
  font-size: 0.8125rem;
  margin: 0;
  color: #ede9fe;
}

.banner-desc strong {
  color: #ffffff;
}

.banner-right {
  display: flex;
  align-items: center;
}

.banner-compare-link {
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  font-size: 0.75rem;
  font-weight: 700;
  color: #ffffff;
  background: rgba(255, 255, 255, 0.15);
  padding: 0.3rem 0.7rem;
  border-radius: 9999px;
  text-decoration: none;
  transition: all 0.15s ease;
}

.banner-compare-link:hover {
  background: rgba(255, 255, 255, 0.28);
  transform: translateY(-1px);
}

@media (max-width: 640px) {
  .banner-inner {
    flex-direction: column;
    align-items: flex-start;
    gap: 0.5rem;
  }
}
</style>
