<script setup lang="ts">
import { RouterLink } from 'vue-router'
import { ArrowRight } from 'lucide-vue-next'
</script>

<template>
  <section class="support-craft-section" aria-labelledby="craft-heading">
    <div class="content-wrap craft-container">
      
      <!-- Top Grid: Título Expressivo e Prova Social Humana -->
      <div class="craft-top-grid">
        <div class="craft-heading-col">
          <span class="craft-kicker">
            Eixos de Proximidade
          </span>
          <h2 id="craft-heading" class="craft-main-heading">
            A presença viva e o cuidado em cada encontro
          </h2>
        </div>

        <div class="craft-desc-col">
          <p class="craft-top-desc">
            Atividades simples, regulares e sem burocracias para quebrar a solidão dos seniores de Sermonde, promovidas com entusiasmo pelos jovens da nossa paróquia.
          </p>
          <div class="craft-social-proof">
            <p class="craft-proof-title">Grupo de Jovens de Sermonde · Presença ativa</p>
            <div class="craft-avatars">
              <span class="craft-avatar-wrap">
                <img class="craft-avatar-img" alt="Voluntária da Paróquia" src="https://cdn.21st.dev/assets/mirror/35/35e88d6df4352adfe86dbd6d4e74293990ddd3badd8b317aa098176c64df65bd.jpg">
              </span>
              <span class="craft-avatar-wrap">
                <img class="craft-avatar-img" alt="Voluntário Jovem" src="https://cdn.21st.dev/assets/mirror/6d/6d76c261198390e80a6448b6dd6bf68179bda789fe2ec98ae29a8127b011334d.jpg">
              </span>
              <span class="craft-avatar-wrap">
                <img class="craft-avatar-img" alt="Animadora de Jovens" src="https://cdn.21st.dev/assets/mirror/3b/3b8932f3a4d8063b129c8e624a531db16ea71cdcde0555425419aef2da5615d7.jpg">
              </span>
            </div>
          </div>
        </div>
      </div>

      <!-- Bottom Grid: Cartões 16/10 Rigorosamente Centrados -->
      <div class="craft-cards-grid">
        
        <!-- Card 1: Encontros de Proximidade (Foto fornecida pelo utilizador) -->
        <article class="craft-photo-card group">
          <img
            alt="Visitas amigáveis e conversas acolhedoras entre voluntários e seniores"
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
                to="/participar"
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
}

@media (min-width: 768px) {
  .craft-container {
    gap: 4.5rem;
  }
}

/* ==========================================================================\
   Top Grid: Título e Descrição Perfeitamente Balanceados
   ========================================================================== */
.craft-top-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 2.25rem;
  align-items: start;
}

@media (min-width: 992px) {
  .craft-top-grid {
    grid-template-columns: 1.15fr 0.85fr;
    gap: 4.5rem;
  }
}

.craft-heading-col {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
}

.craft-kicker {
  display: inline-block;
  font-size: 0.75rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: var(--color-brand-dark);
  background-color: var(--color-brand-subtle);
  border: 1px solid var(--color-brand-border);
  padding: 0.35rem 0.85rem;
  border-radius: 9999px;
  margin-bottom: 1rem;
}

.craft-main-heading {
  font-family: var(--font-sans);
  font-weight: 800;
  letter-spacing: -0.03em;
  color: #0f172a;
  font-size: clamp(2rem, 3.2vw, 2.85rem);
  line-height: 1.16;
  margin: 0;
}

.craft-desc-col {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 1.5rem;
}

.craft-top-desc {
  color: #475569;
  font-size: 1.05rem;
  line-height: 1.68;
  margin: 0;
}

.craft-social-proof {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 0.75rem;
}

.craft-proof-title {
  color: #0f172a;
  font-size: 0.875rem;
  font-weight: 700;
  margin: 0;
}

.craft-avatars {
  display: flex;
  margin-left: 0.25rem;
}

.craft-avatar-wrap {
  position: relative;
  display: inline-flex;
  flex-shrink: 0;
  width: 2.35rem;
  height: 2.35rem;
  border-radius: 9999px;
  margin-left: -0.65rem;
  border: 2px solid #ffffff;
  overflow: hidden;
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.15);
}

.craft-avatar-wrap:first-child {
  margin-left: 0;
}

.craft-avatar-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

/* ==========================================================================\
   Bottom Grid: Cartões 16/10 com 100% Contraste e Ergonomia
   ========================================================================== */
.craft-cards-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 1.75rem;
  width: 100%;
}

@media (min-width: 768px) {
  .craft-cards-grid {
    grid-template-columns: 1fr 1fr;
    gap: 2rem;
  }
}

.craft-photo-card {
  position: relative;
  isolation: isolate;
  width: 100%;
  aspect-ratio: 16 / 10;
  min-height: 360px;
  border-radius: 1.25rem;
  overflow: hidden;
  box-shadow: 0 10px 30px -10px rgba(15, 23, 42, 0.18),
              0 2px 6px -1px rgba(15, 23, 42, 0.08);
  border: 1px solid rgba(15, 23, 42, 0.08);
  transition: transform 0.35s cubic-bezier(0.16, 1, 0.3, 1),
              box-shadow 0.35s cubic-bezier(0.16, 1, 0.3, 1);
}

.craft-photo-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 20px 40px -12px rgba(15, 23, 42, 0.28),
              0 4px 12px -2px rgba(15, 23, 42, 0.12);
}

.card-bg-image {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center 25%;
  transition: transform 0.7s cubic-bezier(0.16, 1, 0.3, 1);
}

.craft-photo-card:hover .card-bg-image {
  transform: scale(1.05);
}

.card-dark-gradient {
  position: absolute;
  inset: 0;
  background: linear-gradient(
    180deg,
    rgba(15, 23, 42, 0.12) 0%,
    rgba(15, 23, 42, 0.45) 45%,
    rgba(15, 23, 42, 0.88) 80%,
    rgba(15, 23, 42, 0.96) 100%
  );
  pointer-events: none;
}

.card-content-overlay {
  position: absolute;
  inset: 0;
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
  padding: 1.75rem;
  z-index: 2;
}

@media (min-width: 640px) {
  .card-content-overlay {
    padding: 2.25rem;
  }
}

.card-title {
  font-family: var(--font-sans);
  color: #ffffff !important;
  font-size: clamp(1.35rem, 2.2vw, 1.75rem);
  font-weight: 800;
  letter-spacing: -0.02em;
  margin: 0 0 0.5rem 0;
  text-shadow: 0 2px 4px rgba(0, 0, 0, 0.4);
}

.card-desc {
  color: rgba(255, 255, 255, 0.95);
  font-size: 0.925rem;
  line-height: 1.55;
  margin: 0 0 1.25rem 0;
  max-width: 44ch;
  text-shadow: 0 1px 2px rgba(0, 0, 0, 0.3);
}

.card-action-wrap {
  display: flex;
  align-items: center;
}

.craft-pill-btn {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  background-color: #ffffff;
  color: #0f172a !important;
  font-size: 0.875rem;
  font-weight: 700;
  padding: 0.65rem 1.25rem;
  border-radius: 9999px;
  text-decoration: none;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);
  transition: all 0.2s cubic-bezier(0.16, 1, 0.3, 1);
}

.craft-pill-btn:hover {
  background-color: var(--color-brand);
  color: #ffffff !important;
  transform: translateX(3px);
  box-shadow: 0 6px 16px rgba(76, 29, 149, 0.35);
}
</style>
