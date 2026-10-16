<script setup lang="ts">
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import {
  headerTestState,
  type LogoFormat,
  type ReplaceScope
} from '@/services/headerVariant'
import {
  ChevronDown,
  ChevronUp,
  RotateCcw,
  Sparkles,
  Maximize2
} from 'lucide-vue-next'

const router = useRouter()
const isExpanded = ref(true)

const activeLogo = computed(() => headerTestState.value.activeLogo)

// Formatos simplificados solicitados pelo utilizador:
// 1. Horizontal Navbar (destaque e recomendação do utilizador)
// 2. Transparente
// 3. Normal (vertical original)
const formats: { id: LogoFormat; label: string; tag: string }[] = [
  { id: 'horiz', label: 'Horizontal Navbar', tag: 'Recomendado' },
  { id: 'horiz-transparent', label: 'Transparente', tag: 'Sem Fundo' },
  { id: 'rect', label: 'Normal', tag: 'Vertical' }
]

const scopes: { id: ReplaceScope; label: string }[] = [
  { id: 'lockup', label: 'Logo Único' },
  { id: 'entrenos-only', label: '+ Grupo de Jovens' }
]

const heightOptions = [
  { val: 48, label: '48px' },
  { val: 56, label: '56px (Grande)' },
  { val: 64, label: '64px (Máximo)' }
]

const navigateToLogo = (num: number | null) => {
  if (num === null) {
    headerTestState.value.activeLogo = null
    router.push('/')
  } else {
    headerTestState.value.activeLogo = num
    router.push(`/header${num}`)
  }
}
</script>

<template>
  <aside class="header-tester-dock" role="region" aria-label="Painel de Teste de Logótipos do Cabeçalho">
    <!-- Cabeçalho do Dock com minimização -->
    <div class="dock-header" @click="isExpanded = !isExpanded">
      <div class="dock-title-group">
        <div class="dock-pulse-icon" aria-hidden="true">
          <Sparkles :size="15" />
        </div>
        <div class="dock-titles">
          <strong class="dock-main-title">Testador de Logótipos</strong>
          <span class="dock-badge">
            {{ activeLogo ? `Opção ${activeLogo}` : 'Original' }}
          </span>
        </div>
      </div>

      <button
        type="button"
        class="dock-toggle-btn"
        :aria-expanded="isExpanded"
        :aria-label="isExpanded ? 'Recolher painel' : 'Expandir painel'"
      >
        <ChevronDown v-if="isExpanded" :size="16" />
        <ChevronUp v-else :size="16" />
      </button>
    </div>

    <!-- Conteúdo Compacto -->
    <div v-show="isExpanded" class="dock-body">
      <!-- 1. Selecionar Logótipo -->
      <div class="dock-row">
        <label class="dock-label">Logótipo Ativo:</label>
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
          </button>
          
          <button
            type="button"
            class="tab-btn tab-btn-original"
            :class="{ active: activeLogo === null }"
            @click="navigateToLogo(null)"
            title="Voltar ao cabeçalho original com HeartHandshake"
          >
            <RotateCcw :size="12" />
            <span>Reset</span>
          </button>
        </div>
      </div>

      <!-- 2. Formato: Horizontal vs Transparente vs Normal -->
      <div class="dock-row">
        <label class="dock-label">Disposição & Formato:</label>
        <div class="format-buttons">
          <button
            v-for="fmt in formats"
            :key="fmt.id"
            type="button"
            class="format-btn"
            :class="{ active: headerTestState.format === fmt.id }"
            @click="headerTestState.format = fmt.id"
          >
            <span class="fmt-name">{{ fmt.label }}</span>
            <span class="fmt-tag">{{ fmt.tag }}</span>
          </button>
        </div>
      </div>

      <!-- 3. Tamanho / Altura do Logótipo (Grandinho para máxima visibilidade) -->
      <div class="dock-row">
        <div class="dock-label-flex">
          <label class="dock-label">Tamanho no Cabeçalho:</label>
          <span class="height-display">{{ headerTestState.heightPx }}px</span>
        </div>
        <div class="height-buttons">
          <button
            v-for="opt in heightOptions"
            :key="opt.val"
            type="button"
            class="height-btn"
            :class="{ active: headerTestState.heightPx === opt.val }"
            @click="headerTestState.heightPx = opt.val"
          >
            <Maximize2 :size="11" />
            <span>{{ opt.label }}</span>
          </button>
        </div>
      </div>

      <!-- 4. Escopo: Logo Único vs + Grupo de Jovens -->
      <div class="dock-row">
        <label class="dock-label">Parceria:</label>
        <div class="scope-buttons">
          <button
            v-for="sc in scopes"
            :key="sc.id"
            type="button"
            class="scope-btn"
            :class="{ active: headerTestState.scope === sc.id }"
            @click="headerTestState.scope = sc.id"
          >
            {{ sc.label }}
          </button>
        </div>
      </div>
    </div>
  </aside>
</template>

<style scoped>
.header-tester-dock {
  position: fixed;
  bottom: 1rem;
  right: 1rem;
  width: 320px;
  max-width: calc(100vw - 2rem);
  background: #ffffff;
  border: 1px solid #cbd5e1;
  border-radius: 14px;
  box-shadow: 0 10px 30px rgba(15, 23, 42, 0.2);
  z-index: 99999;
  font-family: inherit;
  overflow: hidden;
  animation: slideUp 0.25s cubic-bezier(0.16, 1, 0.3, 1);
}

@keyframes slideUp {
  from {
    transform: translateY(20px);
    opacity: 0;
  }
  to {
    transform: translateY(0);
    opacity: 1;
  }
}

.dock-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0.65rem 0.85rem;
  background: linear-gradient(135deg, #3b0764 0%, #4c1d95 100%);
  color: #ffffff;
  cursor: pointer;
  user-select: none;
}

.dock-title-group {
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.dock-pulse-icon {
  width: 24px;
  height: 24px;
  border-radius: 6px;
  background: rgba(255, 255, 255, 0.2);
  display: flex;
  align-items: center;
  justify-content: center;
  color: #facc15;
}

.dock-titles {
  display: flex;
  align-items: center;
  gap: 0.4rem;
}

.dock-main-title {
  font-size: 0.8125rem;
  font-weight: 700;
  color: #ffffff;
}

.dock-badge {
  font-size: 0.6875rem;
  font-weight: 700;
  background: rgba(255, 255, 255, 0.25);
  color: #ffffff;
  padding: 0.1rem 0.4rem;
  border-radius: 9999px;
}

.dock-toggle-btn {
  background: transparent;
  border: none;
  color: #ffffff;
  cursor: pointer;
  padding: 0.2rem;
  display: flex;
  align-items: center;
  justify-content: center;
}

.dock-body {
  padding: 0.75rem 0.85rem;
  display: flex;
  flex-direction: column;
  gap: 0.65rem;
  background: #ffffff;
}

.dock-row {
  display: flex;
  flex-direction: column;
  gap: 0.3rem;
}

.dock-label-flex {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.dock-label {
  font-size: 0.6875rem;
  font-weight: 700;
  color: #64748b;
  text-transform: uppercase;
  letter-spacing: 0.05em;
}

.height-display {
  font-size: 0.75rem;
  font-weight: 800;
  color: #4c1d95;
}

/* Tabs Grid */
.tabs-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr) auto;
  gap: 0.35rem;
}

.tab-btn {
  padding: 0.4rem 0.3rem;
  border-radius: 8px;
  border: 1px solid #e2e8f0;
  background: #f8fafc;
  color: #334155;
  font-size: 0.75rem;
  font-weight: 700;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.25rem;
  transition: all 0.15s ease;
}

.tab-btn:hover {
  background: #ede9fe;
  border-color: #c4b5fd;
  color: #4c1d95;
}

.tab-btn.active {
  background: #4c1d95;
  border-color: #4c1d95;
  color: #ffffff;
}

.tab-btn-original {
  padding: 0.4rem 0.5rem;
  font-size: 0.6875rem;
}

/* Formats */
.format-buttons {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 0.35rem;
}

.format-btn {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 0.35rem 0.2rem;
  border-radius: 8px;
  border: 1px solid #e2e8f0;
  background: #f8fafc;
  cursor: pointer;
  transition: all 0.15s ease;
}

.format-btn:hover {
  background: #f1f5f9;
  border-color: #cbd5e1;
}

.format-btn.active {
  background: #f5f3ff;
  border-color: #7c3aed;
  color: #4c1d95;
}

.fmt-name {
  font-size: 0.6875rem;
  font-weight: 700;
  color: #1e293b;
  text-align: center;
}

.fmt-tag {
  font-size: 0.5625rem;
  font-weight: 600;
  color: #64748b;
  text-align: center;
}

.format-btn.active .fmt-name {
  color: #4c1d95;
}

.format-btn.active .fmt-tag {
  color: #7c3aed;
}

/* Heights */
.height-buttons {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 0.35rem;
}

.height-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.25rem;
  padding: 0.35rem 0.2rem;
  border-radius: 8px;
  border: 1px solid #e2e8f0;
  background: #f8fafc;
  font-size: 0.6875rem;
  font-weight: 700;
  color: #334155;
  cursor: pointer;
  transition: all 0.15s ease;
}

.height-btn:hover {
  background: #f1f5f9;
}

.height-btn.active {
  background: #4c1d95;
  color: #ffffff;
  border-color: #4c1d95;
}

/* Scopes */
.scope-buttons {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 0.35rem;
}

.scope-btn {
  padding: 0.35rem 0.4rem;
  border-radius: 8px;
  border: 1px solid #e2e8f0;
  background: #f8fafc;
  font-size: 0.6875rem;
  font-weight: 700;
  color: #334155;
  cursor: pointer;
  transition: all 0.15s ease;
}

.scope-btn:hover {
  background: #f1f5f9;
}

.scope-btn.active {
  background: #4c1d95;
  color: #ffffff;
  border-color: #4c1d95;
}
</style>
