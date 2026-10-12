<script setup lang="ts">
import { RouterLink } from 'vue-router'
import {
  ArrowRight,
  ShieldCheck,
  Church,
  BookOpen,
  Award
} from '@lucide/vue'
</script>

<template>
  <section class="hero-section" aria-labelledby="hero-title">
    <div class="container hero-container">
      <div class="hero-content">
        <!-- Chancelas Institucionais -->
        <div class="hero-kicker-row">
          <span class="badge-pill badge-gold">
            <Award :size="13" aria-hidden="true" />
            <span>Concurso "Atreve-te a Sonhar!" · 4.ª Edição</span>
          </span>
          <span class="kicker-sep" aria-hidden="true">|</span>
          <span class="kicker-text">Diocese do Porto · Paróquia de Sermonde</span>
        </div>

        <h1 id="hero-title" class="hero-title">
          Estar presente também é cuidar.
        </h1>

        <p class="hero-description">
          O <strong>EntreNós</strong> é uma iniciativa intergeracional que aproxima a juventude
          às pessoas idosas da freguesia de Sermonde. Uma rede comunitária de proximidade,
          orientada para quebrar o isolamento, partilhar afeto e promover a inclusão digital compassiva.
        </p>

        <div class="hero-actions">
          <RouterLink to="/como-funciona" class="btn btn-primary hero-btn">
            <span>Metodologia e Percurso</span>
            <ArrowRight :size="16" aria-hidden="true" />
          </RouterLink>

          <RouterLink to="/impacto" class="btn btn-secondary hero-btn">
            <span>Metas do Projeto-Piloto</span>
          </RouterLink>
        </div>

        <!-- Ficha de Enquadramento Pastoral -->
        <div class="pastoral-dispatch-box">
          <div class="dispatch-header">
            <Church :size="16" class="dispatch-icon" aria-hidden="true" />
            <span class="dispatch-title">Enquadramento Paroquial</span>
          </div>
          <p class="dispatch-text">
            Proposta concebida pelo <strong>Grupo de Jovens de Sermonde</strong>, sob orientação pastoral da
            <strong>Paróquia de São Pedro de Sermonde</strong> (Vila Nova de Gaia), em resposta ao apelo diocesano
            para uma cidadania ativa, fraterna e alinhada com a Doutrina Social da Igreja.
          </p>
        </div>
      </div>

      <!-- Painel Institucional Lateral: Compromisso e Salvaguarda -->
      <aside class="hero-protocol-col" aria-label="Resumo do protocolo do projeto">
        <div class="protocol-card">
          <div class="protocol-header">
            <span class="protocol-badge">Diretriz do Piloto</span>
            <span class="protocol-code">Ref. SERMONDE-2025</span>
          </div>

          <h2 class="protocol-title">Princípio da Presença Humana</h2>
          <p class="protocol-quote">
            "A tecnologia organiza o contacto e agiliza a sinalização, mas não substitui a visita,
            a palavra atenta nem a dignidade da escuta entre gerações."
          </p>

          <div class="protocol-rules-list">
            <div class="rule-line">
              <ShieldCheck :size="16" class="rule-icon" aria-hidden="true" />
              <span>Menores acompanhados em duplas ou com adultos responsáveis</span>
            </div>
            <div class="rule-line">
              <ShieldCheck :size="16" class="rule-icon" aria-hidden="true" />
              <span>Validação e triagem prévia pela instituição parceira</span>
            </div>
            <div class="rule-line">
              <ShieldCheck :size="16" class="rule-icon" aria-hidden="true" />
              <span>Sem recolha nem exposição pública de dados de saúde ou pessoais</span>
            </div>
          </div>

          <div class="protocol-footer">
            <RouterLink to="/seguranca" class="protocol-link">
              <BookOpen :size="14" aria-hidden="true" />
              <span>Consultar regulamento e salvaguarda</span>
            </RouterLink>
          </div>
        </div>
      </aside>
    </div>
  </section>
</template>

<style scoped>
.hero-section {
  position: relative;
  padding: 4rem 0 4.5rem 0;
  background-color: #ffffff;
  border-bottom: 1px solid var(--color-border);
}

.hero-container {
  display: grid;
  grid-template-columns: 1fr;
  gap: 3.5rem;
  align-items: flex-start;
}

@media (min-width: 960px) {
  .hero-container {
    grid-template-columns: 1.25fr 0.85fr;
  }
}

.hero-kicker-row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.75rem;
  margin-bottom: 1.5rem;
}

.kicker-sep {
  color: var(--color-border);
}

.kicker-text {
  font-family: var(--font-sans);
  font-size: 0.8125rem;
  font-weight: 600;
  color: var(--color-text-light);
  text-transform: uppercase;
  letter-spacing: 0.04em;
}

.hero-title {
  font-family: var(--font-serif);
  font-size: clamp(2.4rem, 4.2vw, 3.4rem);
  font-weight: 600;
  line-height: 1.15;
  color: var(--color-primary-dark);
  margin-bottom: 1.25rem;
  letter-spacing: -0.02em;
}

.hero-description {
  font-size: clamp(1.05rem, 1.8vw, 1.2rem);
  line-height: 1.7;
  color: var(--color-text);
  margin-bottom: 2rem;
  max-width: 640px;
}

.hero-actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 1rem;
  margin-bottom: 2.5rem;
}

.hero-btn {
  font-size: 0.95rem;
  padding: 0.75rem 1.6rem;
}

.pastoral-dispatch-box {
  background-color: var(--color-bg);
  border-left: 3px solid var(--color-primary);
  border-top: 1px solid var(--color-border);
  border-right: 1px solid var(--color-border);
  border-bottom: 1px solid var(--color-border);
  border-radius: var(--radius-xs);
  padding: 1.25rem 1.5rem;
  max-width: 640px;
}

.dispatch-header {
  display: flex;
  align-items: center;
  gap: 0.45rem;
  margin-bottom: 0.45rem;
}

.dispatch-icon {
  color: var(--color-primary);
}

.dispatch-title {
  font-family: var(--font-sans);
  font-size: 0.75rem;
  font-weight: 700;
  color: var(--color-primary-dark);
  text-transform: uppercase;
  letter-spacing: 0.06em;
}

.dispatch-text {
  font-size: 0.885rem;
  color: var(--color-text-muted);
  line-height: 1.6;
  margin: 0;
}

/* Painel Lateral Protocolar */
.protocol-card {
  background-color: var(--color-bg);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-sm);
  padding: 2rem;
  box-shadow: var(--shadow-sm);
}

.protocol-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 1.25rem;
  padding-bottom: 0.85rem;
  border-bottom: 1px solid var(--color-border);
}

.protocol-badge {
  font-family: var(--font-sans);
  font-size: 0.72rem;
  font-weight: 700;
  color: var(--color-accent);
  text-transform: uppercase;
  letter-spacing: 0.05em;
}

.protocol-code {
  font-family: var(--font-sans);
  font-size: 0.75rem;
  color: var(--color-text-light);
  font-weight: 600;
}

.protocol-title {
  font-family: var(--font-serif);
  font-size: 1.25rem;
  font-weight: 600;
  color: var(--color-primary-dark);
  margin-bottom: 0.85rem;
}

.protocol-quote {
  font-size: 0.95rem;
  font-style: italic;
  line-height: 1.6;
  color: var(--color-text);
  margin-bottom: 1.5rem;
  padding-bottom: 1.25rem;
  border-bottom: 1px solid var(--color-border-subtle);
}

.protocol-rules-list {
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
  margin-bottom: 1.5rem;
}

.rule-line {
  display: flex;
  align-items: flex-start;
  gap: 0.65rem;
  font-size: 0.875rem;
  color: var(--color-text-muted);
  line-height: 1.5;
}

.rule-icon {
  color: var(--color-success);
  flex-shrink: 0;
  margin-top: 0.2rem;
}

.protocol-footer {
  padding-top: 1rem;
  border-top: 1px solid var(--color-border);
}

.protocol-link {
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
  font-size: 0.875rem;
  font-weight: 600;
  color: var(--color-primary);
  text-decoration: none;
}

.protocol-link:hover {
  text-decoration: underline;
}
</style>
