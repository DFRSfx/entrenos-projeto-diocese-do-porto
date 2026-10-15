<script setup lang="ts">
import { computed } from 'vue'
import { isPageLoading, targetPageTitle, loadingProgress } from '@/services/navigationState'
import { HeartHandshake } from 'lucide-vue-next'

const displayTitle = computed(() => {
  return targetPageTitle.value || 'Nova Página'
})
</script>

<template>
  <Transition name="fade-loader">
    <div
      v-if="isPageLoading"
      class="page-transition-overlay"
      role="status"
      aria-live="polite"
      aria-atomic="true"
      :aria-busy="isPageLoading"
    >
      <div class="loader-card">
        <!-- Ícone / Logótipo com Pulsação Suave -->
        <div class="loader-icon-wrap" aria-hidden="true">
          <div class="loader-ring"></div>
          <div class="loader-icon-inner">
            <HeartHandshake :size="28" class="text-violet-900" />
          </div>
        </div>

        <!-- Textos Editoriais -->
        <div class="loader-text-group">
          <span class="loader-kicker">EntreNós · Acesso Universal</span>
          <h2 class="loader-title">
            A abrir {{ displayTitle }}...
          </h2>
          <p class="loader-sub">
            Paróquia de Sermonde (São Pedro) · Diocese do Porto
          </p>
        </div>

        <!-- Barra de Progresso Acessível (2 Segundos) -->
        <div
          class="loader-progress-track"
          role="progressbar"
          :aria-valuenow="loadingProgress"
          aria-valuemin="0"
          aria-valuemax="100"
          :aria-label="`A carregar a página ${displayTitle}`"
        >
          <div
            class="loader-progress-bar"
            :style="{ width: `${loadingProgress}%` }"
          ></div>
        </div>

        <!-- Texto para Leitores de Ecrã -->
        <p class="sr-only">
          A mudar para a página {{ displayTitle }}. Aguarde um momento.
        </p>
      </div>
    </div>
  </Transition>
</template>

<style scoped>
.page-transition-overlay {
  position: fixed;
  inset: 0;
  z-index: 99999;
  background-color: rgba(255, 255, 255, 0.92);
  backdrop-filter: blur(8px);
  -webkit-backdrop-filter: blur(8px);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 1.5rem;
}

.loader-card {
  width: 100%;
  max-width: 420px;
  background-color: #ffffff;
  border: 1px solid rgba(142, 60, 204, 0.16);
  border-radius: 1.25rem;
  padding: 2.25rem 2rem;
  box-shadow: 0 20px 45px -10px rgba(76, 29, 149, 0.12),
              0 8px 16px -4px rgba(0, 0, 0, 0.04);
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
}

.loader-icon-wrap {
  position: relative;
  width: 72px;
  height: 72px;
  margin-bottom: 1.25rem;
  display: flex;
  align-items: center;
  justify-content: center;
}

.loader-ring {
  position: absolute;
  inset: 0;
  border-radius: 50%;
  border: 3px solid rgba(142, 60, 204, 0.15);
  border-top-color: #6d28d9;
  animation: spin 1.2s linear infinite;
}

.loader-icon-inner {
  width: 54px;
  height: 54px;
  border-radius: 50%;
  background-color: #f5f3ff;
  display: flex;
  align-items: center;
  justify-content: center;
}

.loader-text-group {
  margin-bottom: 1.5rem;
}

.loader-kicker {
  display: inline-block;
  font-family: var(--font-mono, monospace);
  font-size: 0.75rem;
  font-weight: 700;
  color: #6d28d9;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  margin-bottom: 0.35rem;
}

.loader-title {
  font-size: 1.25rem;
  font-weight: 800;
  color: #0f172a;
  letter-spacing: -0.02em;
  line-height: 1.25;
  margin: 0 0 0.35rem 0;
}

.loader-sub {
  font-size: 0.8125rem;
  color: #64748b;
  margin: 0;
}

.loader-progress-track {
  width: 100%;
  height: 6px;
  background-color: #ede9fe;
  border-radius: 9999px;
  overflow: hidden;
  position: relative;
}

.loader-progress-bar {
  height: 100%;
  background: linear-gradient(90deg, #6d28d9 0%, #8b5cf6 100%);
  border-radius: 9999px;
  transition: width 0.08s linear;
}

/* Transições Suaves */
.fade-loader-enter-active,
.fade-loader-leave-active {
  transition: opacity 0.25s ease, transform 0.25s ease;
}

.fade-loader-enter-from,
.fade-loader-leave-to {
  opacity: 0;
}

@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}

@media (prefers-reduced-motion: reduce) {
  .loader-ring {
    animation: none;
    border-color: #6d28d9;
  }
  .fade-loader-enter-active,
  .fade-loader-leave-active {
    transition: opacity 0.01s;
  }
}
</style>
