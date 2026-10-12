<script setup lang="ts">
import SectionTitle from '@/components/SectionTitle.vue'
import {
  Smartphone,
  HeartHandshake,
  CheckCircle2,
  AlertCircle
} from '@lucide/vue'
</script>

<template>
  <section class="problem-section" aria-labelledby="problem-heading">
    <div class="container">
      <SectionTitle
        id="problem-heading"
        kicker="Diagnóstico Social da Freguesia"
        title="O desafio do isolamento e o valor da vizinhança"
        subtitle="Na freguesia de Sermonde, muitas pessoas mais velhas enfrentam semanas inteiras sem uma conversa amiga ou apoio para resolver pequenas tarefas quotidianas."
      />

      <!-- Layout Assimétrico Editorial: Bloco Principal Amplo + Painéis de Contraste -->
      <div class="problem-layout">
        <!-- Bloco Principal em Destaque (Narrativa e Realidade Local) -->
        <article class="primary-focus-card">
          <div class="focus-badge">
            <AlertCircle :size="15" aria-hidden="true" />
            <span>Realidade em Sermonde</span>
          </div>

          <h3 class="focus-title">
            "A solidão não se vê da rua, mas sente-se dentro de portas."
          </h3>

          <p class="focus-lead">
            O envelhecimento demográfico e a saída de familiares para trabalhar longe deixam dezenas de lares na freguesia sem rotinas de contacto regular. A perda de mobilidade transforma a casa num espaço de silêncio involuntário.
          </p>

          <div class="focus-divider"></div>

          <div class="focus-metrics-row">
            <div class="focus-metric-item">
              <span class="focus-metric-num">1 em cada 4</span>
              <span class="focus-metric-label">Idosos na região vive só ou sem apoio próximo diário</span>
            </div>
            <div class="focus-metric-item">
              <span class="focus-metric-num">2 Horas</span>
              <span class="focus-metric-label">De visita semanal bastam para restabelecer a ligação afetiva</span>
            </div>
          </div>
        </article>

        <!-- Coluna Secundária: 2 Painéis com Estrutura Diferenciada -->
        <div class="secondary-column">
          <!-- Painel 1: Exclusão Digital e Burocrática -->
          <article class="panel-card panel-tech">
            <div class="panel-header">
              <div class="panel-icon-box" aria-hidden="true">
                <Smartphone :size="20" />
              </div>
              <h4 class="panel-title">A Barreira Digital nos Serviços Básicos</h4>
            </div>
            <p class="panel-desc">
              Desde a marcação de consultas até às videochamadas para ver netos emigrados, o avanço digital exclui quem não tem quem explique passo a passo com calma.
            </p>
            <ul class="panel-points">
              <li>
                <CheckCircle2 :size="14" class="point-icon" aria-hidden="true" />
                <span>Medo de mexer no telemóvel e "estragar alguma coisa"</span>
              </li>
              <li>
                <CheckCircle2 :size="14" class="point-icon" aria-hidden="true" />
                <span>Necessidade de apoio paciente, sem pressas nem termos técnicos</span>
              </li>
            </ul>
          </article>

          <!-- Painel 2: A Resposta Viva do Grupo de Jovens -->
          <article class="panel-card panel-youth">
            <div class="panel-header">
              <div class="panel-icon-box" aria-hidden="true">
                <HeartHandshake :size="20" />
              </div>
              <h4 class="panel-title">A Resposta Viva do Grupo de Jovens</h4>
            </div>
            <p class="panel-desc">
              Os jovens da paróquia de Sermonde querem assumir um compromisso cívico e cristão concreto, colocando o seu tempo e paciência ao serviço dos mais velhos da freguesia.
            </p>
            <ul class="panel-points">
              <li>
                <CheckCircle2 :size="14" class="point-icon" aria-hidden="true" />
                <span>Voluntariado em duplas supervisionadas por adultos</span>
              </li>
              <li>
                <CheckCircle2 :size="14" class="point-icon" aria-hidden="true" />
                <span>Encontros semanais regulares e apoio paroquial contínuo</span>
              </li>
            </ul>
          </article>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.problem-section {
  padding: 3.5rem 0;
  background-color: var(--color-bg-alt);
  border-bottom: 1px solid var(--color-border);
}

@media (min-width: 768px) {
  .problem-section {
    padding: 6rem 0;
  }
}

/* Layout Assimétrico */
.problem-layout {
  display: grid;
  grid-template-columns: 1fr;
  gap: 1.5rem;
}

@media (min-width: 960px) {
  .problem-layout {
    grid-template-columns: 1.2fr 1fr;
    gap: 2.5rem;
    align-items: stretch;
  }
}

/* Bloco Principal em Destaque */
.primary-focus-card {
  background-color: #ffffff;
  border: 1px solid var(--color-border);
  border-left: 4px solid var(--color-brand);
  border-radius: var(--radius-lg);
  padding: 2rem 1.5rem;
  box-shadow: var(--shadow-subtle);
  display: flex;
  flex-direction: column;
  justify-content: space-between;
}

@media (min-width: 640px) {
  .primary-focus-card {
    padding: 3rem 2.5rem;
  }
}

.focus-badge {
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
  font-size: 0.75rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  color: var(--color-accent);
  background-color: var(--color-accent-subtle);
  padding: 0.3rem 0.75rem;
  border-radius: var(--radius-xs);
  margin-bottom: 1.25rem;
  align-self: flex-start;
}

.focus-title {
  font-family: var(--font-sans);
  font-size: clamp(1.35rem, 2.2vw, 1.85rem);
  font-weight: 700;
  letter-spacing: -0.02em;
  color: var(--color-text);
  line-height: 1.35;
  margin-bottom: 1rem;
}

.focus-lead {
  font-size: 0.975rem;
  color: var(--color-text-muted);
  line-height: 1.65;
  margin-bottom: 1.5rem;
}

.focus-divider {
  height: 1px;
  background-color: var(--color-border);
  margin-bottom: 1.5rem;
}

.focus-metrics-row {
  display: grid;
  grid-template-columns: 1fr;
  gap: 1.25rem;
}

@media (min-width: 540px) {
  .focus-metrics-row {
    grid-template-columns: 1fr 1fr;
    gap: 2rem;
  }
}

.focus-metric-item {
  display: flex;
  flex-direction: column;
}

.focus-metric-num {
  font-family: var(--font-sans);
  font-size: 1.85rem;
  font-weight: 800;
  letter-spacing: -0.03em;
  color: var(--color-brand);
  line-height: 1.1;
  margin-bottom: 0.25rem;
}

.focus-metric-label {
  font-size: 0.8125rem;
  color: var(--color-text-muted);
  line-height: 1.5;
}

/* Coluna Secundária */
.secondary-column {
  display: flex;
  flex-direction: column;
  gap: 1.25rem;
}

.panel-card {
  background-color: #ffffff;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-lg);
  padding: 1.5rem 1.25rem;
  box-shadow: var(--shadow-subtle);
}

@media (min-width: 640px) {
  .panel-card {
    padding: 2rem;
  }
}

.panel-header {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  margin-bottom: 0.85rem;
}

.panel-icon-box {
  width: 36px;
  height: 36px;
  border-radius: var(--radius-sm);
  background-color: var(--color-brand-subtle);
  border: 1px solid var(--color-brand-border);
  color: var(--color-brand);
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.panel-title {
  font-size: 1rem;
  font-weight: 700;
  color: var(--color-text);
  margin: 0;
  line-height: 1.3;
}

.panel-desc {
  font-size: 0.885rem;
  color: var(--color-text-muted);
  line-height: 1.6;
  margin-bottom: 1rem;
}

.panel-points {
  list-style: none;
  padding: 0;
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.panel-points li {
  display: flex;
  align-items: flex-start;
  gap: 0.55rem;
  font-size: 0.8125rem;
  color: var(--color-text);
  line-height: 1.5;
}

.point-icon {
  color: var(--color-brand);
  flex-shrink: 0;
  margin-top: 0.15rem;
}
</style>
