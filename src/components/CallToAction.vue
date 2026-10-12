<script setup lang="ts">
import { RouterLink } from 'vue-router'
import { Church, ArrowRight, Eye, BookOpen } from '@lucide/vue'
</script>

<template>
  <section class="cta-section" aria-labelledby="cta-heading">
    <div class="container">
      <div class="cta-formal-card">
        <div class="cta-header-line">
          <Church :size="20" class="cta-church-icon" aria-hidden="true" />
          <span class="cta-kicker">Diocese do Porto · Comunidade de Sermonde</span>
        </div>

        <h2 id="cta-heading" class="cta-heading">
          Construir uma paróquia onde ninguém caminha sozinho.
        </h2>

        <p class="cta-description">
          O projeto <strong>EntreNós</strong> representa a esperança de jovens empenhados em revitalizar
          a proximidade humana, valorizar a memória dos seniores e responder com responsabilidade e fé aos desafios
          do nosso tempo. Acompanhe a nossa proposta e conheça a simulação do projeto.
        </p>

        <div class="cta-actions">
          <RouterLink to="/sobre" class="btn btn-primary cta-btn">
            <BookOpen :size="16" aria-hidden="true" />
            <span>Memória Descritiva do Projeto</span>
          </RouterLink>

          <RouterLink to="/demo" class="btn btn-secondary cta-btn">
            <Eye :size="16" aria-hidden="true" />
            <span>Consultar Grelha Demonstrativa</span>
          </RouterLink>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.cta-section {
  padding: 4.5rem 0 2rem 0;
  background-color: var(--color-bg);
}

.cta-formal-card {
  background-color: #ffffff;
  border: 1px solid var(--color-border);
  border-top: 4px solid var(--color-primary);
  border-radius: var(--radius-xs);
  padding: 3rem 2.5rem;
  max-width: 960px;
  margin: 0 auto;
  box-shadow: var(--shadow-sm);
  text-align: center;
}

.cta-header-line {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  font-family: var(--font-sans);
  font-size: 0.78rem;
  font-weight: 700;
  color: var(--color-primary);
  text-transform: uppercase;
  letter-spacing: 0.05em;
  margin-bottom: 1.25rem;
}

.cta-church-icon {
  color: var(--color-primary);
}

.cta-heading {
  font-family: var(--font-serif);
  font-size: clamp(1.8rem, 3.2vw, 2.5rem);
  font-weight: 600;
  color: var(--color-primary-dark);
  line-height: 1.25;
  margin-bottom: 1.25rem;
  max-width: 780px;
  margin-left: auto;
  margin-right: auto;
}

.cta-description {
  font-size: 1.05rem;
  line-height: 1.7;
  color: var(--color-text-muted);
  max-width: 720px;
  margin: 0 auto 2.25rem auto;
}

.cta-actions {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  align-items: center;
  gap: 1rem;
}

.cta-btn {
  padding: 0.75rem 1.6rem;
  font-size: 0.95rem;
}
</style>
