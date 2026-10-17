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
  Sparkles as _unused,
  FileText,
  Handshake
} from 'lucide-vue-next'

const selectedStatus = ref<'Todos' | 'Agendada' | 'Concluída'>('Todos')
const selectedFormat = ref<'Todos' | 'Grupo' | 'Acompanhada'>('Todos')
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
            <span>Painel de Demonstração Interativo · Concurso "Atreve-te a Sonhar!"</span>
          </div>

          <h1 class="scroll-heading">
            Gestão e Acompanhamento do Piloto
          </h1>
          <p class="scroll-subheading">
            <span class="desktop-subheading-text">Rola a página para orientar o tablet e explorar o painel operacional da Paróquia de Sermonde para o acompanhamento seguro de idosos e voluntários.</span>
            <span class="mobile-subheading-text">Explora em tempo real o painel operacional da Paróquia de Sermonde com as sinalizações, métricas e acompanhamentos do projeto-piloto.</span>
          </p>
        </div>
      </template>

      <!-- Conteúdo Interno do Tablet -->
      <div class="tablet-os-container">
        <!-- Barra de Status do Sistema Operativo do Tablet -->
        <header class="tablet-status-bar" aria-hidden="true">
          <span class="status-time">10:30</span>
          <div class="status-center-label">
            <ShieldCheck :size="13" class="status-shield" />
            <span>EntreNós OS · Paróquia de Sermonde</span>
          </div>
          <div class="status-icons">
            <Wifi :size="14" />
            <Battery :size="15" />
          </div>
        </header>

        <!-- Corpo do Dashboard dentro do Tablet -->
        <div class="tablet-body">
          <!-- Disclaimer RGPD & Piloto -->
          <DemoDisclaimer />

          <!-- Barra de Título Interna do Dashboard -->
          <div class="dashboard-header">
            <div>
              <h2 class="dash-title">Consola Operacional de Sermonde</h2>
              <p class="dash-subtitle">Visão em tempo real das atividades, sinalizações e acompanhamentos do piloto</p>
            </div>
            <div class="dash-tag">
              <span class="pulse-indicator"></span>
              <span>Piloto Ativo · Sermonde</span>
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

          <!-- Fluxo de Sinalização e Validação do Piloto (Pipeline) -->
          <div class="pipeline-section">
            <h3 class="pipeline-title">Fases de Validação e Acolhimento</h3>
            <div class="pipeline-grid">
              <div
                v-for="cat in DEMO_STATUS_CATEGORIES"
                :key="cat.status"
                class="pipeline-card"
              >
                <div class="pipeline-card-head">
                  <span class="pipeline-count">{{ cat.count }}</span>
                  <span class="pipeline-status">{{ cat.status }}</span>
                </div>
                <p class="pipeline-desc">{{ cat.description }}</p>
              </div>
            </div>
          </div>

          <!-- Rede de Parceiros Locais Articulados no Terreno -->
          <div class="demo-partners-section">
            <div class="demo-partners-header">
              <div class="demo-partners-title-wrap">
                <Handshake :size="16" class="demo-partners-icon" aria-hidden="true" />
                <h3 class="demo-partners-title">4 Entidades Parceiras Locais Articuladas</h3>
              </div>
              <span class="demo-partners-badge">100% Confirmadas</span>
            </div>
            <div class="demo-partners-grid">
              <div
                v-for="partner in COMMUNITY_PARTNERS"
                :key="partner.id"
                class="demo-partner-chip"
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
                placeholder="Pesquisar por dia, atividade ou local..."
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
                <span class="filter-label">Formato:</span>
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
                    :class="{ active: selectedFormat === 'Acompanhada' }"
                    @click="selectedFormat = 'Acompanhada'"
                  >
                    Dupla Acompanhada
                  </button>
                  <button
                    type="button"
                    class="filter-chip"
                    :class="{ active: selectedFormat === 'Grupo' }"
                    @click="selectedFormat = 'Grupo'"
                  >
                    Sessão em Grupo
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
                      {{ act.format === 'Acompanhada' ? 'Dupla' : 'Grupo' }}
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
  overflow-x: hidden;
}

.demo-scroll-title-box {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 0.5rem 0.5rem 1.75rem 0.5rem;
}

@media (min-width: 768px) {
  .demo-scroll-title-box {
    padding: 1rem 1rem 2.5rem 1rem;
  }
}

.hero-badge {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  background-color: var(--color-brand-subtle);
  color: var(--color-brand);
  font-size: 0.75rem;
  font-weight: 700;
  padding: 0.3rem 0.75rem;
  border-radius: 9999px;
  border: 1px solid var(--color-brand-border);
  margin-bottom: 1rem;
  text-align: center;
}

@media (min-width: 768px) {
  .hero-badge {
    font-size: 0.8125rem;
    padding: 0.35rem 0.85rem;
    margin-bottom: 1.25rem;
  }
}

.badge-dot {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background-color: var(--color-brand);
  flex-shrink: 0;
}

.scroll-heading {
  font-family: var(--font-sans);
  font-size: clamp(1.85rem, 4.2vw, 3.75rem);
  font-weight: 800;
  color: var(--color-text);
  line-height: 1.15;
  letter-spacing: -0.03em;
  margin: 0 0 0.85rem 0;
  text-align: center;
}

.scroll-subheading {
  font-size: 1rem;
  color: var(--color-text-muted);
  max-width: 720px;
  margin: 0 auto;
  line-height: 1.55;
  text-align: center;
}

@media (min-width: 768px) {
  .scroll-subheading {
    font-size: 1.15rem;
    line-height: 1.6;
  }
}

.desktop-subheading-text {
  display: none;
}

.mobile-subheading-text {
  display: inline;
}

@media (min-width: 768px) {
  .desktop-subheading-text {
    display: inline;
  }
  .mobile-subheading-text {
    display: none;
  }
}

/* ==========================================================================
   Ambiente OS do Tablet
   ========================================================================== */
.tablet-os-container {
  display: flex;
  flex-direction: column;
  min-height: 100%;
  background-color: #f8fafc;
  color: #0f172a;
}

/* Barra de Status do Tablet: Relativa no mobile, pegajosa no scroll do tablet desktop */
.tablet-status-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0.55rem 1rem;
  background-color: #ffffff;
  border-bottom: 1px solid #e2e8f0;
  font-size: 0.72rem;
  font-weight: 600;
  color: #64748b;
  user-select: none;
  position: relative;
}

@media (min-width: 768px) {
  .tablet-status-bar {
    padding: 0.6rem 1.25rem;
    font-size: 0.75rem;
    position: sticky;
    top: 0;
    z-index: 20;
  }
}

.status-time {
  font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
  font-weight: 700;
  color: #1e293b;
}

.status-center-label {
  display: flex;
  align-items: center;
  gap: 0.35rem;
  color: var(--color-brand);
  font-size: 0.72rem;
  font-weight: 700;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

@media (min-width: 768px) {
  .status-center-label {
    font-size: 0.75rem;
  }
}

.status-shield {
  color: #10b981;
  flex-shrink: 0;
}

.status-icons {
  display: flex;
  align-items: center;
  gap: 0.4rem;
  color: #64748b;
}

/* Conteúdo do Tablet */
.tablet-body {
  padding: 1rem 0.85rem;
  display: flex;
  flex-direction: column;
  gap: 1.25rem;
}

@media (min-width: 768px) {
  .tablet-body {
    padding: 2rem 2.25rem;
    gap: 1.5rem;
  }
}

/* Header do Dashboard */
.dashboard-header {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
}

@media (min-width: 640px) {
  .dashboard-header {
    flex-direction: row;
    align-items: center;
    justify-content: space-between;
  }
}

.dash-title {
  font-size: 1.35rem;
  font-weight: 800;
  color: #0f172a;
  letter-spacing: -0.02em;
  margin: 0;
}

@media (min-width: 768px) {
  .dash-title {
    font-size: 1.5rem;
  }
}

.dash-subtitle {
  font-size: 0.8125rem;
  color: #64748b;
  margin: 0.2rem 0 0 0;
}

@media (min-width: 768px) {
  .dash-subtitle {
    font-size: 0.875rem;
  }
}

.dash-tag {
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
  background-color: #ecfdf5;
  border: 1px solid #a7f3d0;
  color: #059669;
  font-size: 0.72rem;
  font-weight: 700;
  padding: 0.25rem 0.65rem;
  border-radius: 9999px;
  align-self: flex-start;
}

@media (min-width: 768px) {
  .dash-tag {
    font-size: 0.75rem;
    padding: 0.3rem 0.75rem;
  }
}

.pulse-indicator {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background-color: #10b981;
  box-shadow: 0 0 0 2px rgba(16, 185, 129, 0.3);
}

/* Métricas Chave com Progresso */
.stats-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 0.85rem;
}

@media (min-width: 640px) {
  .stats-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (min-width: 1024px) {
  .stats-grid {
    grid-template-columns: repeat(3, 1fr);
  }
}

.stat-card {
  background-color: #ffffff;
  border: 1px solid #e2e8f0;
  border-radius: 1rem;
  padding: 1.1rem;
  display: flex;
  flex-direction: column;
  gap: 0.35rem;
  box-shadow: 0 1px 3px rgba(15, 23, 42, 0.03);
}

@media (min-width: 768px) {
  .stat-card {
    padding: 1.25rem;
  }
}

.stat-header {
  display: flex;
  align-items: baseline;
  gap: 0.35rem;
}

.stat-current {
  font-size: 1.7rem;
  font-weight: 800;
  color: var(--color-brand);
  line-height: 1.1;
  font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
}

@media (min-width: 768px) {
  .stat-current {
    font-size: 1.85rem;
  }
}

.stat-target {
  font-size: 0.8125rem;
  color: #64748b;
  font-weight: 600;
}

.stat-label {
  font-size: 0.8125rem;
  color: #334155;
  font-weight: 600;
}

.stat-progress-bar {
  width: 100%;
  height: 6px;
  background-color: #f1f5f9;
  border-radius: 9999px;
  overflow: hidden;
  margin-top: 0.4rem;
}

.stat-progress-fill {
  height: 100%;
  background-color: var(--color-brand);
  border-radius: 9999px;
  transition: width 0.3s ease;
}

/* Pipeline de Acolhimento */
.pipeline-section {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
}

.pipeline-title {
  font-size: 0.8125rem;
  font-weight: 700;
  color: #475569;
  text-transform: uppercase;
  letter-spacing: 0.04em;
  margin: 0;
}

@media (min-width: 768px) {
  .pipeline-title {
    font-size: 0.875rem;
  }
}

.pipeline-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 0.65rem;
}

@media (min-width: 640px) {
  .pipeline-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (min-width: 1024px) {
  .pipeline-grid {
    grid-template-columns: repeat(5, 1fr);
  }
}

.pipeline-card {
  background-color: #ffffff;
  border: 1px solid #e2e8f0;
  border-radius: 0.85rem;
  padding: 0.85rem 1rem;
  display: flex;
  flex-direction: column;
  gap: 0.35rem;
}

.pipeline-card-head {
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.pipeline-count {
  font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
  font-size: 0.875rem;
  font-weight: 800;
  color: var(--color-brand);
  background-color: var(--color-brand-subtle);
  border-radius: 6px;
  padding: 0.15rem 0.4rem;
}

.pipeline-status {
  font-size: 0.8125rem;
  font-weight: 700;
  color: #1e293b;
  line-height: 1.25;
}

.pipeline-desc {
  font-size: 0.75rem;
  color: #64748b;
  line-height: 1.45;
  margin: 0;
}

/* Filtros e Pesquisa */
.filters-card {
  background-color: #ffffff;
  border: 1px solid #e2e8f0;
  border-radius: 1.15rem;
  padding: 1rem;
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
  box-shadow: 0 1px 3px rgba(15, 23, 42, 0.03);
}

@media (min-width: 768px) {
  .filters-card {
    border-radius: 1.25rem;
    padding: 1.25rem;
    gap: 1rem;
  }
}

.search-box {
  display: flex;
  align-items: center;
  gap: 0.65rem;
  background-color: #f8fafc;
  border: 1px solid #e2e8f0;
  border-radius: 0.75rem;
  padding: 0.6rem 0.85rem;
}

.search-icon {
  color: #94a3b8;
  flex-shrink: 0;
}

.search-input {
  border: none;
  background: transparent;
  outline: none;
  width: 100%;
  font-size: 0.875rem;
  color: #0f172a;
}

.filters-row {
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
}

@media (min-width: 640px) {
  .filters-row {
    flex-direction: row;
    align-items: center;
    justify-content: space-between;
  }
}

.filter-group {
  display: flex;
  align-items: center;
  gap: 0.6rem;
  flex-wrap: wrap;
}

.filter-label {
  font-size: 0.75rem;
  font-weight: 700;
  color: #64748b;
  text-transform: uppercase;
  letter-spacing: 0.04em;
}

.filter-chips {
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem;
}

.filter-chip {
  padding: 0.35rem 0.75rem;
  border-radius: 9999px;
  background-color: #f1f5f9;
  border: 1px solid #e2e8f0;
  color: #475569;
  font-size: 0.8125rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.15s ease;
}

.filter-chip:hover {
  background-color: #e2e8f0;
  color: #0f172a;
}

.filter-chip.active {
  background-color: var(--color-brand);
  border-color: var(--color-brand);
  color: #ffffff;
}

/* Lista de Atividades */
.activities-list {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.activity-card {
  background-color: #ffffff;
  border: 1px solid #e2e8f0;
  border-radius: 1.15rem;
  padding: 1.2rem;
  box-shadow: 0 1px 3px rgba(15, 23, 42, 0.02);
  transition: border-color 0.15s ease, transform 0.15s ease;
}

@media (min-width: 768px) {
  .activity-card {
    padding: 1.35rem;
  }
}

.activity-card:hover {
  border-color: var(--color-brand-border);
  transform: translateY(-1px);
}

.activity-badges {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  margin-bottom: 0.65rem;
}

.status-badge {
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  font-size: 0.75rem;
  font-weight: 700;
  padding: 0.2rem 0.55rem;
  border-radius: 9999px;
}

.badge-done {
  background-color: #ecfdf5;
  color: #059669;
  border: 1px solid #a7f3d0;
}

.badge-pending {
  background-color: #fffbeb;
  color: #d97706;
  border: 1px solid #fde68a;
}

.format-badge {
  font-size: 0.75rem;
  font-weight: 600;
  background-color: #f1f5f9;
  color: #475569;
  padding: 0.2rem 0.55rem;
  border-radius: 9999px;
  border: 1px solid #e2e8f0;
}

.activity-title {
  font-size: 1.05rem;
  font-weight: 700;
  color: #0f172a;
  margin: 0 0 0.35rem 0;
}

.activity-desc {
  font-size: 0.875rem;
  color: #475569;
  line-height: 1.55;
  margin: 0 0 1rem 0;
}

.activity-metadata {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  padding-top: 0.85rem;
  border-top: 1px solid #f1f5f9;
}

@media (min-width: 640px) {
  .activity-metadata {
    flex-direction: row;
    flex-wrap: wrap;
    gap: 1.25rem;
    align-items: center;
  }
}

.meta-item {
  display: flex;
  align-items: center;
  gap: 0.4rem;
  font-size: 0.8125rem;
  color: #64748b;
}

.meta-icon {
  color: var(--color-brand);
  flex-shrink: 0;
}

.meta-item strong {
  color: #1e293b;
  font-weight: 600;
}

/* Entidades Parceiras Locais Articuladas no Tablet OS */
.demo-partners-section {
  background-color: #ffffff;
  border: 1px solid #e2e8f0;
  border-radius: 1.15rem;
  padding: 1.15rem 1.25rem;
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
  box-shadow: 0 1px 3px rgba(15, 23, 42, 0.03);
}

.demo-partners-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.75rem;
  flex-wrap: wrap;
}

.demo-partners-title-wrap {
  display: flex;
  align-items: center;
  gap: 0.45rem;
}

.demo-partners-icon {
  color: var(--color-brand);
}

.demo-partners-title {
  font-size: 0.85rem;
  font-weight: 700;
  color: #1e293b;
  margin: 0;
}

.demo-partners-badge {
  font-size: 0.72rem;
  font-weight: 700;
  color: #059669;
  background-color: #ecfdf5;
  border: 1px solid #a7f3d0;
  padding: 0.2rem 0.55rem;
  border-radius: 9999px;
}

.demo-partners-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 0.75rem;
}

@media (min-width: 640px) {
  .demo-partners-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (min-width: 1024px) {
  .demo-partners-grid {
    grid-template-columns: repeat(4, 1fr);
  }
}

.demo-partner-chip {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  background-color: #f8fafc;
  border: 1px solid #e2e8f0;
  border-radius: 0.75rem;
  padding: 0.65rem 0.85rem;
  transition: border-color 0.2s ease, transform 0.2s ease;
}

.demo-partner-chip:hover {
  border-color: #cbd5e1;
  transform: translateY(-1px);
}

.demo-partner-logo-box {
  width: 36px;
  height: 36px;
  background-color: #ffffff;
  border: 1px solid #e2e8f0;
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 0.2rem;
  flex-shrink: 0;
}

.demo-partner-logo {
  max-width: 100%;
  max-height: 100%;
  object-fit: contain;
}

.demo-partner-name {
  font-size: 0.8125rem;
  font-weight: 700;
  color: #1e293b;
  line-height: 1.3;
}

</style>
