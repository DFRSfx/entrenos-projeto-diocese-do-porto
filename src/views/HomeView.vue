<script setup lang="ts">
import LensZoomCarousel from '@/components/LensZoomCarousel.vue'
import ProjectOverviewAndPdf from '@/components/ProjectOverviewAndPdf.vue'
import SupportCards from '@/components/SupportCards.vue'
import CommunityPartners from '@/components/CommunityPartners.vue'
import PilotMetrics from '@/components/PilotMetrics.vue'
</script>

<template>
  <div class="home-view">
    <!-- Hero Cinematográfico com Lens Zoom Carousel -->
    <LensZoomCarousel height="calc(100svh - 4.5rem)" />

    <!-- A Essência da Missão e Acesso Direto ao Dossiê PDF Oficial -->
    <ProjectOverviewAndPdf />

    <!-- 2 Eixos de Apoio de Proximidade em Sermonde -->
    <SupportCards />

    <!-- Entidades Parceiras & Rede Comunitária de Sermonde -->
    <CommunityPartners />

    <!-- Metas Claras e Mensuráveis do Piloto (3 Meses) -->
    <PilotMetrics />
  </div>
</template>

<style scoped>
.home-view {
  display: flex;
  flex-direction: column;
}
</style>
