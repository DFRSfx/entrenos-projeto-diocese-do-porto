<script setup lang="ts">
import { ref, computed } from 'vue'
import ContainerScroll from '@/components/ContainerScroll.vue'
import DemoDisclaimer from '@/components/DemoDisclaimer.vue'
import EmptyState from '@/components/EmptyState.vue'
import {
  DEMO_METRICS,
  DEMO_ACTIVITIES,
  DEMO_STATUS_CATEGORIES
} from '@/data/demoData'
import { COMMUNITY_PARTNERS } from '@/data/siteContent'
import type { DemoActivity } from '@/types'
import {
  Calendar,
  CheckCircle2,
  Clock,
  Wifi,
  Battery,
  ShieldCheck,
  Search,
  FileText,
  Handshake,
  MapPin
} from 'lucide-vue-next'

const selectedStatus = ref<'Todos' | 'Agendada' | 'Concluída'>('Todos')
const selectedFormat = ref<'Todos' | 'Workshop' | 'Oficina Digital'>('Todos')
const searchQuery = ref('')

const filteredActivities = computed<DemoActivity[]>(() => {
  return DEMO_ACTIVITIES.filter((activity) => {
    const matchesStatus =
      selectedStatus.value === 'Todos' || activity.status === selectedStatus.value
    const matchesFormat =
      selectedFormat.value === 'Todos' || activity.format === selectedFormat.value
    const matchesSearch =
      searchQuery.value === '' ||
      activity.title.toLowerCase().includes(searchQuery.value.toLowerCase()) ||
      (activity.notes && activity.notes.toLowerCase().includes(searchQuery.value.toLowerCase())) ||
      activity.weekday.toLowerCase().includes(searchQuery.value.toLowerCase())

    return matchesStatus && matchesFormat && matchesSearch
  })
})
</script>

<template>
  <div class="demo-page">
    <ContainerScroll>
      <!-- Título que desliza e responde ao scroll 3D em Desktop / Apresentação fluida em Mobile -->
      <template #title>
        <div class="demo-scroll-title-box">
          <div class="hero-badge">
            <span class="badge-dot"></span>
            <span>Simulador de Planeamento dos 12 Workshops · Concurso «Atreve-te a Sonhar!»</span>
          </div>

          <h1 class="scroll-heading">
            Gestão e Acompanhamento do Piloto
          </h1>
          <p class="scroll-subheading">
            <span class="desktop-subheading-text">Rola a página para orientar o tablet e explorar o painel simulado de planeamento dos 12 workshops intergeracionais no Centro Social de Sermonde.</span>
            <span class="mobile-subheading-text">Explora em tempo real o simulador de planeamento dos workshops intergeracionais com dados fictícios de demonstração.</span>
          </p>
        </div>
      </template>

      <!-- Barra de Status do Sistema Operativo do Tablet (Sempre fixa no topo do ecrã do Tablet) -->
      <template #statusbar>
        <header class="tablet-status-bar" aria-hidden="true">
          <span class="status-time">10:30</span>
          <div class="status-center-label">
            <ShieldCheck :size="13" class="status-shield" />
            <span>EntreNós OS · Simulação de Workshops</span>
          </div>
          <div class="status-icons">
            <Wifi :size="14" />
            <Battery :size="15" />
          </div>
        </header>
      </template>

      <!-- Conteúdo Interno do Tablet -->
      <div class="tablet-os-container">
        <!-- Corpo do Dashboard dentro do Tablet -->
        <div class="tablet-body">
          <!-- Disclaimer RGPD & Piloto -->
          <DemoDisclaimer />

          <!-- Barra de Título Interna do Dashboard -->
          <div class="dashboard-header">
            <div>
              <h2 class="dash-title">Consola de Planeamento dos Workshops</h2>
              <p class="dash-subtitle">Visão demonstrativa da preparação, lotação e realização das 12 sessões no Centro Social de Sermonde</p>
            </div>
            <div class="dash-tag">
              <span class="pulse-indicator"></span>
              <span>Ciclo Piloto · 3 Meses</span>
            </div>
          </div>

          <!-- Grelha de Métricas Chave com Progresso -->
          <div class="stats-grid">
            <div v-for="item in DEMO_METRICS" :key="item.label" class="stat-card">
              <div class="stat-header">
                <span class="stat-current">{{ item.current }}</span>
                <span class="stat-target">/ {{ item.target }} {{ item.unit }}</span>
              </div>
              <span class="stat-label">{{ item.label }}</span>
              <!-- Barra de Progresso do Piloto -->
              <div class="stat-progress-bar">
                <div
                  class="stat-progress-fill"
                  :style="{ width: `${Math.min(100, Math.round((item.current / item.target) * 100))}%` }"
                ></div>
              </div>
            </div>
          </div>

          <!-- Fluxo de Validação e Fases dos Workshops -->
          <div class="pipeline-section">
            <div class="pipeline-header-wrap">
              <h3 class="pipeline-title">Fases do Ciclo de Workshops</h3>
              <span class="pipeline-total-badge">12 Workshops no Piloto</span>
            </div>
            <div class="pipeline-grid">
              <div
                v-for="(cat, idx) in DEMO_STATUS_CATEGORIES"
                :key="cat.status"
                class="pipeline-card"
              >
                <div class="pipeline-card-head">
                  <div class="pipeline-count-wrap">
                    <span class="pipeline-count">{{ cat.count }}</span>
                    <span class="pipeline-count-unit">{{ cat.count === 1 ? 'workshop' : 'workshops' }}</span>
                  </div>
                  <span class="pipeline-step-badge">Fase 0{{ idx + 1 }}</span>
                </div>
                <h4 class="pipeline-status-title">{{ cat.status }}</h4>
                <p class="pipeline-desc">{{ cat.description }}</p>
              </div>
            </div>
          </div>

          <!-- Rede de Parceiros Locais Articulados no Terreno -->
          <div class="demo-partners-section">
            <div class="demo-partners-header">
              <div class="demo-partners-title-wrap">
                <Handshake :size="16" class="demo-partners-icon" aria-hidden="true" />
                <h3 class="demo-partners-title">Entidades Locais Articuladas (Dinamização & Espaço)</h3>
              </div>
              <span class="demo-partners-badge">4 Parceiros</span>
            </div>
            <div class="demo-partners-grid">
              <div
                v-for="partner in COMMUNITY_PARTNERS"
                :key="partner.id"
                class="demo-partner-chip"
                :title="partner.name"
              >
                <div class="demo-partner-logo-box">
                  <img :src="partner.logo" :alt="partner.name" class="demo-partner-logo" loading="lazy" />
                </div>
                <span class="demo-partner-name">{{ partner.name }}</span>
              </div>
            </div>
          </div>

          <!-- Barra de Filtros e Pesquisa -->
          <div class="filters-card">
            <div class="search-box">
              <Search :size="16" class="search-icon" aria-hidden="true" />
              <input
                v-model="searchQuery"
                type="text"
                placeholder="Pesquisar por dia, dinamizador ou tema do workshop..."
                class="search-input"
              />
            </div>

            <div class="filters-row">
              <div class="filter-group">
                <span class="filter-label">Estado:</span>
                <div class="filter-chips">
                  <button
                    type="button"
                    class="filter-chip"
                    :class="{ active: selectedStatus === 'Todos' }"
                    @click="selectedStatus = 'Todos'"
                  >
                    Todas
                  </button>
                  <button
                    type="button"
                    class="filter-chip"
                    :class="{ active: selectedStatus === 'Agendada' }"
                    @click="selectedStatus = 'Agendada'"
                  >
                    Agendadas
                  </button>
                  <button
                    type="button"
                    class="filter-chip"
                    :class="{ active: selectedStatus === 'Concluída' }"
                    @click="selectedStatus = 'Concluída'"
                  >
                    Concluídas
                  </button>
                </div>
              </div>

              <div class="filter-group">
                <span class="filter-label">Tipologia:</span>
                <div class="filter-chips">
                  <button
                    type="button"
                    class="filter-chip"
                    :class="{ active: selectedFormat === 'Todos' }"
                    @click="selectedFormat = 'Todos'"
                  >
                    Todos
                  </button>
                  <button
                    type="button"
                    class="filter-chip"
                    :class="{ active: selectedFormat === 'Workshop' }"
                    @click="selectedFormat = 'Workshop'"
                  >
                    Workshops
                  </button>
                  <button
                    type="button"
                    class="filter-chip"
                    :class="{ active: selectedFormat === 'Oficina Digital' }"
                    @click="selectedFormat = 'Oficina Digital'"
                  >
                    Oficinas Digitais
                  </button>
                </div>
              </div>
            </div>
          </div>

          <!-- Lista de Atividades Filtradas -->
          <div class="activities-wrapper">
            <div v-if="filteredActivities.length > 0" class="activities-list">
              <article
                v-for="act in filteredActivities"
                :key="act.id"
                class="activity-card"
              >
                <div class="activity-main">
                  <div class="activity-badges">
                    <span
                      class="status-badge"
                      :class="act.status === 'Concluída' ? 'badge-done' : 'badge-pending'"
                    >
                      <CheckCircle2 v-if="act.status === 'Concluída'" :size="12" />
                      <Clock v-else :size="12" />
                      <span>{{ act.status }}</span>
                    </span>

                    <span class="format-badge">
                      {{ act.format }}
                    </span>
                  </div>

                  <h3 class="activity-title">{{ act.title }}</h3>
                  <p v-if="act.notes" class="activity-desc">{{ act.notes }}</p>

                  <div class="activity-metadata">
                    <div class="meta-item">
                      <Calendar :size="14" class="meta-icon" aria-hidden="true" />
                      <span>{{ act.weekday }}</span>
                    </div>
                    <div class="meta-item">
                      <MapPin :size="14" class="meta-icon" aria-hidden="true" />
                      <span>Centro Social de Sermonde</span>
                    </div>
                    <div class="meta-item">
                      <FileText :size="14" class="meta-icon" aria-hidden="true" />
                      <span>Ref: <strong>{{ act.id }}</strong></span>
                    </div>
                  </div>
                </div>
              </article>
            </div>

            <EmptyState
              v-else
              title="Nenhuma atividade encontrada"
              message="Não existem registos simulados que correspondam aos filtros selecionados. Experimenta repor os filtros."
            />
          </div>
        </div>
      </div>
    </ContainerScroll>
  </div>
</template>

<style scoped>
/* ==========================================================================
   Página de Demonstração & Container Scroll
   ========================================================================== */
.demo-page {
  background-color: transparent;
  width: 100%;
  overflow-x: clip; /* CRÍTICO: 'clip' mantém o position: sticky do tablet ativo! */
}

.demo-scroll-title-box {
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  padding: 0 1rem;
}

.hero-badge {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  background-color: var(--color-brand-subtle);
  border: 1px solid var(--color-brand-border);
  padding: 0.35rem 0.85rem;
  border-radius: 9999px;
  font-family: var(--font-sans);
  font-size: 0.75rem;
  font-weight: 700;
  color: var(--color-brand-dark);
  margin-bottom: 1.5rem;
  text-transform: uppercase;
  letter-spacing: 0.05em;
}

.badge-dot {
  width: 0.5rem;
  height: 0.5rem;
  background-color: var(--color-brand);
  border-radius: 9999px;
}

.scroll-heading {
  font-size: 2.25rem;
  font-weight: 800;
  letter-spacing: -0.03em;
  color: var(--color-ink);
  line-height: 1.15;
  margin-bottom: 1rem;
}

@media (min-width: 640px) {
  .scroll-heading {
    font-size: 3.25rem;
  }
}

.scroll-subheading {
  font-size: 1.0625rem;
  line-height: 1.6;
  color: var(--color-ink-muted);
  max-width: 44rem;
  margin: 0;
}

.desktop-subheading-text {
  display: inline;
}

.mobile-subheading-text {
  display: none;
}

@media (max-width: 640px) {
  .desktop-subheading-text {
    display: none;
  }
  .mobile-subheading-text {
    display: inline;
  }
}

/* ==========================================================================
   Tablet OS Container e Moldura
   ========================================================================== */
.tablet-os-container {
  width: 100%;
  height: auto;
  display: flex;
  flex-direction: column;
  background-color: #f8fafc;
  container-type: inline-size;
  container-name: tablet;
}

.tablet-status-bar {
  height: 2.25rem;
  background-color: #ffffff;
  border-bottom: 1px solid var(--color-border);
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 0.85rem;
  font-family: var(--font-sans);
  font-size: 0.75rem;
  font-weight: 600;
  color: var(--color-ink-muted);
  user-select: none;
  flex-shrink: 0;
  z-index: 25;
}

@media (min-width: 640px) {
  .tablet-status-bar {
    padding: 0 1.25rem;
  }
}

.status-center-label {
  display: flex;
  align-items: center;
  gap: 0.35rem;
  font-size: 0.75rem;
  color: var(--color-brand-dark);
  min-width: 0;
}

.status-center-label span {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.status-shield {
  color: var(--color-brand);
  flex-shrink: 0;
}

.status-icons {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  color: var(--color-ink-muted);
  flex-shrink: 0;
}

.tablet-body {
  padding: 0.85rem;
  display: flex;
  flex-direction: column;
  gap: 1.25rem;
  box-sizing: border-box;
}

@media (min-width: 640px) {
  .tablet-body {
    padding: 1.75rem;
    gap: 1.5rem;
  }
}

/* ==========================================================================
   Cabeçalho do Dashboard
   ========================================================================== */
.dashboard-header {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
  justify-content: space-between;
}

@media (min-width: 640px) {
  .dashboard-header {
    flex-direction: row;
    align-items: center;
  }
}

.dash-title {
  font-size: 1.5rem;
  font-weight: 800;
  letter-spacing: -0.02em;
  color: var(--color-ink);
  margin: 0;
}

.dash-subtitle {
  font-size: 0.875rem;
  color: var(--color-ink-muted);
  margin: 0.25rem 0 0;
}

.dash-tag {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.35rem 0.75rem;
  border-radius: 9999px;
  background-color: #ecfdf5;
  border: 1px solid #a7f3d0;
  color: #065f46;
  font-size: 0.75rem;
  font-weight: 700;
  font-family: var(--font-sans);
  width: max-content;
}

.pulse-indicator {
  width: 0.45rem;
  height: 0.45rem;
  border-radius: 9999px;
  background-color: #10b981;
  box-shadow: 0 0 0 0 rgba(16, 185, 129, 0.7);
  animation: pulse-ring 1.8s infinite cubic-bezier(0.66, 0, 0, 1);
}

@keyframes pulse-ring {
  to {
    box-shadow: 0 0 0 6px rgba(16, 185, 129, 0);
  }
}

/* ==========================================================================
   Grelha de Estatísticas
   ========================================================================== */
.stats-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 0.75rem;
}

@media (min-width: 480px) {
  .stats-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (min-width: 768px) {
  .stats-grid {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
}

@media (min-width: 1100px) {
  .stats-grid {
    grid-template-columns: repeat(5, minmax(0, 1fr));
  }
}

@container tablet (min-width: 480px) {
  .stats-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@container tablet (min-width: 720px) {
  .stats-grid {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
}

@container tablet (min-width: 960px) {
  .stats-grid {
    grid-template-columns: repeat(5, minmax(0, 1fr));
  }
}

.stat-card {
  background-color: #ffffff;
  border: 1px solid var(--color-border);
  border-radius: 0.75rem;
  padding: 1rem 1.15rem;
  display: flex;
  flex-direction: column;
  gap: 0.4rem;
  min-width: 0;
  box-sizing: border-box;
}

.stat-header {
  display: flex;
  align-items: baseline;
  gap: 0.35rem;
  flex-wrap: wrap;
}

.stat-current {
  font-size: 1.85rem;
  font-weight: 800;
  color: var(--color-ink);
  line-height: 1;
}

.stat-target {
  font-size: 0.8125rem;
  color: var(--color-ink-muted);
  font-family: var(--font-sans);
}

.stat-label {
  font-size: 0.8125rem;
  font-weight: 600;
  color: var(--color-ink-muted);
}

.stat-progress-bar {
  margin-top: 0.5rem;
  height: 5px;
  background-color: var(--color-bg-subtle);
  border-radius: 9999px;
  overflow: hidden;
}

.stat-progress-fill {
  height: 100%;
  background-color: var(--color-brand);
  border-radius: 9999px;
  transition: width 0.6s cubic-bezier(0.16, 1, 0.3, 1);
}

/* ==========================================================================
   Pipeline de Status (Fases do Ciclo de Workshops)
   ========================================================================== */
.pipeline-section {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
}

.pipeline-header-wrap {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 0.5rem;
}

.pipeline-title {
  font-size: 0.9375rem;
  font-weight: 700;
  color: var(--color-ink);
  margin: 0;
}

.pipeline-total-badge {
  font-size: 0.6875rem;
  font-weight: 700;
  color: var(--color-ink-muted);
  background-color: #ffffff;
  border: 1px solid var(--color-border);
  padding: 0.15rem 0.55rem;
  border-radius: 9999px;
  white-space: nowrap;
}

.pipeline-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 0.75rem;
}

@media (min-width: 480px) {
  .pipeline-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (min-width: 768px) {
  .pipeline-grid {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
}

@media (min-width: 1100px) {
  .pipeline-grid {
    grid-template-columns: repeat(5, minmax(0, 1fr));
  }
}

@container tablet (min-width: 480px) {
  .pipeline-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@container tablet (min-width: 720px) {
  .pipeline-grid {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
}

@container tablet (min-width: 960px) {
  .pipeline-grid {
    grid-template-columns: repeat(5, minmax(0, 1fr));
  }
}

.pipeline-card {
  background-color: #ffffff;
  border: 1px solid var(--color-border);
  border-radius: 0.75rem;
  padding: 1rem;
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  min-width: 0;
  box-sizing: border-box;
  transition: border-color 0.2s ease, box-shadow 0.2s ease;
}

.pipeline-card:hover {
  border-color: var(--color-brand-border);
  box-shadow: 0 4px 12px rgba(124, 58, 237, 0.05);
}

.pipeline-card-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.5rem;
}

.pipeline-count-wrap {
  display: flex;
  align-items: baseline;
  gap: 0.35rem;
}

.pipeline-count {
  font-size: 1.4rem;
  font-weight: 800;
  line-height: 1;
  color: var(--color-brand-dark);
}

.pipeline-count-unit {
  font-size: 0.6875rem;
  font-weight: 700;
  color: var(--color-ink-muted);
  text-transform: uppercase;
  letter-spacing: 0.03em;
}

.pipeline-step-badge {
  font-size: 0.6875rem;
  font-weight: 700;
  color: var(--color-brand);
  background-color: var(--color-brand-subtle);
  border: 1px solid var(--color-brand-border);
  padding: 0.15rem 0.5rem;
  border-radius: 9999px;
  white-space: nowrap;
}

.pipeline-status-title {
  font-size: 0.875rem;
  font-weight: 700;
  color: var(--color-ink);
  line-height: 1.35;
  margin: 0;
}

.pipeline-desc {
  font-size: 0.75rem;
  color: var(--color-ink-muted);
  line-height: 1.45;
  margin: 0;
}

/* ==========================================================================
   Parceiros no Dashboard
   ========================================================================== */
.demo-partners-section {
  background-color: #ffffff;
  border: 1px solid var(--color-border);
  border-radius: 0.75rem;
  padding: 1.25rem;
  display: flex;
  flex-direction: column;
  gap: 1rem;
  overflow: hidden;
  box-sizing: border-box;
  width: 100%;
}

.demo-partners-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 0.5rem;
}

.demo-partners-title-wrap {
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.demo-partners-icon {
  color: var(--color-brand);
}

.demo-partners-title {
  font-size: 0.875rem;
  font-weight: 700;
  color: var(--color-ink);
  margin: 0;
}

.demo-partners-badge {
  font-family: var(--font-sans);
  font-size: 0.6875rem;
  font-weight: 700;
  padding: 0.2rem 0.5rem;
  background-color: var(--color-brand-subtle);
  color: var(--color-brand-dark);
  border-radius: 9999px;
  white-space: nowrap;
}

.demo-partners-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 0.75rem;
  width: 100%;
  box-sizing: border-box;
}

@media (min-width: 500px) {
  .demo-partners-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (min-width: 1024px) {
  .demo-partners-grid {
    grid-template-columns: repeat(4, minmax(0, 1fr));
  }
}

@container tablet (min-width: 500px) {
  .demo-partners-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@container tablet (min-width: 820px) {
  .demo-partners-grid {
    grid-template-columns: repeat(4, minmax(0, 1fr));
  }
}

.demo-partner-chip {
  display: flex;
  align-items: center;
  gap: 0.65rem;
  padding: 0.6rem 0.85rem;
  background-color: var(--color-bg-subtle);
  border: 1px solid var(--color-border);
  border-radius: 0.5rem;
  min-width: 0;
  box-sizing: border-box;
  overflow: hidden;
  transition: background-color 0.2s ease, border-color 0.2s ease;
}

.demo-partner-chip:hover {
  background-color: #f1f5f9;
  border-color: var(--color-brand-border);
}

.demo-partner-logo-box {
  width: 1.75rem;
  height: 1.75rem;
  border-radius: 0.25rem;
  background-color: #ffffff;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
  flex-shrink: 0;
}

.demo-partner-logo {
  width: 100%;
  height: 100%;
  object-fit: contain;
}

.demo-partner-name {
  font-size: 0.75rem;
  font-weight: 600;
  color: var(--color-ink);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  min-width: 0;
  flex: 1;
}

/* ==========================================================================
   Filtros e Pesquisa
   ========================================================================== */
.filters-card {
  background-color: #ffffff;
  border: 1px solid var(--color-border);
  border-radius: 0.75rem;
  padding: 1.25rem;
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.search-box {
  position: relative;
  width: 100%;
}

.search-icon {
  position: absolute;
  left: 0.85rem;
  top: 50%;
  transform: translateY(-50%);
  color: var(--color-ink-muted);
}

.search-input {
  width: 100%;
  padding: 0.65rem 1rem 0.65rem 2.4rem;
  border: 1px solid var(--color-border);
  border-radius: 0.5rem;
  font-size: 0.875rem;
  color: var(--color-ink);
  background-color: var(--color-bg-subtle);
  outline: none;
  transition: border-color 0.2s ease;
}

.search-input:focus {
  border-color: var(--color-brand);
  background-color: #ffffff;
}

.filters-row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.85rem 1.5rem;
}

.filter-group {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  flex-wrap: wrap;
}

.filter-label {
  font-size: 0.75rem;
  font-weight: 700;
  font-family: var(--font-sans);
  color: var(--color-ink-muted);
  text-transform: uppercase;
}

.filter-chips {
  display: flex;
  gap: 0.35rem;
  flex-wrap: wrap;
}

.filter-chip {
  padding: 0.35rem 0.75rem;
  border-radius: 9999px;
  border: 1px solid var(--color-border);
  background-color: #ffffff;
  color: var(--color-ink-muted);
  font-size: 0.75rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s ease;
}

.filter-chip:hover {
  background-color: var(--color-bg-subtle);
  color: var(--color-ink);
}

.filter-chip.active {
  background-color: var(--color-brand-dark);
  color: #ffffff;
  border-color: var(--color-brand-dark);
}

/* ==========================================================================
   Lista de Atividades
   ========================================================================== */
.activities-wrapper {
  margin-top: 0.5rem;
  padding-bottom: 0.5rem;
}

.activities-list {
  display: grid;
  grid-template-columns: 1fr;
  gap: 1rem;
}

@media (min-width: 768px) {
  .activities-list {
    grid-template-columns: repeat(2, 1fr);
  }
}

@container tablet (min-width: 680px) {
  .activities-list {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

.activity-card {
  background-color: #ffffff;
  border: 1px solid var(--color-border);
  border-radius: 0.75rem;
  padding: 1.25rem;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 1rem;
  transition: transform 0.2s ease, box-shadow 0.2s ease;
}

.activity-card:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.05);
}

.activity-main {
  display: flex;
  flex-direction: column;
  gap: 0.65rem;
}

.activity-badges {
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.status-badge {
  display: inline-flex;
  align-items: center;
  gap: 0.3rem;
  font-family: var(--font-sans);
  font-size: 0.6875rem;
  font-weight: 700;
  padding: 0.15rem 0.5rem;
  border-radius: 9999px;
  text-transform: uppercase;
}

.badge-done {
  background-color: #ecfdf5;
  color: #065f46;
  border: 1px solid #a7f3d0;
}

.badge-pending {
  background-color: #fef3c7;
  color: #92400e;
  border: 1px solid #fde68a;
}

.format-badge {
  font-family: var(--font-sans);
  font-size: 0.6875rem;
  font-weight: 600;
  padding: 0.15rem 0.5rem;
  border-radius: 0.25rem;
  background-color: var(--color-bg-subtle);
  color: var(--color-ink-muted);
}

.activity-title {
  font-size: 1.05rem;
  font-weight: 700;
  color: var(--color-ink);
  margin: 0;
  line-height: 1.3;
}

.activity-desc {
  font-size: 0.8125rem;
  color: var(--color-ink-muted);
  line-height: 1.5;
  margin: 0;
}

.activity-metadata {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 1rem;
  padding-top: 0.5rem;
  border-top: 1px solid var(--color-border);
  font-size: 0.75rem;
  color: var(--color-ink-muted);
}

.meta-item {
  display: flex;
  align-items: center;
  gap: 0.35rem;
}

.meta-icon {
  color: var(--color-brand);
}
</style>
