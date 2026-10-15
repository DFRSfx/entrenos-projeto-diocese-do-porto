<script setup lang="ts">
import { useRoute, RouterView } from 'vue-router'
import AppHeader from '@/components/AppHeader.vue'
import AppFooter from '@/components/AppFooter.vue'
import PageTransitionLoader from '@/components/PageTransitionLoader.vue'
import { liveAnnouncement } from '@/services/navigationState'

const route = useRoute()
</script>

<template>
  <div class="app-layout">
    <!-- Link de Salto Acessível para Teclado e Leitores de Ecrã -->
    <a href="#main-content" class="skip-to-content">
      Saltar para o conteúdo principal
    </a>

    <!-- Região Live ARIA para Anúncios de Leitores de Ecrã -->
    <div
      class="sr-only"
      role="status"
      aria-live="polite"
      aria-atomic="true"
    >
      {{ liveAnnouncement }}
    </div>

    <!-- Loader Default de Transição de Página (2s) -->
    <PageTransitionLoader />
    
    <AppHeader />
    
    <main
      id="main-content"
      role="main"
      class="main-content"
      :class="{ 'has-header-offset': route.path !== '/' }"
      tabindex="-1"
      aria-label="Conteúdo principal"
    >
      <RouterView />
    </main>
    
    <AppFooter />
  </div>
</template>

<style scoped>
.app-layout {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  background-color: #fafafa;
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
  background-color: var(--color-brand);
  color: #ffffff;
  padding: 0.75rem 1.25rem;
  border-radius: var(--radius-sm);
  font-weight: 700;
  z-index: 99999;
  text-decoration: none;
  transition: top 0.2s ease;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
}

.skip-to-content:focus {
  top: 1rem;
  outline: 3px solid #ffffff;
  outline-offset: 2px;
}
</style>
