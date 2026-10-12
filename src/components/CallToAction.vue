<script setup lang="ts">
import { RouterLink } from 'vue-router'
import {
  ArrowRight,
  Church,
  PhoneCall,
  CheckCircle2
} from '@lucide/vue'
</script>

<template>
  <section class="cta-section" aria-labelledby="cta-heading">
    <div class="container">
      <div class="cta-banner">
        <!-- Coluna Principal (Narrativa & Ações) -->
        <div class="cta-main">
          <span class="badge-cta">Comunidade de Sermonde</span>

          <h2 id="cta-heading" class="cta-title">
            Dizer olá e escutar com carinho transforma vidas.
          </h2>

          <p class="cta-desc">
            Se és jovem e queres partilhar 1 a 2 horas por semana, ou se conheces alguém idoso que precisa de companhia e ajuda no telemóvel, junta-te a este movimento na nossa terra.
          </p>

          <div class="cta-actions">
            <RouterLink to="/participar" class="btn btn-cta-primary">
              <span>Inscrever como Voluntário</span>
              <ArrowRight :size="16" aria-hidden="true" />
            </RouterLink>

            <RouterLink to="/pedir-apoio" class="btn btn-cta-secondary">
              <PhoneCall :size="16" aria-hidden="true" />
              <span>Pedir Apoio Familiar</span>
            </RouterLink>
          </div>

          <div class="cta-trust-items">
            <span class="trust-item">
              <CheckCircle2 :size="15" aria-hidden="true" /> 100% Gratuito
            </span>
            <span class="trust-item">
              <CheckCircle2 :size="15" aria-hidden="true" /> Visitas em Dupla
            </span>
            <span class="trust-item">
              <CheckCircle2 :size="15" aria-hidden="true" /> Acompanhamento Paroquial
            </span>
          </div>
        </div>

        <!-- Coluna Lateral (Painel Sólido Paroquial) -->
        <aside class="cta-sidebar">
          <div class="parish-card">
            <div class="parish-header">
              <div class="parish-icon-box" aria-hidden="true">
                <Church :size="20" />
              </div>
              <div>
                <h3 class="parish-title">Grupo de Jovens</h3>
                <span class="parish-sub">Paróquia de São Pedro de Sermonde</span>
              </div>
            </div>

            <p class="parish-desc">
              Podes falar diretamente com os animadores do grupo após as celebrações comunitárias na Igreja Paroquial ou dirigir-te ao cartório paroquial.
            </p>

            <RouterLink to="/sobre" class="parish-link">
              <span>Conhecer a história do projeto</span>
              <ArrowRight :size="14" aria-hidden="true" />
            </RouterLink>
          </div>
        </aside>
      </div>
    </div>
  </section>
</template>

<style scoped>
.cta-section {
  padding: 6.5rem 0;
  background-color: var(--color-bg-alt);
  border-bottom: 1px solid var(--color-border);
}

.cta-banner {
  background-color: #2e1065; /* Roxo profundo sólido puro */
  border-radius: var(--radius-xl);
  border: 1px solid #4c1d95;
  padding: 3.5rem 2.5rem;
  display: grid;
  grid-template-columns: 1fr;
  gap: 3rem;
  box-shadow: var(--shadow-card);
}

@media (min-width: 960px) {
  .cta-banner {
    grid-template-columns: 1.35fr 1fr;
    padding: 4rem 3.5rem;
    align-items: center;
  }
}

.badge-cta {
  display: inline-block;
  font-size: 0.75rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  color: #fef08a;
  background-color: rgba(254, 240, 138, 0.12);
  border: 1px solid rgba(254, 240, 138, 0.25);
  padding: 0.3rem 0.75rem;
  border-radius: var(--radius-xs);
  margin-bottom: 1.25rem;
}

.cta-title {
  color: #ffffff;
  font-family: var(--font-serif);
  font-size: clamp(1.85rem, 3vw, 2.6rem);
  font-weight: 600;
  line-height: 1.2;
  margin-bottom: 1rem;
}

.cta-desc {
  color: #ddd6fe;
  font-size: 1.05rem;
  line-height: 1.65;
  margin-bottom: 2rem;
  max-width: 600px;
}

.cta-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 1rem;
  margin-bottom: 2rem;
}

.btn-cta-primary {
  background-color: #ffffff;
  color: #2e1065 !important;
  font-weight: 700;
  border-color: #ffffff;
  padding: 0.8rem 1.6rem;
}

.btn-cta-primary:hover {
  background-color: #f5f3ff;
  color: #1e1b4b !important;
}

.btn-cta-secondary {
  background-color: transparent;
  color: #ffffff !important;
  border-color: rgba(255, 255, 255, 0.35);
  padding: 0.8rem 1.6rem;
}

.btn-cta-secondary:hover {
  background-color: rgba(255, 255, 255, 0.1);
  border-color: #ffffff;
}

.cta-trust-items {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 1.5rem;
  padding-top: 1.5rem;
  border-top: 1px solid rgba(255, 255, 255, 0.12);
}

.trust-item {
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  font-size: 0.8125rem;
  font-weight: 600;
  color: #c4b5fd;
}

/* Coluna Lateral */
.parish-card {
  background-color: #240e4f; /* Fundo sólido sem blur */
  border: 1px solid rgba(255, 255, 255, 0.12);
  border-radius: var(--radius-lg);
  padding: 2.25rem 2rem;
}

.parish-header {
  display: flex;
  align-items: center;
  gap: 0.85rem;
  margin-bottom: 1.25rem;
}

.parish-icon-box {
  width: 40px;
  height: 40px;
  border-radius: var(--radius-md);
  background-color: rgba(255, 255, 255, 0.1);
  color: #fef08a;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.parish-title {
  color: #ffffff;
  font-size: 1.05rem;
  font-weight: 700;
  margin: 0;
  line-height: 1.2;
}

.parish-sub {
  color: #c4b5fd;
  font-size: 0.75rem;
  font-weight: 500;
}

.parish-desc {
  color: #ddd6fe;
  font-size: 0.925rem;
  line-height: 1.6;
  margin: 0 0 1.5rem 0;
}

.parish-link {
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
  font-size: 0.885rem;
  font-weight: 700;
  color: #fef08a;
  text-decoration: none;
}

.parish-link:hover {
  text-decoration: underline;
}
</style>
