<script setup lang="ts">
import LensZoomCarousel from '@/components/LensZoomCarousel.vue'
import ProblemSection from '@/components/ProblemSection.vue'
import HowItWorksSteps from '@/components/HowItWorksSteps.vue'
import SupportCards from '@/components/SupportCards.vue'
import VolunteerStories from '@/components/VolunteerStories.vue'
import PilotMetrics from '@/components/PilotMetrics.vue'
import SafetyHighlights from '@/components/SafetyHighlights.vue'
import OdsGrid from '@/components/OdsGrid.vue'
import CallToAction from '@/components/CallToAction.vue'
</script>

<template>
  <div class="home-view">
    <!-- Hero Cinematográfico com Lens Zoom Carousel (21st.dev Kedhareswer Naidu) -->
    <LensZoomCarousel height="100svh" />
    
    <ProblemSection />
    <HowItWorksSteps />
    <SupportCards />
    <VolunteerStories />
    <PilotMetrics />
    <SafetyHighlights />
    <OdsGrid />
    <CallToAction />
  </div>
</template>

<style scoped>
.home-view {
  display: flex;
  flex-direction: column;
}
</style>
