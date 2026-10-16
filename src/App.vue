<script setup lang="ts">
import { RouterView } from 'vue-router'
import AppHeader from '@/components/AppHeader.vue'
import AppFooter from '@/components/AppFooter.vue'
import PageTransitionLoader from '@/components/PageTransitionLoader.vue'
import { liveAnnouncement } from '@/services/navigationState'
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

    <!-- Loader Default de Transição de Página (1s) -->
    <PageTransitionLoader />
    
    <AppHeader />
    
    <main
      id="#main-content"
      role="main"
      class="main-content"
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
  background-color: var(--color-bg);
}

.main-content {
  flex: 1;
  display: flex;
  flex-direction: column;
  outline: none;
}

.skip-to-content {
  position: absolute;
  top: -100px;
  left: 1rem;
  background: var(--color-brand);
  color: #ffffff;
  padding: 0.75rem 1.25rem;
  border-radius: 0.5rem;
  font-weight: 700;
  text-decoration: none;
  z-index: 99999;
  box-shadow: var(--shadow-card);
  transition: top 0.2s cubic-bezier(0.16, 1, 0.3, 1);
}

.skip-to-content:focus {
  top: 1rem;
  outline: 3px solid var(--color-accent);
}
</style>
