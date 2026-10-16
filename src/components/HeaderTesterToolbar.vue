<script setup lang="ts">
import { ref, computed } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import {
  headerTestState,
  getLogoUrl,
  LOGO_METADATA,
  type LogoFormat,
  type ReplaceScope
} from '@/services/headerVariant'
import {
  SlidersHorizontal,
  ChevronDown,
  ChevronUp,
  Columns,
  Check,
  RotateCcw,
  Sparkles,
  ExternalLink
} from 'lucide-vue-next'

const router = useRouter()
const route = useRoute()
const isExpanded = ref(true)

const activeLogo = computed(() => headerTestState.value.activeLogo)

const formats: { id: LogoFormat; label: string; hint: string }[] = [
  { id: 'rect', label: 'Retangular Cortado', hint: 'Corte retangular ajustado (sugerido por ti)' },
  { id: 'horiz', label: 'Horizontal Navbar', hint: 'Disposição otimizada símbolo + texto lado a lado' },
  { id: 'rect-transparent', label: 'Transparente', hint: 'Sem fundo para integrar no header' },
  { id: 'original', label: 'Quadrado Original', hint: 'Ficheiro original 1600x1600' }
]

const scopes: { id: ReplaceScope; label: string; desc: string }[] = [
  { id: 'lockup', label: 'Bloco Completo', desc: 'Substitui todo o bloco .logos-lockup' },
  { id: 'entrenos-only', label: 'Apenas EntreNós (+ Jovens)', desc: 'Mantém o + Grupo de Jovens de Sermonde' }
]

const heightOptions = [36, 42, 48, 54]

const navigateToLogo = (num: number | null) => {
  if (num === null) {
    headerTestState.value.activeLogo = null
    router.push('/')
  } else {
    headerTestState.value.activeLogo = num
    router.push(`/header${num}`)
  }
}

const goToComparison = () => {
  router.push('/header-comparar')
}
</script>

<template>
  <aside class="header-tester-dock" role="region" aria-label="Painel de Teste de Logótipos do Cabeçalho">
    <!-- Barra Superior / Handle de Colapso -->
    <div class="dock-header" @click="isExpanded = !isExpanded">
      <div class="dock-title-group">
        <div class="dock-pulse-icon" aria-hidden="true">
          <Sparkles :size="16" />
        </div>
        <div class="dock-titles">
          <strong class="dock-main-title">Testador de Logótipos do Cabeçalho</strong>
          <span class="dock-badge">
            {{ activeLogo ? `Logótipo ${activeLogo} Ativo` : 'Original' }}
          </span>
        </div>
      </div>

      <div class="dock-actions">
        <button
          type="button"
          class="dock-toggle-btn"
          :aria-expanded="isExpanded"
          :aria-label="isExpanded ? 'Recolher painel de testes' : 'Expandir painel de testes'"
        >
          <ChevronDown v-if="isExpanded" :size="16" />
          <ChevronUp v-else :size="16" />
        </button>
      </div>
    </div>

    <!-- Conteúdo Expandido do Dock -->
    <div v-show="isExpanded" class="dock-body">
      <!-- 1. Seletor Rápido de Rota / Logótipo -->
      <div class="dock-row">
        <label class="dock-label">Selecionar Logótipo (Rotas Diretas):</label>
        <div class="tabs-grid">
          <button
            v-for="i in 4"
            :key="i"
            type="button"
            class="tab-btn"
            :class="{ active: activeLogo === i }"
            @click="navigateToLogo(i)"
          >
            <span class="tab-number">#{{ i }}</span>
            <span class="tab-name">Header {{ i }}</span>
          </button>
          
          <button
            type="button"
            class="tab-btn tab-btn-original"
            :class="{ active: activeLogo === null }"
            @click="navigateToLogo(null)"
            title="Voltar ao cabeçalho original com HeartHandshake"
          >
            <RotateCcw :size="13" />
            <span>Original</span>
          </button>

          <button
            type="button"
            class="tab-btn tab-btn-compare"
            :class="{ active: route.path === '/header-comparar' }"
            @click="goToComparison"
            title="Ver todos os 4 logótipos lado a lado"
          >
            <Columns :size="13" />
            <span>Comparar 4</span>
          </button>
        </div>
      </div>

      <!-- 2. Formato do Corte da Imagem -->
      <div class="dock-row">
        <div class="dock-label-with-tip">
          <label class="dock-label">Formato do Logótipo:</label>
          <span class="dock-tip">Corte retangular elimina margens brancas excessivas</span>
        </div>
        <div class="pills-group">
          <button
            v-for="fmt in formats"
            :key="fmt.id"
            type="button"
            class="pill-btn"
            :class="{ active: headerTestState.format === fmt.id }"
            :title="fmt.hint"
            @click="headerTestState.format = fmt.id"
          >
            <Check v-if="headerTestState.format === fmt.id" :size="12" />
            <span>{{ fmt.label }}</span>
          </button>
        </div>
      </div>

      <!-- 3. Escopo de Substituição no Header -->
      <div class="dock-row">
        <label class="dock-label">Substituição no Cabeçalho:</label>
        <div class="segmented-control">
          <button
            v-for="sc in scopes"
            :key="sc.id"
            type="button"
            class="segment-btn"
            :class="{ active: headerTestState.scope === sc.id }"
            :title="sc.desc"
            @click="headerTestState.scope = sc.id"
          >
            <span>{{ sc.label }}</span>
          </button>
        </div>
      </div>

      <!-- 4. Altura Máxima da Imagem -->
      <div class="dock-row dock-row-inline">
        <label class="dock-label">Altura no Header:</label>
        <div class="size-buttons">
          <button
            v-for="h in heightOptions"
            :key="h"
            type="button"
            class="size-btn"
            :class="{ active: headerTestState.heightPx === h }"
            @click="headerTestState.heightPx = h"
          >
            {{ h }}px
          </button>
        </div>
      </div>

      <!-- Rodapé do Dock com Atalho Direto -->
      <div class="dock-footer">
        <span class="dock-footer-text">
          A testar na rota atual: <code>{{ route.path }}</code>
        </span>
        <button
          type="button"
          class="dock-link-btn"
          @click="goToComparison"
        >
          <span>Página de Comparação Lado a Lado</span>
          <ExternalLink :size="12" />
        </button>
      </div>
    </div>
  </aside>
</template>

<style scoped>
.header-tester-dock {
  position: fixed;
  bottom: 1rem;
  right: 1rem;
  z-index: 99999;
  width: calc(100vw - 2rem);
  max-width: 440px;
  background-color: rgba(255, 255, 255, 0.98);
  backdrop-filter: blur(16px);
  border: 1px solid #cbd5e1;
  border-radius: 16px;
  box-shadow:
    0 20px 25px -5px rgba(15, 23, 42, 0.15),
    0 8px 10px -6px rgba(15, 23, 42, 0.1);
  overflow: hidden;
  font-family: var(--font-sans);
  color: #0f172a;
  transition: all 0.2s cubic-bezier(0.16, 1, 0.3, 1);
}

.dock-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0.65rem 0.9rem;
  background-color: #3b0764;
  color: #ffffff;
  cursor: pointer;
  user-select: none;
}

.dock-title-group {
  display: flex;
  align-items: center;
  gap: 0.55rem;
}

.dock-pulse-icon {
  width: 26px;
  height: 26px;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.2);
  display: flex;
  align-items: center;
  justify-content: center;
  color: #facc15;
}

.dock-titles {
  display: flex;
  align-items: baseline;
  gap: 0.45rem;
}

.dock-main-title {
  font-size: 0.8125rem;
  font-weight: 700;
  letter-spacing: -0.01em;
}

.dock-badge {
  font-size: 0.6875rem;
  padding: 0.15rem 0.45rem;
  border-radius: 9999px;
  background-color: #f59e0b;
  color: #451a03;
  font-weight: 700;
}

.dock-toggle-btn {
  background: transparent;
  border: none;
  color: #ffffff;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 0.25rem;
  border-radius: 4px;
  cursor: pointer;
}

.dock-body {
  padding: 0.85rem;
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
  max-height: 70vh;
  overflow-y: auto;
}

.dock-row {
  display: flex;
  flex-direction: column;
  gap: 0.35rem;
}

.dock-row-inline {
  flex-direction: row;
  align-items: center;
  justify-content: space-between;
}

.dock-label {
  font-size: 0.75rem;
  font-weight: 700;
  color: #475569;
  text-transform: uppercase;
  letter-spacing: 0.03em;
}

.dock-label-with-tip {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 0.5rem;
}

.dock-tip {
  font-size: 0.6875rem;
  color: #64748b;
}

.tabs-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 0.35rem;
}

.tab-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.3rem;
  padding: 0.4rem 0.35rem;
  background-color: #f1f5f9;
  border: 1px solid #e2e8f0;
  border-radius: 8px;
  font-size: 0.75rem;
  font-weight: 600;
  color: #334155;
  cursor: pointer;
  transition: all 0.15s ease;
}

.tab-number {
  color: #7c3aed;
  font-weight: 800;
}

.tab-btn:hover {
  background-color: #e2e8f0;
  color: #0f172a;
}

.tab-btn.active {
  background-color: #4c1d95;
  border-color: #4c1d95;
  color: #ffffff;
}

.tab-btn.active .tab-number {
  color: #facc15;
}

.tab-btn-original.active {
  background-color: #0f172a;
  border-color: #0f172a;
  color: #ffffff;
}

.tab-btn-compare.active {
  background-color: #0284c7;
  border-color: #0284c7;
  color: #ffffff;
}

.pills-group {
  display: flex;
  flex-wrap: wrap;
  gap: 0.35rem;
}

.pill-btn {
  display: inline-flex;
  align-items: center;
  gap: 0.25rem;
  padding: 0.3rem 0.55rem;
  border-radius: 9999px;
  background-color: #f8fafc;
  border: 1px solid #cbd5e1;
  font-size: 0.71875rem;
  font-weight: 600;
  color: #475569;
  cursor: pointer;
  transition: all 0.12s ease;
}

.pill-btn:hover {
  background-color: #f1f5f9;
  border-color: #94a3b8;
}

.pill-btn.active {
  background-color: #f5f3ff;
  border-color: #7c3aed;
  color: #4c1d95;
  font-weight: 700;
}

.segmented-control {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 0.25rem;
  background-color: #f1f5f9;
  padding: 0.2rem;
  border-radius: 8px;
  border: 1px solid #e2e8f0;
}

.segment-btn {
  padding: 0.35rem 0.5rem;
  border-radius: 6px;
  border: none;
  background: transparent;
  font-size: 0.71875rem;
  font-weight: 600;
  color: #64748b;
  cursor: pointer;
  transition: all 0.12s ease;
  text-align: center;
}

.segment-btn.active {
  background-color: #ffffff;
  color: #0f172a;
  font-weight: 700;
  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.06);
}

.size-buttons {
  display: flex;
  gap: 0.3rem;
}

.size-btn {
  padding: 0.25rem 0.55rem;
  border-radius: 6px;
  border: 1px solid #cbd5e1;
  background: #f8fafc;
  font-size: 0.71875rem;
  font-weight: 600;
  color: #475569;
  cursor: pointer;
}

.size-btn.active {
  background: #4c1d95;
  border-color: #4c1d95;
  color: #ffffff;
  font-weight: 700;
}

.dock-footer {
  margin-top: 0.25rem;
  padding-top: 0.55rem;
  border-top: 1px solid #e2e8f0;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.5rem;
}

.dock-footer-text {
  font-size: 0.6875rem;
  color: #64748b;
}

.dock-footer-text code {
  background: #f1f5f9;
  padding: 0.1rem 0.25rem;
  border-radius: 4px;
  color: #7c3aed;
}

.dock-link-btn {
  display: inline-flex;
  align-items: center;
  gap: 0.25rem;
  border: none;
  background: transparent;
  color: #0284c7;
  font-size: 0.6875rem;
  font-weight: 700;
  cursor: pointer;
}

.dock-link-btn:hover {
  text-decoration: underline;
}

@media (max-width: 640px) {
  .header-tester-dock {
    bottom: 0.5rem;
    right: 0.5rem;
    left: 0.5rem;
    width: auto;
  }
}
</style>
