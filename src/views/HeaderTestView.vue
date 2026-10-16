<script setup lang="ts">
import LensZoomCarousel from '@/components/LensZoomCarousel.vue'
import ProjectOverviewAndPdf from '@/components/ProjectOverviewAndPdf.vue'
import SupportCards from '@/components/SupportCards.vue'
import PilotMetrics from '@/components/PilotMetrics.vue'
</script>

<template>
  <div class="header-test-wrapper">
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
</style>
