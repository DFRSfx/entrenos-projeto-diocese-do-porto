<script setup lang="ts">
import { RouterLink } from 'vue-router'
import { ArrowRight, Sparkles } from 'lucide-vue-next'
</script>

<template>
  <section class="support-craft-section" aria-labelledby="craft-pillars-title">
    <div class="craft-container">
      
      <!-- Cabeçalho Editorial com Kicker de Estilo Suíço -->
      <div class="craft-header-block">
        <div class="craft-kicker-wrap">
          <span class="craft-kicker-dot" aria-hidden="true"></span>
          <span class="craft-kicker-label">Metodologia EntreNós · Ação Concreta</span>
        </div>
        <h2 id="craft-pillars-title" class="craft-section-title">
          Como cuidamos da nossa comunidade em Sermonde.
        </h2>
        <p class="craft-section-subtitle">
          Uma presença serena que junta o carinho de uma visita semanal ao desbloqueio simples do mundo digital.
        </p>
      </div>

      <!-- Grelha Editorial de 2 Cartões Fotográficos de Alta Resolução -->
      <div class="craft-cards-grid">
        
        <!-- Card 1: Encontros de Proximidade (Foto fornecida pelo utilizador) -->
        <article class="craft-photo-card group">
          <img
            alt="Jovem voluntário e senhora idosa partilhando um momento caloroso de conversa na sala de estar"
            decoding="async"
            class="card-bg-image"
            src="https://images.unsplash.com/photo-1773227055597-dcee26f392f0?q=80&w=1740&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"
          />
          <div aria-hidden="true" class="card-dark-gradient"></div>
          
          <div class="card-content-overlay">
            <h3 class="card-title">
              Encontros de Proximidade
            </h3>
            <p class="card-desc">
              Visitas aos sábados em duplas para ouvir memórias, quebrar o silêncio da casa e dar pequenos passeios pelo adro da igreja.
            </p>
            <div class="card-action-wrap">
              <RouterLink
                to="/participar#inscricao"
                class="craft-pill-btn"
              >
                <span>Quero Ser Voluntário</span>
                <ArrowRight :size="16" aria-hidden="true" />
              </RouterLink>
            </div>
          </div>
        </article>

        <!-- Card 2: Apoio Digital Paciente (Foto fornecida pelo utilizador) -->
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
              Apoio Digital Sem Medos
            </h3>
            <p class="card-desc">
              Aprender a fazer videochamadas para ver a família e os netos, aumentar a letra do telemóvel e guardar contactos úteis sem receio.
            </p>
            <div class="card-action-wrap">
              <RouterLink
                to="/pedir-apoio"
                class="craft-pill-btn"
              >
                <span>Sinalizar ou Pedir Apoio</span>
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
  max-width: 1240px;
  margin-left: auto;
  margin-right: auto;
  display: flex;
  flex-direction: column;
  gap: 3.5rem;
  padding-left: 1.5rem;
  padding-right: 1.5rem;
}

@media (min-width: 1024px) {
  .craft-container {
    padding-left: 2rem;
    padding-right: 2rem;
  }
}

.craft-header-block {
  max-width: 720px;
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
}

.craft-kicker-wrap {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
}

.craft-kicker-dot {
  width: 6px;
  height: 6px;
  border-radius: 9999px;
  background-color: var(--color-brand);
}

.craft-kicker-label {
  font-family: var(--font-mono, monospace);
  font-size: 0.8125rem;
  font-weight: 700;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: var(--color-brand);
}

.craft-section-title {
  font-family: var(--font-sans);
  font-size: clamp(1.85rem, 3.2vw, 2.75rem);
  font-weight: 800;
  line-height: 1.15;
  letter-spacing: -0.03em;
  color: var(--color-text);
  margin: 0;
}

.craft-section-subtitle {
  font-family: var(--font-sans);
  font-size: 1.05rem;
  line-height: 1.6;
  color: var(--color-text-muted);
  margin: 0;
  max-width: 60ch;
}

.craft-cards-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 2rem;
}

@media (min-width: 768px) {
  .craft-cards-grid {
    grid-template-columns: repeat(2, 1fr);
    gap: 2rem;
  }
}

.craft-photo-card {
  position: relative;
  overflow: hidden;
  border-radius: 1.25rem;
  min-height: 480px;
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
  background-color: #0f172a;
  box-shadow: 0 10px 25px -5px rgba(0, 0, 0, 0.08), 0 8px 10px -6px rgba(0, 0, 0, 0.04);
  border: 1px solid rgba(0, 0, 0, 0.08);
  transition: transform 0.4s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.4s cubic-bezier(0.16, 1, 0.3, 1);
}

.craft-photo-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 20px 35px -10px rgba(0, 0, 0, 0.16), 0 10px 15px -5px rgba(0, 0, 0, 0.06);
}

.card-bg-image {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center 30%;
  transition: transform 0.7s cubic-bezier(0.16, 1, 0.3, 1);
  will-change: transform;
}

.craft-photo-card:hover .card-bg-image {
  transform: scale(1.04);
}

.card-dark-gradient {
  position: absolute;
  inset: 0;
  background: linear-gradient(
    to top,
    rgba(15, 23, 42, 0.94) 0%,
    rgba(15, 23, 42, 0.75) 45%,
    rgba(15, 23, 42, 0.2) 75%,
    rgba(15, 23, 42, 0.05) 100%
  );
  pointer-events: none;
}

.card-content-overlay {
  position: relative;
  z-index: 2;
  padding: 2.25rem;
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
}

@media (min-width: 640px) {
  .card-content-overlay {
    padding: 2.75rem 2.5rem 2.5rem 2.5rem;
  }
}

.card-title {
  font-family: var(--font-sans);
  font-size: 1.5rem;
  font-weight: 800;
  line-height: 1.25;
  color: #ffffff;
  margin: 0;
  letter-spacing: -0.02em;
}

.card-desc {
  font-family: var(--font-sans);
  font-size: 0.95rem;
  line-height: 1.6;
  color: rgba(255, 255, 255, 0.85);
  margin: 0;
  max-width: 48ch;
}

.card-action-wrap {
  margin-top: 0.75rem;
}

.craft-pill-btn {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.75rem 1.35rem;
  border-radius: 9999px;
  background-color: #ffffff;
  color: #0f172a;
  font-family: var(--font-sans);
  font-size: 0.875rem;
  font-weight: 700;
  text-decoration: none;
  transition: all 0.25s cubic-bezier(0.16, 1, 0.3, 1);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
}

.craft-pill-btn:hover {
  background-color: var(--color-brand);
  color: #ffffff;
  transform: translateX(2px);
  box-shadow: 0 6px 16px rgba(76, 29, 149, 0.35);
}
</style>
