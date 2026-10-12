<script setup lang="ts">
import { ref, computed } from 'vue'
import DemoDisclaimer from '@/components/DemoDisclaimer.vue'
import EmptyState from '@/components/EmptyState.vue'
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
  Check,
  FileSpreadsheet,
  Building,
  ShieldCheck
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
      <!-- Disclaimer Oficial Obrigatório -->
      <DemoDisclaimer />

      <!-- Cabeçalho Institucional do Livro de Registo -->
      <div class="demo-header-card">
        <div class="card-meta-bar">
          <div class="badge-pill">Simulação de Gestão Pastoral</div>
          <span class="meta-doc-id">DOC-REF: PILOTO-SERMONDE-DEMO</span>
        </div>

        <h1 class="demo-main-title">
          Livro de registo de atividades e indicadores do piloto
        </h1>

        <p class="demo-main-lead">
          Instrumento de demonstração que reflete o funcionamento da futura ferramenta interna da
          coordenação paroquial e da entidade parceira para o planeamento, atribuição de duplas e
          acompanhamento regular dos seniores em Sermonde.
        </p>

        <div class="meta-summary-chips">
          <div class="chip-item">
            <Building :size="14" aria-hidden="true" />
            <span>Paróquia de Sermonde (São Pedro)</span>
          </div>
          <div class="chip-item">
            <ShieldCheck :size="14" aria-hidden="true" />
            <span>Validação por Adulto de Referência</span>
          </div>
          <div class="chip-item">
            <Users :size="14" aria-hidden="true" />
            <span>Voluntariado em Duplas de Jovens</span>
          </div>
        </div>
      </div>

      <!-- Secção 1: Indicadores Quantitativos de Execução -->
      <section class="demo-section" aria-labelledby="metrics-summary-title">
        <div class="section-title-wrapper">
          <div class="title-with-icon">
            <BarChart3 :size="20" class="title-icon" aria-hidden="true" />
            <h2 id="metrics-summary-title" class="demo-section-title">
              Quadro de Indicadores de Execução (3 Meses)
            </h2>
          </div>
          <span class="demo-status-tag">Simulação Proporcional</span>
        </div>

        <div class="metrics-grid">
          <div
            v-for="item in DEMO_METRICS"
            :key="item.label"
            class="demo-metric-card"
          >
            <div class="metric-header-row">
              <span class="metric-title">{{ item.label }}</span>
              <span class="metric-target-info">
                {{ item.current }} de {{ item.target }} {{ item.unit }}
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
                {{ Math.min(100, Math.round((item.current / item.target) * 100)) }}% da meta do piloto
              </span>
              <span v-if="item.current >= item.target" class="target-badge">
                <Check :size="12" aria-hidden="true" /> Cumprida
              </span>
            </div>
          </div>
        </div>
      </section>

      <!-- Secção 2: Circuito Protocolar de Acolhimento -->
      <section class="demo-section" aria-labelledby="pipeline-summary-title">
        <div class="section-title-wrapper">
          <div class="title-with-icon">
            <Layers :size="20" class="title-icon" aria-hidden="true" />
            <h2 id="pipeline-summary-title" class="demo-section-title">
              Circuito de Acolhimento e Acompanhamento
            </h2>
          </div>
          <span class="demo-status-tag">Fluxo de Salvaguarda</span>
        </div>

        <p class="pipeline-description">
          Categorias genéricas e protocoladas que estruturam o percurso de cada situação,
          desde a sinalização comunitária até à consolidação dos vínculos intergeracionais.
        </p>

        <div class="pipeline-grid">
          <div
            v-for="(cat, index) in DEMO_STATUS_CATEGORIES"
            :key="cat.name"
            class="pipeline-card"
          >
            <div class="pipeline-step-badge">Fase 0{{ index + 1 }}</div>
            <h3 class="pipeline-card-title">{{ cat.name }}</h3>
            <p class="pipeline-card-desc">{{ cat.description }}</p>
          </div>
        </div>
      </section>

      <!-- Secção 3: Registo Operacional de Atividades -->
      <section class="demo-section" aria-labelledby="activities-summary-title">
        <div class="section-title-wrapper">
          <div class="title-with-icon">
            <Calendar :size="20" class="title-icon" aria-hidden="true" />
            <h2 id="activities-summary-title" class="demo-section-title">
              Registo de Atividades Comunitárias
            </h2>
          </div>
          <span class="demo-status-tag">Grelha de Campo</span>
        </div>

        <!-- Filtros Institucionais Sóbrios -->
        <div class="filters-panel">
          <div class="filter-header">
            <Filter :size="15" aria-hidden="true" />
            <span class="filter-title">Critérios de Consulta:</span>
          </div>

          <div class="filter-controls-group">
            <div class="filter-control">
              <label for="status-filter" class="filter-label">Estado da Ação:</label>
              <select id="status-filter" v-model="selectedStatus" class="filter-select">
                <option value="Todos">Todos os estados</option>
                <option value="Agendada">Agendadas</option>
                <option value="Concluída">Concluídas</option>
              </select>
            </div>

            <div class="filter-control">
              <label for="format-filter" class="filter-label">Tipologia:</label>
              <select id="format-filter" v-model="selectedFormat" class="filter-select">
                <option value="Todos">Todas as tipologias</option>
                <option value="Grupo">Sessão em Grupo</option>
                <option value="Acompanhada">Acompanhada em Dupla</option>
              </select>
            </div>
          </div>
        </div>

        <!-- Tabela Documental (Desktop) -->
        <div v-if="filteredActivities.length > 0" class="table-container desktop-table-wrapper">
          <table class="activities-table">
            <thead>
              <tr>
                <th scope="col">Código</th>
                <th scope="col">Atividade / Finalidade</th>
                <th scope="col">Data & Horário</th>
                <th scope="col">Tipologia</th>
                <th scope="col">Equipa / Voluntários</th>
                <th scope="col">Estado</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="act in filteredActivities" :key="act.id">
                <td class="col-id">{{ act.id }}</td>
                <td class="col-desc">
                  <span class="act-title">{{ act.title }}</span>
                  <span class="act-location">{{ act.location }}</span>
                </td>
                <td class="col-date">
                  <div class="date-row">
                    <Calendar :size="13" aria-hidden="true" />
                    <span>{{ act.date }}</span>
                  </div>
                  <div class="time-row">
                    <Clock :size="13" aria-hidden="true" />
                    <span>{{ act.time }}</span>
                  </div>
                </td>
                <td class="col-format">
                  <span class="badge-format" :class="act.format === 'Grupo' ? 'fmt-grupo' : 'fmt-dupla'">
                    {{ act.format }}
                  </span>
                </td>
                <td class="col-volunteers">
                  <div class="volunteers-row">
                    <Users :size="13" aria-hidden="true" />
                    <span>{{ act.volunteers }} voluntários</span>
                  </div>
                  <span class="beneficiaries-note">{{ act.seniors }} pessoa(s)</span>
                </td>
                <td class="col-status">
                  <span
                    class="badge-status"
                    :class="act.status === 'Concluída' ? 'st-done' : 'st-sched'"
                  >
                    <component
                      :is="act.status === 'Concluída' ? CheckCircle : Clock"
                      :size="12"
                      aria-hidden="true"
                    />
                    <span>{{ act.status }}</span>
                  </span>
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <!-- Cartões de Atividade (Mobile) -->
        <div v-if="filteredActivities.length > 0" class="mobile-cards-list">
          <article
            v-for="act in filteredActivities"
            :key="act.id"
            class="activity-mobile-card"
          >
            <div class="mobile-card-top">
              <span class="mobile-card-id">{{ act.id }}</span>
              <span
                class="badge-status"
                :class="act.status === 'Concluída' ? 'st-done' : 'st-sched'"
              >
                {{ act.status }}
              </span>
            </div>

            <h3 class="mobile-card-title">{{ act.title }}</h3>
            <p class="mobile-card-location">{{ act.location }}</p>

            <div class="mobile-card-details">
              <div class="detail-row">
                <Calendar :size="14" aria-hidden="true" />
                <span>{{ act.date }} às {{ act.time }}</span>
              </div>
              <div class="detail-row">
                <Users :size="14" aria-hidden="true" />
                <span>{{ act.volunteers }} jovens · {{ act.seniors }} pessoa(s) idosa(s)</span>
              </div>
            </div>

            <div class="mobile-card-foot">
              <span class="badge-format" :class="act.format === 'Grupo' ? 'fmt-grupo' : 'fmt-dupla'">
                Formato: {{ act.format }}
              </span>
            </div>
          </article>
        </div>

        <!-- Estado Vazio -->
        <EmptyState
          v-else
          title="Nenhuma atividade encontrada"
          description="Não existem registos de simulação para os filtros selecionados. Altere os critérios de pesquisa acima."
        />
      </section>

      <!-- Nota de Salvaguarda no Rodapé da Demo -->
      <div class="demo-footer-boundary">
        <Info :size="18" class="boundary-icon" aria-hidden="true" />
        <p class="boundary-text">
          <strong>Salvaguarda Ética:</strong> Esta grelha é integralmente fictícia e não contém dados
          de munícipes reais de Sermonde. O projeto EntreNós não recolhe registos de saúde, não efetua transações
          e opera sempre em consonância com as orientações diocesanas de proteção e salvaguarda de pessoas vulneráveis.
        </p>
      </div>
    </div>
  </div>
</template>

<style scoped>
.demo-page {
  padding: 3rem 0 5rem 0;
}

/* Cabeçalho do Livro de Registo */
.demo-header-card {
  background-color: #ffffff;
  border: 1px solid var(--color-border);
  border-top: 4px solid var(--color-primary);
  border-radius: var(--radius-xs);
  padding: 2.5rem 2rem;
  margin-bottom: 2.75rem;
  box-shadow: var(--shadow-sm);
}

.card-meta-bar {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 0.75rem;
  margin-bottom: 1.25rem;
}

.meta-doc-id {
  font-family: var(--font-sans);
  font-size: 0.75rem;
  font-weight: 700;
  color: var(--color-text-light);
  letter-spacing: 0.06em;
}

.demo-main-title {
  font-family: var(--font-serif);
  font-size: clamp(1.85rem, 3.2vw, 2.5rem);
  font-weight: 600;
  color: var(--color-primary-dark);
  line-height: 1.25;
  margin-bottom: 1rem;
}

.demo-main-lead {
  font-size: 1.05rem;
  color: var(--color-text-muted);
  line-height: 1.68;
  max-width: 860px;
  margin-bottom: 1.75rem;
}

.meta-summary-chips {
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
  padding-top: 1.25rem;
  border-top: 1px solid var(--color-border-subtle);
}

.chip-item {
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
  background-color: var(--color-bg);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-xs);
  padding: 0.35rem 0.75rem;
  font-family: var(--font-sans);
  font-size: 0.8125rem;
  font-weight: 600;
  color: var(--color-text);
}

/* Secções Comuns */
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
  padding-bottom: 0.75rem;
  border-bottom: 1px solid var(--color-border);
}

.title-with-icon {
  display: flex;
  align-items: center;
  gap: 0.65rem;
}

.title-icon {
  color: var(--color-primary);
}

.demo-section-title {
  font-family: var(--font-serif);
  font-size: 1.45rem;
  font-weight: 600;
  color: var(--color-primary-dark);
  margin: 0;
}

.demo-status-tag {
  font-family: var(--font-sans);
  font-size: 0.75rem;
  font-weight: 700;
  color: var(--color-accent);
  background-color: var(--color-accent-subtle);
  border: 1px solid var(--color-accent-border);
  padding: 0.2rem 0.65rem;
  border-radius: var(--radius-xs);
  text-transform: uppercase;
  letter-spacing: 0.05em;
}

/* Indicadores */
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
  background-color: #ffffff;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-xs);
  padding: 1.5rem 1.4rem;
  display: flex;
  flex-direction: column;
}

.metric-header-row {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  gap: 0.5rem;
  margin-bottom: 0.75rem;
}

.metric-title {
  font-family: var(--font-sans);
  font-size: 0.9rem;
  font-weight: 700;
  color: var(--color-primary-dark);
}

.metric-target-info {
  font-family: var(--font-sans);
  font-size: 0.78rem;
  color: var(--color-text-light);
}

.metric-number-display {
  display: flex;
  align-items: baseline;
  gap: 0.4rem;
  margin-bottom: 0.85rem;
}

.current-value {
  font-family: var(--font-serif);
  font-size: 2.2rem;
  font-weight: 700;
  color: var(--color-primary-dark);
  line-height: 1;
}

.target-value {
  font-size: 1rem;
  color: var(--color-text-light);
}

.progress-track {
  width: 100%;
  height: 6px;
  background-color: var(--color-bg);
  border: 1px solid var(--color-border);
  border-radius: 3px;
  overflow: hidden;
  margin-bottom: 0.75rem;
}

.progress-fill {
  height: 100%;
  background-color: var(--color-primary);
  border-radius: 2px;
}

.metric-footer-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-family: var(--font-sans);
  font-size: 0.75rem;
}

.metric-pct {
  color: var(--color-text-light);
  font-weight: 600;
}

.target-badge {
  display: inline-flex;
  align-items: center;
  gap: 0.25rem;
  color: var(--color-success);
  font-weight: 700;
}

/* Pipeline */
.pipeline-description {
  font-size: 0.95rem;
  color: var(--color-text-muted);
  margin-bottom: 1.5rem;
  line-height: 1.6;
}

.pipeline-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 1.25rem;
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
  border: 1px solid var(--color-border);
  border-top: 3px solid var(--color-primary);
  border-radius: var(--radius-xs);
  padding: 1.35rem 1.15rem;
  display: flex;
  flex-direction: column;
}

.pipeline-step-badge {
  font-family: var(--font-sans);
  font-size: 0.72rem;
  font-weight: 800;
  color: var(--color-primary);
  text-transform: uppercase;
  letter-spacing: 0.05em;
  margin-bottom: 0.65rem;
}

.pipeline-card-title {
  font-family: var(--font-serif);
  font-size: 1.05rem;
  font-weight: 600;
  color: var(--color-primary-dark);
  margin-bottom: 0.5rem;
  line-height: 1.3;
}

.pipeline-card-desc {
  font-size: 0.825rem;
  color: var(--color-text-muted);
  line-height: 1.5;
  margin: 0;
}

/* Painel de Filtros */
.filters-panel {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 1.25rem;
  background-color: #ffffff;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-xs);
  padding: 1rem 1.25rem;
  margin-bottom: 1.5rem;
}

.filter-header {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  font-family: var(--font-sans);
  font-size: 0.8125rem;
  font-weight: 700;
  color: var(--color-primary-dark);
  text-transform: uppercase;
  letter-spacing: 0.04em;
}

.filter-controls-group {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 1.25rem;
}

.filter-control {
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.filter-label {
  font-size: 0.8125rem;
  font-weight: 600;
  color: var(--color-text-muted);
}

.filter-select {
  font-family: var(--font-sans);
  font-size: 0.85rem;
  padding: 0.4rem 0.75rem;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-xs);
  background-color: var(--color-bg);
  color: var(--color-text);
  cursor: pointer;
}

/* Tabela Documental Desktop */
.desktop-table-wrapper {
  display: none;
}

@media (min-width: 860px) {
  .desktop-table-wrapper {
    display: block;
  }
}

.table-container {
  background-color: #ffffff;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-xs);
  overflow: hidden;
  box-shadow: var(--shadow-sm);
}

.activities-table {
  width: 100%;
  border-collapse: collapse;
  text-align: left;
}

.activities-table th {
  background-color: var(--color-bg);
  padding: 0.85rem 1.15rem;
  font-family: var(--font-sans);
  font-size: 0.75rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  color: var(--color-primary-dark);
  border-bottom: 1px solid var(--color-border);
}

.activities-table td {
  padding: 1.15rem;
  border-bottom: 1px solid var(--color-border-subtle);
  font-size: 0.885rem;
  vertical-align: middle;
}

.activities-table tbody tr:last-child td {
  border-bottom: none;
}

.activities-table tbody tr:hover {
  background-color: #fdfcfb;
}

.col-id {
  font-family: var(--font-sans);
  font-size: 0.75rem;
  font-weight: 700;
  color: var(--color-text-light);
}

.act-title {
  display: block;
  font-family: var(--font-serif);
  font-size: 0.95rem;
  font-weight: 600;
  color: var(--color-primary-dark);
  margin-bottom: 0.2rem;
}

.act-location {
  display: block;
  font-size: 0.8rem;
  color: var(--color-text-light);
}

.date-row,
.time-row,
.volunteers-row {
  display: flex;
  align-items: center;
  gap: 0.35rem;
  font-size: 0.8125rem;
  color: var(--color-text);
}

.time-row,
.beneficiaries-note {
  font-size: 0.78rem;
  color: var(--color-text-light);
}

.badge-format {
  display: inline-block;
  padding: 0.2rem 0.55rem;
  border-radius: var(--radius-xs);
  font-family: var(--font-sans);
  font-size: 0.72rem;
  font-weight: 700;
  letter-spacing: 0.03em;
}

.fmt-grupo {
  background-color: var(--color-primary-subtle);
  color: var(--color-primary-dark);
  border: 1px solid #dfcce8;
}

.fmt-dupla {
  background-color: var(--color-gold-bg);
  color: var(--color-gold);
  border: 1px solid var(--color-gold-border);
}

.badge-status {
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  padding: 0.2rem 0.6rem;
  border-radius: var(--radius-xs);
  font-family: var(--font-sans);
  font-size: 0.72rem;
  font-weight: 700;
}

.st-done {
  background-color: var(--color-success-bg);
  color: var(--color-success);
  border: 1px solid var(--color-success-border);
}

.st-sched {
  background-color: var(--color-bg);
  color: var(--color-text-muted);
  border: 1px solid var(--color-border);
}

/* Cartões Mobile */
.mobile-cards-list {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

@media (min-width: 860px) {
  .mobile-cards-list {
    display: none;
  }
}

.activity-mobile-card {
  background-color: #ffffff;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-xs);
  padding: 1.25rem;
}

.mobile-card-top {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 0.65rem;
}

.mobile-card-id {
  font-family: var(--font-sans);
  font-size: 0.75rem;
  font-weight: 700;
  color: var(--color-text-light);
}

.mobile-card-title {
  font-family: var(--font-serif);
  font-size: 1.1rem;
  font-weight: 600;
  color: var(--color-primary-dark);
  margin-bottom: 0.25rem;
}

.mobile-card-location {
  font-size: 0.85rem;
  color: var(--color-text-light);
  margin-bottom: 0.85rem;
}

.mobile-card-details {
  display: flex;
  flex-direction: column;
  gap: 0.35rem;
  margin-bottom: 1rem;
  padding: 0.75rem 0;
  border-top: 1px solid var(--color-border-subtle);
  border-bottom: 1px solid var(--color-border-subtle);
}

.detail-row {
  display: flex;
  align-items: center;
  gap: 0.45rem;
  font-size: 0.85rem;
  color: var(--color-text-muted);
}

/* Rodapé de Salvaguarda */
.demo-footer-boundary {
  display: flex;
  align-items: flex-start;
  gap: 1rem;
  background-color: #ffffff;
  border: 1px solid var(--color-border);
  border-left: 3px solid var(--color-primary);
  border-radius: var(--radius-xs);
  padding: 1.25rem 1.5rem;
}

.boundary-icon {
  color: var(--color-primary);
  flex-shrink: 0;
  margin-top: 0.2rem;
}

.boundary-text {
  font-size: 0.885rem;
  color: var(--color-text-muted);
  line-height: 1.6;
  margin: 0;
}
</style>
