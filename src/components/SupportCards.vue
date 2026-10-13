<script setup lang="ts">
import { RouterLink } from 'vue-router'
import { ArrowRight } from 'lucide-vue-next'
</script>

<template>
  <section class="support-craft-section relative isolate w-full overflow-hidden" aria-labelledby="craft-heading">
    <div class="relative z-10 mx-auto flex max-w-6xl flex-col px-6 py-20 sm:py-28 gap-12 sm:gap-16">
      
      <!-- Top Grid: Título Expressivo e Prova Social Humana -->
      <div class="grid grid-cols-1 items-start lg:grid-cols-2 gap-10 lg:gap-16">
        <div>
          <span class="inline-block text-xs font-bold uppercase tracking-wider text-purple-800 bg-purple-100 px-3.5 py-1 rounded-full mb-3.5 border border-purple-200">
            Eixos de Proximidade
          </span>
          <h2 id="craft-heading" class="craft-main-heading">
            A presença viva e o cuidado em cada encontro
          </h2>
        </div>

        <div class="flex flex-col items-start gap-5">
          <p class="craft-top-desc">
            Atividades simples, regulares e sem burocracias para quebrar a solidão dos seniores de Sermonde, promovidas com entusiasmo pelos jovens da nossa paróquia.
          </p>
          <div class="flex flex-col items-start gap-3">
            <p class="text-slate-900 text-sm font-semibold">Grupo de Jovens de Sermonde · Presença ativa</p>
            <div class="flex -space-x-2.5">
              <span class="relative flex shrink-0 overflow-hidden rounded-full ring-white size-9 ring-2 shadow-sm">
                <img class="aspect-square h-full w-full object-cover" alt="Voluntária da Paróquia" src="https://cdn.21st.dev/assets/mirror/35/35e88d6df4352adfe86dbd6d4e74293990ddd3badd8b317aa098176c64df65bd.jpg">
              </span>
              <span class="relative flex shrink-0 overflow-hidden rounded-full ring-white size-9 ring-2 shadow-sm">
                <img class="aspect-square h-full w-full object-cover" alt="Voluntário Jovem" src="https://cdn.21st.dev/assets/mirror/6d/6d76c261198390e80a6448b6dd6bf68179bda789fe2ec98ae29a8127b011334d.jpg">
              </span>
              <span class="relative flex shrink-0 overflow-hidden rounded-full ring-white size-9 ring-2 shadow-sm">
                <img class="aspect-square h-full w-full object-cover" alt="Animadora de Jovens" src="https://cdn.21st.dev/assets/mirror/3b/3b8932f3a4d8063b129c8e624a531db16ea71cdcde0555425419aef2da5615d7.jpg">
              </span>
            </div>
          </div>
        </div>
      </div>

      <!-- Bottom Grid: Cartões 16/10 com Fotografias Reais, Overlay Escuro e Texto Nitidamente Branco -->
      <div class="w-full">
        <div class="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          
          <!-- Card 1: Encontros de Proximidade -->
          <article class="craft-photo-card group">
            <img
              alt="Voluntários em visita de companhia e conversa acolhedora com uma senhora sénior"
              decoding="async"
              class="card-bg-image"
              src="https://images.unsplash.com/photo-1576765608535-5f04d1e3f289?auto=format&fit=crop&w=1200&h=800&q=85"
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

          <!-- Card 2: Apoio Digital Paciente -->
          <article class="craft-photo-card group">
            <img
              alt="Sénior aprendendo com calma e alegria a utilizar o smartphone para comunicar com a família"
              decoding="async"
              class="card-bg-image"
              src="https://images.unsplash.com/photo-1581579438747-1dc8d17bbce4?auto=format&fit=crop&w=1200&h=800&q=85"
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

    </div>
  </section>
</template>

<style scoped>
.support-craft-section {
  font-family: var(--font-sans);
  background-color: transparent;
  border-bottom: 1px solid var(--color-border);
}

.craft-main-heading {
  font-family: var(--font-sans);
  font-weight: 800;
  letter-spacing: -0.03em;
  color: #0f172a;
  font-size: clamp(2rem, 3.2vw, 3rem);
  line-height: 1.15;
  margin: 0;
}

.craft-top-desc {
  color: #475569;
  font-size: 1.05rem;
  line-height: 1.65;
  max-width: 440px;
  margin: 0;
}

/* ==========================================================================
   Cartões Fotográficos Estilo 21st.dev com 100% Legibilidade e Ergonomia
   ========================================================================== */
.craft-photo-card {
  position: relative;
  isolation: isolate;
  width: 100%;
  min-height: 420px;
  border-radius: 1rem;
  overflow: hidden;
  box-shadow: 0 10px 25px -5px rgba(15, 23, 42, 0.15), 0 8px 10px -6px rgba(15, 23, 42, 0.1);
  border: 1px solid rgba(15, 23, 42, 0.12);
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
}

@media (min-width: 768px) {
  .craft-photo-card {
    min-height: 440px;
  }
}

/* Imagem de Fundo Fotográfica Real */
.card-bg-image {
  position: absolute;
  inset: 0;
  z-index: -10;
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.6s cubic-bezier(0.16, 1, 0.3, 1);
}

.craft-photo-card:hover .card-bg-image {
  transform: scale(1.05);
}

/* Overlay Gradiente Escuro Robusto (Garante Contraste WCAG AAA no Texto) */
.card-dark-gradient {
  position: absolute;
  inset: 0;
  z-index: -5;
  background: linear-gradient(
    180deg,
    rgba(10, 15, 30, 0.15) 0%,
    rgba(10, 15, 30, 0.5) 40%,
    rgba(10, 15, 30, 0.88) 75%,
    rgba(10, 15, 30, 0.98) 100%
  );
}

/* Conteúdo Sobreposto */
.card-content-overlay {
  position: relative;
  z-index: 10;
  padding: 2.25rem 2rem 2.25rem 2rem;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
}

@media (min-width: 640px) {
  .card-content-overlay {
    padding: 2.75rem 2.25rem 2.5rem 2.25rem;
  }
}

/* Título e Texto Rigorosamente Brancos com Text-Shadow Sutil */
.card-title {
  color: #ffffff !important;
  font-family: var(--font-sans) !important;
  font-size: clamp(1.4rem, 2.2vw, 1.85rem) !important;
  font-weight: 800 !important;
  letter-spacing: -0.025em !important;
  line-height: 1.25 !important;
  margin: 0 0 0.65rem 0 !important;
  text-shadow: 0 2px 4px rgba(0, 0, 0, 0.6);
}

.card-desc {
  color: rgba(255, 255, 255, 0.92) !important;
  font-size: 0.95rem !important;
  line-height: 1.62 !important;
  max-width: 460px !important;
  margin: 0 0 1.5rem 0 !important;
  text-shadow: 0 1px 3px rgba(0, 0, 0, 0.5);
}

.card-action-wrap {
  width: 100%;
}

/* Botão Pílula Branco Perfeitamente Contido */
.craft-pill-btn {
  display: inline-flex !important;
  align-items: center !important;
  justify-content: center !important;
  gap: 0.6rem !important;
  white-space: nowrap !important;
  font-family: var(--font-sans) !important;
  font-size: 0.925rem !important;
  font-weight: 700 !important;
  min-height: 44px !important;
  padding: 0.65rem 1.45rem !important;
  border-radius: 9999px !important;
  background-color: #ffffff !important;
  color: #0f172a !important;
  box-shadow: 0 4px 14px rgba(0, 0, 0, 0.25) !important;
  text-decoration: none !important;
  border: 1px solid rgba(255, 255, 255, 0.4) !important;
  transition: all 0.2s cubic-bezier(0.16, 1, 0.3, 1) !important;
}

.craft-pill-btn:hover {
  background-color: #f8fafc !important;
  color: #4c1d95 !important;
  transform: translateY(-2px) scale(1.02) !important;
  box-shadow: 0 8px 20px rgba(0, 0, 0, 0.3) !important;
}

.craft-pill-btn:active {
  transform: scale(0.98) !important;
}
</style>
