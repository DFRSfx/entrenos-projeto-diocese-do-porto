<script setup lang="ts">
import { RouterLink } from 'vue-router'
import SectionTitle from '@/components/SectionTitle.vue'
import {
  Users,
  ShieldAlert,
  Lock,
  ArrowRight,
  CheckCircle2,
  AlertTriangle
} from '@lucide/vue'

const youthProtections = [
  'Jovens menores de 18 anos nunca realizam visitas isoladas: vão sempre em duplas ou acompanhados por um animador.',
  'Autorização escrita obrigatória de pais ou encarregados de educação para todos os voluntários menores.',
  'Ponto de encontro e registo de presença antes e depois de cada ronda de apoio no centro paroquial.'
]

const familyGuarantees = [
  'Proibição estrita: os voluntários nunca lidam com dinheiro físico, cartões bancários nem pagamentos de compras.',
  'Sem administração de medicação: qualquer questão clínica ou de saúde é encaminhada de imediato para a família ou SNS 24.',
  'Privacidade e confidencialidade absolutas no respeito pela intimidade de cada lar e morador.'
]
</script>

<template>
  <section class="safety-section" aria-labelledby="safety-heading">
    <div class="container">
      <SectionTitle
        id="safety-heading"
        kicker="Salvaguarda & Confiança"
        title="Protocolo rigoroso de segurança para voluntários e famílias"
        subtitle="Regras claras e públicas que garantem a integridade de quem ajuda e a tranquilidade absoluta de quem é ajudado."
      />

      <!-- Protocolo em 2 Grandes Pilares Institucionais -->
      <div class="protocol-grid">
        <!-- Pilar 1: Salvaguarda dos Jovens Menores -->
        <article class="protocol-column youth-column">
          <div class="column-header">
            <div class="column-icon-box" aria-hidden="true">
              <Users :size="22" />
            </div>
            <div>
              <h3 class="column-title">Proteção dos Jovens Voluntários</h3>
              <span class="column-subtitle">Salvaguarda e acompanhamento paroquial</span>
            </div>
          </div>

          <ul class="protocol-list">
            <li v-for="item in youthProtections" :key="item" class="protocol-item">
              <CheckCircle2 :size="18" class="protocol-check" aria-hidden="true" />
              <span>{{ item }}</span>
            </li>
          </ul>
        </article>

        <!-- Pilar 2: Tranquilidade dos Seniores e Famílias -->
        <article class="protocol-column family-column">
          <div class="column-header">
            <div class="column-icon-box" aria-hidden="true">
              <ShieldAlert :size="22" />
            </div>
            <div>
              <h3 class="column-title">Garantias para as Famílias</h3>
              <span class="column-subtitle">Limites de atuação e respeito pelo lar</span>
            </div>
          </div>

          <ul class="protocol-list">
            <li v-for="item in familyGuarantees" :key="item" class="protocol-item">
              <CheckCircle2 :size="18" class="protocol-check" aria-hidden="true" />
              <span>{{ item }}</span>
            </li>
          </ul>
        </article>
      </div>

      <!-- Barra de Acesso ao Regulamento Completo -->
      <div class="safety-banner-bar">
        <div class="banner-notice">
          <AlertTriangle :size="18" class="notice-icon" aria-hidden="true" />
          <span>Qualquer dúvida sobre as visitas pode ser esclarecida diretamente com a coordenação paroquial.</span>
        </div>

        <RouterLink to="/seguranca" class="btn btn-secondary safety-link-btn">
          <span>Ver Regulamento e Termo de Consentimento</span>
          <ArrowRight :size="15" aria-hidden="true" />
        </RouterLink>
      </div>
    </div>
  </section>
</template>

<style scoped>
.safety-section {
  padding: 6.5rem 0;
  background-color: var(--color-bg-alt);
  border-bottom: 1px solid var(--color-border);
}

.protocol-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 2rem;
  margin-bottom: 2.5rem;
}

@media (min-width: 860px) {
  .protocol-grid {
    grid-template-columns: 1fr 1fr;
    gap: 2.5rem;
  }
}

.protocol-column {
  background-color: #ffffff;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-lg);
  padding: 2.75rem 2.25rem;
  box-shadow: var(--shadow-subtle);
}

.youth-column {
  border-top: 4px solid var(--color-brand);
}

.family-column {
  border-top: 4px solid #0f766e; /* Tom esmeralda sóbrio para segurança familiar */
}

.column-header {
  display: flex;
  align-items: center;
  gap: 1rem;
  margin-bottom: 1.75rem;
  padding-bottom: 1.25rem;
  border-bottom: 1px solid var(--color-border);
}

.column-icon-box {
  width: 44px;
  height: 44px;
  border-radius: var(--radius-md);
  background-color: var(--color-brand-subtle);
  border: 1px solid var(--color-brand-border);
  color: var(--color-brand);
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.family-column .column-icon-box {
  background-color: #f0fdfa;
  border-color: #ccfbf1;
  color: #0f766e;
}

.column-title {
  font-size: 1.15rem;
  font-weight: 700;
  color: var(--color-text);
  margin: 0;
  line-height: 1.25;
}

.column-subtitle {
  font-size: 0.775rem;
  color: var(--color-text-muted);
}

.protocol-list {
  list-style: none;
  padding: 0;
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.protocol-item {
  display: flex;
  align-items: flex-start;
  gap: 0.75rem;
  font-size: 0.925rem;
  color: var(--color-text);
  line-height: 1.6;
}

.protocol-check {
  color: var(--color-brand);
  flex-shrink: 0;
  margin-top: 0.2rem;
}

.family-column .protocol-check {
  color: #0f766e;
}

/* Barra de Acesso */
.safety-banner-bar {
  background-color: #ffffff;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-lg);
  padding: 1.5rem 2rem;
  display: flex;
  flex-direction: column;
  gap: 1.25rem;
  align-items: flex-start;
}

@media (min-width: 860px) {
  .safety-banner-bar {
    flex-direction: row;
    align-items: center;
    justify-content: space-between;
  }
}

.banner-notice {
  display: flex;
  align-items: center;
  gap: 0.65rem;
  font-size: 0.885rem;
  color: var(--color-text-muted);
}

.notice-icon {
  color: #b45309;
  flex-shrink: 0;
}

.safety-link-btn {
  font-size: 0.885rem;
  white-space: nowrap;
}
</style>
