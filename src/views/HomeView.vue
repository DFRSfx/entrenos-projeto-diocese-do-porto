<script setup lang="ts">
import LensZoomCarousel from '@/components/LensZoomCarousel.vue'
import ProjectOverviewAndPdf from '@/components/ProjectOverviewAndPdf.vue'
import SupportCards from '@/components/SupportCards.vue'
import PilotMetrics from '@/components/PilotMetrics.vue'
import CallToAction from '@/components/CallToAction.vue'
</script>

<template>
  <div class="home-view">
    <!-- Hero Cinematográfico com Lens Zoom Carousel -->
    <LensZoomCarousel height="100svh" />

    <!-- A Essência da Missão e Acesso Direto ao Dossiê PDF Oficial -->
    <ProjectOverviewAndPdf />

    <!-- 3 Formas de Apoio de Proximidade em Sermonde -->
    <SupportCards />

    <!-- Metas Claras e Mensuráveis do Piloto -->
    <PilotMetrics />

    <!-- Convite de Envolvimento Comunitário -->
    <CallToAction />
  </div>
</template>

<style scoped>
.home-view {
  display: flex;
  flex-direction: column;
}
</style>
