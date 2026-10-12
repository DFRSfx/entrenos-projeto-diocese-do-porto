<script setup lang="ts">
import { ref, computed } from 'vue'
import DemoDisclaimer from '@/components/DemoDisclaimer.vue'
import EmptyState from '@/components/EmptyState.vue'
import {
  DEMO_METRICS,
  DEMO_ACTIVITIES
} from '@/data/demoData'
import type { DemoActivity } from '@/types'
import {
  Calendar,
  Users,
  CheckCircle,
  Clock,
  Filter,
  BarChart3,
  HeartHandshake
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
</script>

<template>
  <div class="demo-page">
    <div class="container">
      <!-- Aviso de Protótipo e RGPD -->
      <DemoDisclaimer />

      <!-- Cabeçalho da Área de Demonstração -->
      <div class="demo-header">
        <span class="badge-clean">Painel de Demonstração do Piloto</span>
        <h1 class="demo-title">
          Registo de Atividades e Acompanhamento
        </h1>
        <p class="demo-desc">
          Este painel exemplifica como a coordenação paroquial de Sermonde poderá acompanhar as visitas,
          as sessões no centro comunitário e a participação das duplas de voluntários durante o piloto de 3 meses.
        </p>
      </div>

      <!-- Resumo Numérico do Piloto -->
      <div class="stats-grid">
        <div v-for="item in DEMO_METRICS" :key="item.label" class="card-clean stat-card">
          <span class="stat-number">{{ item.value }}</span>
          <span class="stat-label">{{ item.label }}</span>
        </div>
      </div>

      <!-- Barra de Filtros Limpa -->
      <div class="card-clean filters-card">
        <div class="filter-group">
          <label class="filter-label">Estado da Atividade:</label>
          <div class="filter-buttons">
            <button
              type="button"
              class="filter-btn"
              :class="{ active: selectedStatus === 'Todos' }"
              @click="selectedStatus = 'Todos'"
            >
              Todas
            </button>
            <button
              type="button"
              class="filter-btn"
              :class="{ active: selectedStatus === 'Agendada' }"
              @click="selectedStatus = 'Agendada'"
            >
              Agendadas
            </button>
            <button
              type="button"
              class="filter-btn"
              :class="{ active: selectedStatus === 'Concluída' }"
              @click="selectedStatus = 'Concluída'"
            >
              Concluídas
            </button>
          </div>
        </div>

        <div class="filter-group">
          <label class="filter-label">Formato:</label>
          <div class="filter-buttons">
            <button
              type="button"
              class="filter-btn"
              :class="{ active: selectedFormat === 'Todos' }"
              @click="selectedFormat = 'Todos'"
            >
              Todos os formatos
            </button>
            <button
              type="button"
              class="filter-btn"
              :class="{ active: selectedFormat === 'Acompanhada' }"
              @click="selectedFormat = 'Acompanhada'"
            >
              Visita em Dupla
            </button>
            <button
              type="button"
              class="filter-btn"
              :class="{ active: selectedFormat === 'Grupo' }"
              @click="selectedFormat = 'Grupo'"
            >
              Sessão em Grupo
            </button>
          </div>
        </div>
      </div>

      <!-- Lista de Atividades Simuladas -->
      <div class="activities-wrapper">
        <div v-if="filteredActivities.length > 0" class="activities-list">
          <div
            v-for="act in filteredActivities"
            :key="act.id"
            class="card-clean activity-item-card"
          >
            <div class="item-main">
              <div class="item-tags">
                <span
                  class="status-pill"
                  :class="act.status === 'Concluída' ? 'status-done' : 'status-pending'"
                >
                  {{ act.status }}
                </span>
                <span class="format-pill">
                  {{ act.format === 'Acompanhada' ? 'Visita em Dupla' : 'Sessão em Grupo' }}
                </span>
                <span class="type-pill">{{ act.type }}</span>
              </div>

              <h3 class="item-title">{{ act.title }}</h3>
              <p class="item-desc">{{ act.description }}</p>

              <div class="item-details">
                <div class="detail-inline">
                  <Calendar :size="15" class="icon-inline" aria-hidden="true" />
                  <span>{{ act.date }}</span>
                </div>
                <div class="detail-inline">
                  <Users :size="15" class="icon-inline" aria-hidden="true" />
                  <span>Voluntários: {{ act.volunteers.join(', ') }}</span>
                </div>
                <div class="detail-inline">
                  <HeartHandshake :size="15" class="icon-inline" aria-hidden="true" />
                  <span>Beneficiário: {{ act.beneficiary }}</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <EmptyState
          v-else
          title="Nenhuma atividade encontrada"
          message="Não existem atividades simuladas com os filtros selecionados. Tenta selecionar 'Todas'."
        />
      </div>
    </div>
  </div>
</template>

<style scoped>
.demo-page {
  padding: 3rem 0 5rem 0;
  background-color: var(--color-bg-alt);
}

.demo-header {
  margin-bottom: 2rem;
  text-align: left;
}

.demo-title {
  margin-top: 0.5rem;
  margin-bottom: 0.5rem;
  font-size: clamp(1.75rem, 3vw, 2.35rem);
}

.demo-desc {
  font-size: 1.05rem;
  color: var(--color-text-muted);
  max-width: 800px;
  line-height: 1.6;
  margin: 0;
}

/* Indicadores */
.stats-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 1rem;
  margin-bottom: 2rem;
}

@media (min-width: 768px) {
  .stats-grid {
    grid-template-columns: repeat(4, 1fr);
  }
}

.stat-card {
  display: flex;
  flex-direction: column;
  padding: 1.25rem;
}

.stat-number {
  font-size: 2rem;
  font-weight: 800;
  color: var(--color-brand);
  line-height: 1.1;
  margin-bottom: 0.25rem;
}

.stat-label {
  font-size: 0.875rem;
  color: var(--color-text-muted);
  font-weight: 600;
}

/* Filtros */
.filters-card {
  display: flex;
  flex-direction: column;
  gap: 1.25rem;
  padding: 1.5rem;
  margin-bottom: 2rem;
}

@media (min-width: 768px) {
  .filters-card {
    flex-direction: row;
    align-items: center;
    justify-content: space-between;
  }
}

.filter-group {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  align-items: flex-start;
}

.filter-label {
  font-size: 0.8125rem;
  font-weight: 700;
  text-transform: uppercase;
  color: var(--color-text-muted);
}

.filter-buttons {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
}

.filter-btn {
  background-color: var(--color-bg);
  border: 1px solid var(--color-border);
  color: var(--color-text);
  padding: 0.4rem 0.85rem;
  border-radius: var(--radius-sm);
  font-size: 0.875rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.15s ease;
}

.filter-btn:hover {
  border-color: var(--color-brand);
}

.filter-btn.active {
  background-color: var(--color-brand);
  color: #ffffff;
  border-color: var(--color-brand);
}

/* Lista de Atividades */
.activities-list {
  display: flex;
  flex-direction: column;
  gap: 1.25rem;
}

.activity-item-card {
  padding: 1.75rem;
  display: flex;
  flex-direction: column;
}

.item-tags {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.5rem;
  margin-bottom: 0.75rem;
}

.status-pill {
  font-size: 0.75rem;
  font-weight: 700;
  padding: 0.2rem 0.55rem;
  border-radius: var(--radius-sm);
}

.status-done {
  background-color: #f0fdf4;
  color: #15803d;
  border: 1px solid #bbf7d0;
}

.status-pending {
  background-color: #eff6ff;
  color: #1d4ed8;
  border: 1px solid #bfdbfe;
}

.format-pill,
.type-pill {
  font-size: 0.75rem;
  font-weight: 600;
  color: var(--color-text-muted);
  background-color: var(--color-bg-alt);
  border: 1px solid var(--color-border);
  padding: 0.2rem 0.5rem;
  border-radius: var(--radius-sm);
}

.item-title {
  font-size: 1.2rem;
  color: var(--color-text);
  margin-bottom: 0.5rem;
}

.item-desc {
  font-size: 0.95rem;
  color: var(--color-text-muted);
  line-height: 1.6;
  margin-bottom: 1.25rem;
}

.item-details {
  display: flex;
  flex-wrap: wrap;
  gap: 1.25rem;
  padding-top: 1rem;
  border-top: 1px solid var(--color-border);
  font-size: 0.875rem;
  color: var(--color-text-muted);
}

.detail-inline {
  display: flex;
  align-items: center;
  gap: 0.45rem;
}

.icon-inline {
  color: var(--color-brand);
  flex-shrink: 0;
}
</style>
