<script setup lang="ts">
import { RouterLink } from 'vue-router'
import { HeartHandshake, ArrowRight, Info } from '@lucide/vue'
</script>

<template>
  <section class="cta-section" aria-labelledby="cta-heading">
    <div class="container">
      <div class="cta-banner">
        <div class="cta-icon-wrapper" aria-hidden="true">
          <HeartHandshake :size="36" />
        </div>

        <h2 id="cta-heading" class="cta-title">
          Uma comunidade mais próxima começa com um gesto simples.
        </h2>

        <p class="cta-description">
          O EntreNós pretende transformar tempo disponível em presença, conhecimento em ajuda
          e tecnologia em proximidade real entre gerações em Sermonde.
        </p>

        <div class="cta-buttons">
          <RouterLink to="/participar" class="btn btn-primary cta-btn">
            <span>Quero participar</span>
            <ArrowRight :size="18" aria-hidden="true" />
          </RouterLink>

          <RouterLink to="/sobre" class="btn btn-subtle cta-btn">
            <Info :size="18" aria-hidden="true" />
            <span>Saber mais sobre o projeto</span>
          </RouterLink>
        </div>

        <p class="cta-disclaimer">
          Fase de candidatura ao Concurso "Atreve-te a Sonhar!" · Inscrições operacionais abertas após validação institucional.
        </p>
      </div>
    </div>
  </section>
</template>

<style scoped>
.cta-section {
  padding: 5rem 0 3.5rem 0;
  background-color: var(--color-bg);
}

.cta-banner {
  background: linear-gradient(135deg, var(--color-primary-dark) 0%, #35154f 100%);
  color: #ffffff;
  border-radius: var(--radius-lg);
  padding: 3.5rem 2rem;
  text-align: center;
  box-shadow: var(--shadow-lg);
  display: flex;
  flex-direction: column;
  align-items: center;
  position: relative;
  overflow: hidden;
}

.cta-banner::before {
  content: '';
  position: absolute;
  top: -50%;
  right: -20%;
  width: 400px;
  height: 400px;
  border-radius: 50%;
  background: radial-gradient(circle, rgba(214, 79, 139, 0.3) 0%, transparent 70%);
  pointer-events: none;
}

.cta-icon-wrapper {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 72px;
  height: 72px;
  border-radius: 20px;
  background-color: rgba(255, 255, 255, 0.12);
  color: #ffccd5;
  margin-bottom: 1.5rem;
  border: 1px solid rgba(255, 255, 255, 0.2);
}

.cta-title {
  color: #ffffff;
  font-size: clamp(1.85rem, 3.5vw, 2.5rem);
  font-weight: 800;
  line-height: 1.2;
  margin-bottom: 1rem;
  max-width: 760px;
  letter-spacing: -0.02em;
}

.cta-description {
  font-size: clamp(1.05rem, 1.8vw, 1.2rem);
  color: #ede7f2;
  line-height: 1.6;
  max-width: 680px;
  margin-bottom: 2.25rem;
}

.cta-buttons {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: center;
  gap: 1rem;
  margin-bottom: 2rem;
}

.cta-btn {
  font-size: 1.05rem;
  padding: 0.85rem 1.85rem;
}

.cta-disclaimer {
  font-size: 0.85rem;
  color: #cfc2d8;
  margin: 0;
  max-width: 600px;
  line-height: 1.5;
}
</style>
