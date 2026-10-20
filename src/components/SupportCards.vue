<script setup lang="ts">
import { RouterLink } from 'vue-router'
import { ArrowRight, Users, Smartphone, HeartHandshake, ShieldCheck } from 'lucide-vue-next'
</script>

<template>
  <section class="support-cards-section" aria-labelledby="pilares-apoio-title">
    <div class="content-wrap">
      
      <!-- Cabeçalho de Secção com Tipografia Editorial e Kicker -->
      <div class="section-kicker-header">
        <span class="editorial-kicker">Ação Comunitária Direta</span>
        <h2 id="pilares-apoio-title" class="editorial-title">
          Dois eixos de proximidade para quem vive em Sermonde
        </h2>
        <p class="editorial-lead">
          O projeto EntreNós combate o isolamento social valorizando a história dos mais velhos e ensinando competências digitais úteis, sempre em ambiente comunitário acolhedor.
        </p>
      </div>

      <!-- Grelha Editorial de 2 Cartões de Apoio de Grande Formato -->
      <div class="cards-grid">
        
        <!-- Cartão 1: Encontros & Partilha Intergeracional -->
        <article class="craft-card culture-card">
          <div class="card-bg-layer" style="background-image: url('https://images.unsplash.com/photo-1511632765486-a01980e01a18?auto=format&fit=crop&w=1200&q=80')"></div>
          <div class="card-scrim-layer"></div>
          
          <div class="card-badges-top">
            <span class="craft-badge badge-culture">12 Workshops</span>
            <span class="craft-badge badge-parish">Centro Social</span>
          </div>
          
          <div class="card-content-overlay">
            <h3 class="card-title">
              Encontros de Cultura &amp; Vivências
            </h3>
            <p class="card-desc">
              Sessões com música tradicional, cantares da Tuna Juvenil, memórias com a Sermonde Cultural e partilha de histórias de vida com a Tenda do Encontro.
            </p>
            <div class="card-action-wrap">
              <RouterLink
                to="/como-funciona"
                class="craft-pill-btn"
              >
                <span>Ver os 12 Workshops</span>
                <ArrowRight :size="16" aria-hidden="true" />
              </RouterLink>
            </div>
          </div>
        </article>

        <!-- Cartão 2: Apoio Digital Sem Medos no Telemóvel -->
        <article class="craft-card digital-card">
          <div class="card-bg-layer" style="background-image: url('https://images.unsplash.com/photo-1581579438747-1dc8d17bbce4?auto=format&fit=crop&w=1200&q=80')"></div>
          <div class="card-scrim-layer"></div>
          
          <div class="card-badges-top">
            <span class="craft-badge badge-digital">1 Jovem por Sénior</span>
            <span class="craft-badge badge-safety">100% Gratuito</span>
          </div>
          
          <div class="card-content-overlay">
            <h3 class="card-title">
              Apoio Digital Sem Medos
            </h3>
            <p class="card-desc">
              Oficinas mensais no telemóvel para aprender a fazer videochamadas com a família, aumentar a letra e guardar contactos úteis com tranquilidade.
            </p>
            <div class="card-action-wrap">
              <RouterLink
                to="/participar?modo=apoio"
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
.support-cards-section {
  padding: 5rem 0;
  background-color: #fafaf9;
  border-top: 1px solid #f0f0ee;
  border-bottom: 1px solid #f0f0ee;
}

.section-kicker-header {
  max-width: 48rem;
  margin-bottom: 3.5rem;
}

.editorial-kicker {
  display: inline-block;
  font-family: var(--font-mono);
  font-size: 0.72rem;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: #7c3aed;
  margin-bottom: 0.75rem;
}

.editorial-title {
  font-size: clamp(1.75rem, 3.5vw, 2.5rem);
  font-weight: 800;
  color: #1c1917;
  letter-spacing: -0.02em;
  line-height: 1.15;
  margin: 0 0 1rem 0;
}

.editorial-lead {
  font-size: 1.05rem;
  color: #57534e;
  line-height: 1.6;
  margin: 0;
}

.cards-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 2rem;
}

@media (min-width: 768px) {
  .cards-grid {
    grid-template-columns: repeat(2, 1fr);
    gap: 2.5rem;
  }
}

.craft-card {
  position: relative;
  border-radius: 1.5rem;
  overflow: hidden;
  height: 28rem;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  padding: 2rem;
  box-shadow: 0 10px 25px -5px rgba(0, 0, 0, 0.08), 0 8px 10px -6px rgba(0, 0, 0, 0.04);
  transition: transform 0.3s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.3s ease;
}

.craft-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 20px 35px -10px rgba(0, 0, 0, 0.15), 0 10px 15px -5px rgba(0, 0, 0, 0.06);
}

.card-bg-layer {
  position: absolute;
  inset: 0;
  background-size: cover;
  background-position: center;
  transition: transform 0.6s cubic-bezier(0.16, 1, 0.3, 1);
  z-index: 1;
}

.craft-card:hover .card-bg-layer {
  transform: scale(1.04);
}

.card-scrim-layer {
  position: absolute;
  inset: 0;
  background: linear-gradient(
    to bottom,
    rgba(15, 23, 42, 0.3) 0%,
    rgba(15, 23, 42, 0.6) 40%,
    rgba(15, 23, 42, 0.95) 100%
  );
  z-index: 2;
}

.card-badges-top {
  position: relative;
  z-index: 3;
  display: flex;
  gap: 0.5rem;
  flex-wrap: wrap;
}

.craft-badge {
  font-family: var(--font-mono);
  font-size: 0.68rem;
  font-weight: 700;
  letter-spacing: 0.04em;
  padding: 0.3rem 0.65rem;
  border-radius: 9999px;
  backdrop-filter: blur(8px);
}

.badge-culture {
  background-color: rgba(234, 88, 12, 0.85);
  color: #ffffff;
}

.badge-parish {
  background-color: rgba(255, 255, 255, 0.2);
  color: #ffffff;
  border: 1px solid rgba(255, 255, 255, 0.3);
}

.badge-digital {
  background-color: rgba(124, 58, 237, 0.85);
  color: #ffffff;
}

.badge-safety {
  background-color: rgba(16, 185, 129, 0.85);
  color: #ffffff;
}

.card-content-overlay {
  position: relative;
  z-index: 3;
}

.card-title {
  color: #ffffff;
  font-size: 1.5rem;
  font-weight: 800;
  letter-spacing: -0.01em;
  line-height: 1.25;
  margin: 0 0 0.75rem 0;
}

.card-desc {
  color: #e2e8f0;
  font-size: 0.92rem;
  line-height: 1.5;
  margin: 0 0 1.5rem 0;
  text-shadow: 0 1px 2px rgba(0, 0, 0, 0.3);
}

.card-action-wrap {
  display: flex;
}

.craft-pill-btn {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  background-color: #ffffff;
  color: #0f172a;
  font-size: 0.85rem;
  font-weight: 700;
  padding: 0.65rem 1.25rem;
  border-radius: 9999px;
  text-decoration: none;
  transition: all 0.2s ease;
  box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.2);
}

.craft-pill-btn:hover {
  background-color: #f1f5f9;
  color: #6d28d9;
  transform: translateX(2px);
}
</style>
