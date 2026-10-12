<script setup lang="ts">
import { RouterLink } from 'vue-router'
import {
  Heart,
  ArrowRight,
  ShieldCheck,
  Smartphone,
  Users,
  Sparkles
} from '@lucide/vue'

const highlights = [
  { icon: Users, label: 'Encontro intergeracional' },
  { icon: Smartphone, label: 'Inclusão digital prática' },
  { icon: ShieldCheck, label: 'Segurança e acompanhamento' },
  { icon: Heart, label: 'Proximidade humana' }
]
</script>

<template>
  <section class="hero-section" aria-labelledby="hero-title">
    <div class="container hero-container">
      <div class="hero-content">
        <div class="badge-pill hero-badge">
          <Sparkles :size="15" aria-hidden="true" />
          <span>Projeto-piloto em Sermonde</span>
        </div>

        <h1 id="hero-title" class="hero-title">
          Estar presente também é cuidar.
        </h1>

        <p class="hero-description">
          O <strong>EntreNós</strong> aproxima jovens e pessoas idosas para combater a solidão e a exclusão digital.
          Uma rede local de proximidade, com acompanhamento humano, apoio digital e participação ativa da comunidade.
        </p>

        <div class="hero-actions">
          <RouterLink to="/como-funciona" class="btn btn-primary hero-btn">
            <span>Como funciona</span>
            <ArrowRight :size="18" aria-hidden="true" />
          </RouterLink>

          <RouterLink to="/impacto" class="btn btn-secondary hero-btn">
            <span>Conhecer o impacto</span>
          </RouterLink>
        </div>

        <div class="hero-initiative-note">
          <p class="note-text">
            Uma proposta do <strong>Grupo de Jovens de Sermonde</strong>, Paróquia de Sermonde (São Pedro),
            para a 4.ª edição do concurso <em>"Atreve-te a Sonhar!"</em> da Diocese do Porto.
          </p>
        </div>
      </div>

      <div class="hero-visual" aria-hidden="true">
        <div class="hero-card">
          <div class="hero-card-header">
            <span class="card-status-dot"></span>
            <span class="card-status-text">Rede Ativa em Sermonde</span>
          </div>

          <div class="hero-card-quote">
            <p>
              "A tecnologia organiza e apoia a resposta; <strong>não substitui a presença humana</strong>.
              O foco do EntreNós é a relação e a dignidade entre pessoas."
            </p>
          </div>

          <div class="hero-pillars-grid">
            <div
              v-for="item in highlights"
              :key="item.label"
              class="pillar-item"
            >
              <div class="pillar-icon-box">
                <component :is="item.icon" :size="18" />
              </div>
              <span class="pillar-label">{{ item.label }}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.hero-section {
  position: relative;
  padding: 3.5rem 0 4.5rem 0;
  background: radial-gradient(
      circle at 10% 20%,
      rgba(248, 231, 240, 0.75) 0%,
      transparent 50%
    ),
    radial-gradient(
      circle at 90% 80%,
      rgba(243, 235, 248, 0.8) 0%,
      transparent 50%
    );
  border-bottom: 1px solid var(--color-border);
  overflow: hidden;
}

.hero-container {
  display: grid;
  grid-template-columns: 1fr;
  gap: 3rem;
  align-items: center;
}

@media (min-width: 960px) {
  .hero-container {
    grid-template-columns: 1.15fr 0.85fr;
    gap: 3.5rem;
  }
}

.hero-badge {
  margin-bottom: 1.25rem;
}

.hero-title {
  font-size: clamp(2.4rem, 4.5vw, 3.6rem);
  font-weight: 800;
  line-height: 1.12;
  letter-spacing: -0.03em;
  color: var(--color-primary-dark);
  margin-bottom: 1.25rem;
}

.hero-description {
  font-size: clamp(1.05rem, 2vw, 1.25rem);
  line-height: 1.6;
  color: var(--color-text);
  margin-bottom: 2rem;
  max-width: 620px;
}

.hero-actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 1rem;
  margin-bottom: 2.25rem;
}

.hero-btn {
  font-size: 1.05rem;
  padding: 0.85rem 1.85rem;
}

.hero-initiative-note {
  border-left: 3px solid var(--color-accent);
  padding-left: 1rem;
}

.note-text {
  font-size: 0.9rem;
  color: var(--color-text-muted);
  margin: 0;
  line-height: 1.5;
}

.hero-visual {
  display: flex;
  justify-content: center;
}

.hero-card {
  width: 100%;
  max-width: 480px;
  background: #ffffff;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-lg);
  padding: 2rem;
  box-shadow: var(--shadow-lg);
  position: relative;
}

.hero-card-header {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  background-color: var(--color-success-bg);
  border: 1px solid var(--color-success-border);
  padding: 0.35rem 0.85rem;
  border-radius: var(--radius-full);
  margin-bottom: 1.25rem;
}

.card-status-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background-color: var(--color-success);
  box-shadow: 0 0 0 3px rgba(39, 105, 81, 0.2);
}

.card-status-text {
  font-size: 0.8125rem;
  font-weight: 700;
  color: var(--color-success);
  text-transform: uppercase;
  letter-spacing: 0.02em;
}

.hero-card-quote {
  font-family: var(--font-body);
  font-size: 1.05rem;
  line-height: 1.6;
  color: var(--color-text);
  margin-bottom: 1.5rem;
  padding-bottom: 1.5rem;
  border-bottom: 1px dashed var(--color-border);
}

.hero-card-quote p {
  margin: 0;
}

.hero-pillars-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1rem;
}

.pillar-item {
  display: flex;
  align-items: center;
  gap: 0.65rem;
  background-color: var(--color-surface-subtle);
  border: 1px solid var(--color-border-subtle);
  padding: 0.75rem 0.85rem;
  border-radius: var(--radius-sm);
}

.pillar-icon-box {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 32px;
  height: 32px;
  border-radius: 8px;
  background-color: var(--color-accent-subtle);
  color: var(--color-accent);
  flex-shrink: 0;
}

.pillar-label {
  font-size: 0.8125rem;
  font-weight: 700;
  color: var(--color-primary-dark);
  line-height: 1.25;
}
</style>
