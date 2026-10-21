<script setup lang="ts">
import { RouterLink } from 'vue-router'
import { ArrowRight } from 'lucide-vue-next'
</script>

<template>
  <section class="support-craft-section" aria-labelledby="craft-pillars-title">
    <div class="craft-container">
      
      <!-- Cabeçalho Editorial com Kicker de Estilo Suíço -->
      <div class="craft-header-block">
        <div class="craft-kicker-wrap">
          <span class="craft-kicker-dot" aria-hidden="true"></span>
          <span class="craft-kicker-label">Proposta EntreNós · Ação Comunitária</span>
        </div>
        <h2 id="craft-pillars-title" class="craft-section-title">
          Como cuidamos da nossa comunidade em Sermonde.
        </h2>
        <p class="craft-section-subtitle">
          Uma presença acolhedora que junta encontros e partilha cultural no Centro Social ao desbloqueio simples do telemóvel.
        </p>
      </div>

      <!-- Grelha Editorial de 2 Cartões Fotográficos de Alta Resolução -->
      <div class="craft-cards-grid">
        
        <!-- Card 1: Workshops Intergeracionais no Centro Social -->
        <article class="craft-photo-card group">
          <img
            alt="Pessoas de várias gerações reunidas em partilha calorosa num workshop comunitário"
            decoding="async"
            class="card-bg-image"
            src="https://images.unsplash.com/photo-1773227055597-dcee26f392f0?q=80&w=1740&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"
          />
          <div aria-hidden="true" class="card-dark-gradient"></div>
          
          <div class="card-content-overlay">
            <h3 class="card-title">
              Workshops Intergeracionais
            </h3>
            <p class="card-desc">
              Encontros regulares no Centro Social de Sermonde para partilhar música, dança tradicional e memórias de vida em ambiente comunitário acessível.
            </p>
            <div class="card-action-wrap">
              <RouterLink
                to="/como-funciona"
                class="craft-pill-btn"
              >
                <span>Conhecer o Modelo</span>
                <ArrowRight :size="16" aria-hidden="true" />
              </RouterLink>
            </div>
          </div>
        </article>

        <!-- Card 2: Apoio Digital Paciente ao Telemóvel -->
        <article class="craft-photo-card group">
          <img
            alt="Sénior aprendendo com calma e alegria a utilizar o smartphone para comunicar com a família"
            decoding="async"
            class="card-bg-image"
            src="https://images.unsplash.com/photo-1620856902651-ce18d6d31d42?q=80&w=1200&auto=format&fit=crop"
          />
          <div aria-hidden="true" class="card-dark-gradient"></div>
          
          <div class="card-content-overlay">
            <h3 class="card-title">
              Apoio Digital Paciente
            </h3>
            <p class="card-desc">
              Desbloqueio prático e seguro de telemóveis: chamadas, WhatsApp, fotografias e alertas contra burlas, sempre com respeito pela privacidade de cada um.
            </p>
            <div class="card-action-wrap">
              <RouterLink
                to="/participar"
                class="craft-pill-btn"
              >
                <span>Informações de Participação</span>
                <ArrowRight :size="16" aria-hidden="true" />
              </RouterLink>
            </div>
          </div>
        </article>
      </div>

    </div>
  </section>
</template>

<style scoped>
.support-craft-section {
  width: 100%;
  position: relative;
  isolation: isolate;
  background-color: transparent;
  border-bottom: 1px solid var(--color-border);
  padding: 4.5rem 0;
}

@media (min-width: 768px) {
  .support-craft-section {
    padding: 6.5rem 0;
  }
}

.craft-container {
  width: 100%;
  max-width: 82rem;
  margin: 0 auto;
  padding: 0 1.25rem;
}

@media (min-width: 640px) {
  .craft-container {
    padding: 0 2rem;
  }
}

@media (min-width: 1024px) {
  .craft-container {
    padding: 0 2.5rem;
  }
}

.craft-header-block {
  margin-bottom: 3rem;
  max-width: 48rem;
}

.craft-kicker-wrap {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.35rem 0.75rem;
  border-radius: 9999px;
  background-color: var(--color-brand-subtle);
  border: 1px solid var(--color-brand-border);
  margin-bottom: 1rem;
}

.craft-kicker-dot {
  width: 0.5rem;
  height: 0.5rem;
  border-radius: 9999px;
  background-color: var(--color-brand);
}

.craft-kicker-label {
  font-family: var(--font-sans);
  font-size: 0.75rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  color: var(--color-brand-dark);
}

.craft-section-title {
  font-size: 2rem;
  font-weight: 800;
  letter-spacing: -0.025em;
  line-height: 1.15;
  color: var(--color-ink);
  margin-bottom: 1rem;
}

@media (min-width: 640px) {
  .craft-section-title {
    font-size: 2.5rem;
  }
}

.craft-section-subtitle {
  font-size: 1.0625rem;
  line-height: 1.6;
  color: var(--color-ink-muted);
}

.craft-cards-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 1.75rem;
}

@media (min-width: 768px) {
  .craft-cards-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

.craft-photo-card {
  position: relative;
  border-radius: 1.25rem;
  overflow: hidden;
  height: 480px;
  background-color: var(--color-brand-dark);
  box-shadow: 0 10px 30px -10px rgba(0, 0, 0, 0.15);
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
  border: 1px solid rgba(255, 255, 255, 0.1);
  transition: transform 0.3s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.3s ease;
}

.craft-photo-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 20px 40px -15px rgba(46, 16, 101, 0.25);
}

.card-bg-image {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.7s cubic-bezier(0.16, 1, 0.3, 1);
}

.craft-photo-card:hover .card-bg-image {
  transform: scale(1.05);
}

.card-dark-gradient {
  position: absolute;
  inset: 0;
  background: linear-gradient(
    to bottom,
    rgba(15, 23, 42, 0.15) 0%,
    rgba(15, 23, 42, 0.45) 45%,
    rgba(26, 10, 60, 0.95) 90%
  );
  pointer-events: none;
}

.card-content-overlay {
  position: relative;
  z-index: 10;
  padding: 2.25rem 2rem;
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
}

.card-title {
  font-size: 1.625rem;
  font-weight: 800;
  letter-spacing: -0.02em;
  color: #ffffff;
  line-height: 1.2;
}

.card-desc {
  font-size: 0.9375rem;
  line-height: 1.55;
  color: #e2e8f0;
}

.card-action-wrap {
  padding-top: 0.5rem;
}

.craft-pill-btn {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.65rem 1.25rem;
  border-radius: 9999px;
  background-color: #ffffff;
  color: var(--color-brand-dark);
  font-size: 0.875rem;
  font-weight: 700;
  text-decoration: none;
  transition: background-color 0.2s ease, transform 0.2s ease;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);
}

.craft-pill-btn:hover {
  background-color: var(--color-brand-subtle);
  transform: translateX(4px);
}
</style>
