<script setup lang="ts">
import { computed } from 'vue'
import { RouterView, useRoute } from 'vue-router'
import AppHeader from '@/components/AppHeader.vue'
import AppFooter from '@/components/AppFooter.vue'
import PageTransitionLoader from '@/components/PageTransitionLoader.vue'
import HeaderTesterToolbar from '@/components/HeaderTesterToolbar.vue'
import { liveAnnouncement } from '@/services/navigationState'
import { headerTestState } from '@/services/headerVariant'

const route = useRoute()

// O painel de teste fica ativo em /header1...4, /header-comparar, ?logo= ou se o logótipo foi ativado
const isTestingHeader = computed(() => {
  return (
    route.path.startsWith('/header') ||
    route.query.logo !== undefined ||
    headerTestState.value.activeLogo !== null
  )
})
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
      id="main-content"
      role="main"
      class="main-content"
      tabindex="-1"
      aria-label="Conteúdo principal"
    >
      <RouterView />
    </main>
    
    <AppFooter />

    <!-- Painel de Testes Flutuante com Alternância Rápida de Logótipos -->
    <HeaderTesterToolbar v-if="isTestingHeader" />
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

.skip-to-content {
  position: absolute;
  top: -100px;
  left: 1rem;
  background: #3b0764;
  color: #ffffff;
  padding: 0.5rem 1rem;
  z-index: 999999;
  border-radius: 0 0 8px 8px;
  font-weight: 700;
  transition: top 0.2s ease;
}

.skip-to-content:focus {
  top: 0;
}
</style>
