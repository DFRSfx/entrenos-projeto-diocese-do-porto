<script setup lang="ts">
import { ref, computed } from 'vue'
import DemoDisclaimer from '@/components/DemoDisclaimer.vue'
import EmptyState from '@/components/EmptyState.vue'
import SectionTitle from '@/components/SectionTitle.vue'
import {
  DEMO_METRICS,
  DEMO_ACTIVITIES,
  DEMO_STATUS_CATEGORIES
} from '@/data/demoData'
import type { DemoActivity } from '@/types'
import {
  Calendar,
  Users,
  CheckCircle,
  Clock,
  Filter,
  BarChart3,
  Layers,
  Sparkles,
  Info,
  Check
} from '@lucide/vue'

const selectedStatus = ref<'Todos' | 'Agendada' | 'Concluída'>('Todos')
const selectedFormat = ref<'Todos' | 'Grupo' | 'Acompanhada'>('Todos')

const filteredActivities = computed<DemoActivity[]>(() => {
  return DEMO_ACTIVITIES.filter((activity) => {
    const matchesStatus =
      selectedStatus.value === 'Todos' || activity.status === selectedStatus.value
    const matchesFormat =
      selectedFormat.value === 'Todos' || activity.format === selectedFormat.value
    return matchesStatus && matchesFormat
  })
})

const getStatusBadgeClass = (status: 'Agendada' | 'Concluída') => {
  return status === 'Concluída' ? 'badge-success' : 'badge-scheduled'
}

const getFormatBadgeClass = (format: 'Grupo' | 'Acompanhada') => {
  return format === 'Grupo' ? 'badge-group' : 'badge-accompanied'
}
</script>

<template>
  <div class="demo-page">
    <div class="container">
      <!-- Mandatory Demo Disclaimer Banner -->
      <DemoDisclaimer />

      <!-- Page Header -->
      <div class="demo-header">
        <div class="badge-pill">
          <Sparkles :size="15" aria-hidden="true" />
          <span>Acompanhamento do Projeto · Dados Fictícios</span>
        </div>
        <h1 class="demo-main-title">Organização de atividades e indicadores do piloto</h1>
        <p class="demo-main-lead">
          Esta área exemplifica como a futura ferramenta de organização interna poderá apoiar os coordenadores do Grupo de Jovens
          e a entidade parceira no planeamento e acompanhamento regular das atividades em Sermonde.
        </p>
      </div>

      <!-- Section: Key Quantitative Metrics -->
      <section class="demo-section" aria-labelledby="metrics-summary-title">
        <div class="section-title-wrapper">
          <div class="title-with-icon">
            <BarChart3 :size="22" class="title-icon" aria-hidden="true" />
            <h2 id="metrics-summary-title" class="demo-section-title">
              Indicadores do Piloto (Simulação)
            </h2>
          </div>
          <span class="demo-pill-tag">Valores demonstrativos</span>
        </div>

        <div class="metrics-grid">
          <div
            v-for="item in DEMO_METRICS"
            :key="item.label"
            class="card-base demo-metric-card"
          >
            <div class="metric-header-row">
              <span class="metric-title">{{ item.label }}</span>
              <span class="metric-target-info">
                {{ item.current }} / {{ item.target }} {{ item.unit }}
              </span>
            </div>

            <div class="metric-number-display">
              <span class="current-value">{{ item.current }}</span>
              <span class="target-value">/ {{ item.target }}</span>
            </div>

            <div
              class="progress-track"
              role="progressbar"
              :aria-valuenow="item.current"
              :aria-valuemin="0"
              :aria-valuemax="item.target"
              :aria-label="item.label"
            >
              <div
                class="progress-fill"
                :style="{ width: `${Math.min(100, Math.round((item.current / item.target) * 100))}%` }"
              ></div>
            </div>

            <div class="metric-footer-row">
              <span class="metric-pct">
                {{ Math.min(100, Math.round((item.current / item.target) * 100)) }}% da meta
              </span>
              <span v-if="item.current >= item.target" class="target-badge">
                <Check :size="12" aria-hidden="true" /> Meta atingida
              </span>
            </div>
          </div>
        </div>
      </section>

      <!-- Section: Status Pipeline Categories -->
      <section class="demo-section" aria-labelledby="pipeline-title">
        <div class="section-title-wrapper">
          <div class="title-with-icon">
            <Layers :size="22" class="title-icon" aria-hidden="true" />
            <h2 id="pipeline-title" class="demo-section-title">
              Fluxo de Acolhimento e Acompanhamento
            </h2>
          </div>
          <span class="demo-pill-tag">Categorias genéricas sem identificação</span>
        </div>

        <div class="pipeline-grid">
          <div
            v-for="(cat, idx) in DEMO_STATUS_CATEGORIES"
            :key="cat.status"
            class="card-base pipeline-card"
          >
            <div class="pipeline-header">
              <span class="pipeline-step-badge">Fase {{ idx + 1 }}</span>
              <span class="pipeline-count-pill">{{ cat.count }}</span>
            </div>
            <h3 class="pipeline-status-name">{{ cat.status }}</h3>
            <p class="pipeline-desc">{{ cat.description }}</p>
          </div>
        </div>
      </section>

      <!-- Section: Activities Schedule -->
      <section class="demo-section" aria-labelledby="activities-title">
        <div class="section-title-wrapper">
          <div class="title-with-icon">
            <Calendar :size="22" class="title-icon" aria-hidden="true" />
            <h2 id="activities-title" class="demo-section-title">
              Atividades da Semana (Exemplo Fictício)
            </h2>
          </div>

          <!-- Interactive Filters -->
          <div class="filters-bar" role="search" aria-label="Filtrar atividades da demonstração">
            <div class="filter-group">
              <label for="filter-status" class="filter-label">Estado:</label>
              <select
                id="filter-status"
                v-model="selectedStatus"
                class="filter-select"
              >
                <option value="Todos">Todos os estados</option>
                <option value="Agendada">Agendada</option>
                <option value="Concluída">Concluída</option>
              </select>
            </div>

            <div class="filter-group">
              <label for="filter-format" class="filter-label">Formato:</label>
              <select
                id="filter-format"
                v-model="selectedFormat"
                class="filter-select"
              >
                <option value="Todos">Todos os formatos</option>
                <option value="Grupo">Grupo</option>
                <option value="Acompanhada">Acompanhada</option>
              </select>
            </div>
          </div>
        </div>

        <!-- Activities Table / Cards -->
        <div v-if="filteredActivities.length > 0" class="activities-table-wrapper card-base">
          <table class="activities-table" aria-label="Lista de atividades demonstrativas">
            <thead>
              <tr>
                <th scope="col">Dia</th>
                <th scope="col">Atividade</th>
                <th scope="col">Formato</th>
                <th scope="col">Estado</th>
                <th scope="col">Enquadramento</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="act in filteredActivities" :key="act.id">
                <td class="col-weekday">
                  <strong>{{ act.weekday }}</strong>
                </td>
                <td class="col-title">
                  <span class="act-name">{{ act.title }}</span>
                </td>
                <td class="col-format">
                  <span :class="['badge-pill-format', getFormatBadgeClass(act.format)]">
                    <Users v-if="act.format === 'Grupo'" :size="14" aria-hidden="true" />
                    <Sparkles v-else :size="14" aria-hidden="true" />
                    <span>{{ act.format }}</span>
                  </span>
                </td>
                <td class="col-status">
                  <span :class="['badge-pill-status', getStatusBadgeClass(act.status)]">
                    <CheckCircle v-if="act.status === 'Concluída'" :size="14" aria-hidden="true" />
                    <Clock v-else :size="14" aria-hidden="true" />
                    <span>{{ act.status }}</span>
                  </span>
                </td>
                <td class="col-notes">
                  <span class="act-notes">{{ act.notes }}</span>
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <EmptyState
          v-else
          title="Nenhuma atividade encontrada"
          description="Nenhuma atividade fictícia coincide com os filtros selecionados. Tente repor os filtros em 'Todos'."
        />
      </section>

      <!-- Safety Rules reminder for the demo -->
      <section class="demo-rules-callout">
        <div class="callout-card">
          <div class="callout-icon-col" aria-hidden="true">
            <Info :size="24" />
          </div>
          <div class="callout-text-col">
            <h3 class="callout-heading">Regras de Salvaguarda na Apresentação ao Júri</h3>
            <p class="callout-body">
              Conforme definido no documento de arquitetura e segurança do EntreNós, esta área foi construída sem base de dados,
              sem formulários de submissão e sem exposição de qualquer contacto ou dado pessoal. O seu único propósito
              é demonstrar a viabilidade e a simplicidade de organização do projeto.
            </p>
          </div>
        </div>
      </section>
    </div>
  </div>
</template>

<style scoped>
.demo-page {
  padding: 3rem 0 4rem 0;
  background-color: var(--color-bg);
}

.demo-header {
  margin-bottom: 2.75rem;
}

.demo-main-title {
  font-size: clamp(2rem, 3.5vw, 2.75rem);
  font-weight: 800;
  color: var(--color-primary-dark);
  margin-top: 0.85rem;
  margin-bottom: 0.75rem;
  line-height: 1.2;
}

.demo-main-lead {
  font-size: 1.1rem;
  color: var(--color-text-muted);
  max-width: 840px;
  line-height: 1.6;
  margin-bottom: 0;
}

.demo-section {
  margin-bottom: 3.5rem;
}

.section-title-wrapper {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  margin-bottom: 1.5rem;
}

.title-with-icon {
  display: flex;
  align-items: center;
  gap: 0.75rem;
}

.title-icon {
  color: var(--color-accent);
}

.demo-section-title {
  font-size: 1.45rem;
  font-weight: 800;
  color: var(--color-primary-dark);
  margin: 0;
}

.demo-pill-tag {
  font-size: 0.8125rem;
  font-weight: 600;
  color: var(--color-text-light);
  background-color: var(--color-surface);
  border: 1px solid var(--color-border);
  padding: 0.25rem 0.75rem;
  border-radius: var(--radius-full);
}

/* Metrics Grid */
.metrics-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 1.25rem;
}

@media (min-width: 640px) {
  .metrics-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (min-width: 1024px) {
  .metrics-grid {
    grid-template-columns: repeat(3, 1fr);
  }
}

.demo-metric-card {
  display: flex;
  flex-direction: column;
}

.metric-header-row {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 0.5rem;
  margin-bottom: 0.75rem;
}

.metric-title {
  font-size: 0.95rem;
  font-weight: 700;
  color: var(--color-primary-dark);
}

.metric-target-info {
  font-size: 0.8125rem;
  color: var(--color-text-light);
}

.metric-number-display {
  display: flex;
  align-items: baseline;
  gap: 0.35rem;
  margin-bottom: 0.75rem;
}

.current-value {
  font-family: var(--font-display);
  font-size: 2.2rem;
  font-weight: 800;
  color: var(--color-primary);
  line-height: 1;
}

.target-value {
  font-size: 1.15rem;
  color: var(--color-text-light);
  font-weight: 600;
}

.progress-track {
  width: 100%;
  height: 8px;
  background-color: var(--color-surface-subtle);
  border-radius: var(--radius-full);
  overflow: hidden;
  margin-bottom: 0.75rem;
}

.progress-fill {
  height: 100%;
  background: linear-gradient(90deg, var(--color-primary-light), var(--color-accent));
  border-radius: var(--radius-full);
  transition: width 0.4s ease;
}

.metric-footer-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  font-size: 0.8125rem;
}

.metric-pct {
  color: var(--color-text-muted);
  font-weight: 600;
}

.target-badge {
  display: inline-flex;
  align-items: center;
  gap: 0.25rem;
  color: var(--color-success);
  font-weight: 700;
}

/* Pipeline Grid */
.pipeline-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 1rem;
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
  display: flex;
  flex-direction: column;
  padding: 1.25rem;
  border-top: 3px solid var(--color-primary);
}

.pipeline-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 0.75rem;
}

.pipeline-step-badge {
  font-size: 0.75rem;
  font-weight: 700;
  color: var(--color-primary);
  text-transform: uppercase;
  letter-spacing: 0.04em;
}

.pipeline-count-pill {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 26px;
  height: 26px;
  border-radius: 50%;
  background-color: var(--color-accent-subtle);
  color: var(--color-accent-dark);
  font-size: 0.85rem;
  font-weight: 800;
}

.pipeline-status-name {
  font-size: 1rem;
  font-weight: 700;
  color: var(--color-primary-dark);
  margin-bottom: 0.5rem;
  line-height: 1.3;
}

.pipeline-desc {
  font-size: 0.85rem;
  color: var(--color-text-muted);
  line-height: 1.45;
  margin: 0;
}

/* Filter Controls */
.filters-bar {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 1.25rem;
}

.filter-group {
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.filter-label {
  font-size: 0.875rem;
  font-weight: 700;
  color: var(--color-text);
}

.filter-select {
  padding: 0.45rem 1rem;
  border-radius: var(--radius-sm);
  border: 1px solid var(--color-border);
  background-color: var(--color-surface);
  color: var(--color-text);
  font-family: inherit;
  font-size: 0.9rem;
  font-weight: 600;
  min-height: 40px;
}

.filter-select:focus-visible {
  outline: 2px solid var(--color-accent);
}

/* Activities Table */
.activities-table-wrapper {
  overflow-x: auto;
  padding: 0;
}

.activities-table {
  width: 100%;
  border-collapse: collapse;
  text-align: left;
}

.activities-table th {
  background-color: var(--color-surface-subtle);
  padding: 1rem 1.25rem;
  font-size: 0.85rem;
  font-weight: 700;
  color: var(--color-primary-dark);
  text-transform: uppercase;
  letter-spacing: 0.04em;
  border-bottom: 1px solid var(--color-border);
}

.activities-table td {
  padding: 1.15rem 1.25rem;
  border-bottom: 1px solid var(--color-border-subtle);
  font-size: 0.95rem;
  vertical-align: middle;
}

.activities-table tr:last-child td {
  border-bottom: none;
}

.activities-table tr:hover {
  background-color: var(--color-bg);
}

.col-weekday {
  white-space: nowrap;
  color: var(--color-primary-dark);
}

.act-name {
  font-weight: 700;
  color: var(--color-text);
}

.act-notes {
  color: var(--color-text-muted);
  font-size: 0.875rem;
}

.badge-pill-format,
.badge-pill-status {
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  padding: 0.25rem 0.65rem;
  border-radius: var(--radius-full);
  font-size: 0.8125rem;
  font-weight: 700;
  white-space: nowrap;
}

.badge-group {
  background-color: var(--color-primary-subtle);
  color: var(--color-primary);
}

.badge-accompanied {
  background-color: #f6ecff;
  color: #6a1b9a;
}

.badge-scheduled {
  background-color: #fff8e1;
  color: #b78103;
}

.badge-success {
  background-color: var(--color-success-bg);
  color: var(--color-success);
}

/* Rules Callout */
.demo-rules-callout {
  margin-top: 1rem;
}

.callout-card {
  display: flex;
  align-items: flex-start;
  gap: 1.25rem;
  background-color: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  padding: 1.5rem 1.75rem;
}

.callout-icon-col {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 44px;
  height: 44px;
  border-radius: var(--radius-sm);
  background-color: var(--color-primary-subtle);
  color: var(--color-primary);
  flex-shrink: 0;
}

.callout-text-col {
  flex: 1;
}

.callout-heading {
  font-size: 1.1rem;
  font-weight: 700;
  color: var(--color-primary-dark);
  margin-bottom: 0.35rem;
}

.callout-body {
  font-size: 0.95rem;
  color: var(--color-text-muted);
  line-height: 1.55;
  margin: 0;
}
</style>
