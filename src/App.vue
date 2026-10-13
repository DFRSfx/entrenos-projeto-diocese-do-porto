<script setup lang="ts">
import { useRoute, RouterView } from 'vue-router'
import AppHeader from '@/components/AppHeader.vue'
import AppFooter from '@/components/AppFooter.vue'
import GridPulse from '@/components/GridPulse.vue'

const route = useRoute()
</script>

<template>
  <div class="app-layout relative isolate">
    <!-- GridPulse Global: Ativo em todo o website e em todas as páginas em background -->
    <GridPulse :fixed="true" :cell="28" :reach="2.5" :ambient="2" />

    <a href="#main-content" class="skip-to-content">
      Saltar para o conteúdo principal
    </a>
    
    <AppHeader />
    
    <main
      id="main-content"
      class="main-content relative z-10"
      :class="{ 'has-header-offset': route.path !== '/' }"
      tabindex="-1"
    >
      <RouterView />
    </main>
    
    <AppFooter class="relative z-10" />
  </div>
</template>

<style scoped>
.app-layout {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  position: relative;
}

.main-content {
  flex: 1;
  outline: none;
}

.main-content.has-header-offset {
  padding-top: 6.25rem;
}

@media (min-width: 768px) {
  .main-content.has-header-offset {
    padding-top: 6.85rem;
  }
}

.skip-to-content {
  position: absolute;
  top: -100px;
  left: 1rem;
  background-color: var(--color-accent);
  color: #ffffff;
  padding: 0.75rem 1.25rem;
  border-radius: var(--radius-sm);
  font-weight: 700;
  z-index: 9999;
  text-decoration: none;
  transition: top 0.2s ease;
}

.skip-to-content:focus {
  top: 1rem;
  outline: 3px solid #ffffff;
}
</style>
