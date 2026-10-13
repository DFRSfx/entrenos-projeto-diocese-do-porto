<script setup lang="ts">
import { RouterLink } from 'vue-router'
import { ArrowRight, MapPin, CheckCircle2, Heart } from 'lucide-vue-next'

const encounterImg = 'https://images.unsplash.com/photo-1516307365426-bea591f05011?auto=format&fit=crop&w=1200&q=85'

const commitments = [
  'Visitas semanais e conversas de proximidade',
  'Ajuda paciente com videochamadas e telemóvel',
  'Totalmente gratuito e com supervisão paroquial'
]
</script>

<template>
  <section class="hero-section" aria-labelledby="hero-title">
    <div class="container hero-layout">
      <!-- Coluna Editorial (Narrativa e Ações) -->
      <div class="hero-content">
        <div class="hero-tag-group" data-grid-avoid>
          <span class="badge-clean hero-badge">
            <MapPin :size="13" class="badge-icon" aria-hidden="true" />
            <span class="badge-desktop">Paróquia de São Pedro de Sermonde · Diocese do Porto</span>
            <span class="badge-mobile">Paróquia de Sermonde · Diocese do Porto</span>
          </span>
        </div>

        <h1 id="hero-title" class="hero-title" data-grid-avoid>
          Aproximamos os jovens e os mais velhos na nossa freguesia.
        </h1>

        <p class="hero-intro" data-grid-avoid>
          O <strong>EntreNós</strong> é um projeto de voluntariado paroquial que combate o isolamento social
          dos seniores em Sermonde através de encontros semanais, partilha de histórias e apoio descomplicado no uso do telemóvel.
        </p>

        <!-- Lista de Compromissos Rápidos -->
        <ul class="hero-commitments" data-grid-avoid>
          <li v-for="item in commitments" :key="item" class="commitment-item">
            <CheckCircle2 :size="18" class="check-icon" aria-hidden="true" />
            <span>{{ item }}</span>
          </li>
        </ul>

        <!-- Botões de Ação Adaptados a Mobile & Desktop -->
        <div class="hero-actions" data-grid-avoid>
          <RouterLink to="/participar" class="btn btn-primary hero-btn">
            <span>Quero ser Voluntário</span>
            <ArrowRight :size="16" aria-hidden="true" />
          </RouterLink>

          <RouterLink to="/como-funciona" class="btn btn-secondary hero-btn">
            <span>Como Funciona o Apoio</span>
          </RouterLink>
        </div>

        <div class="hero-context-note" data-grid-avoid>
          <p>
            Proposta apresentada pelo Grupo de Jovens de Sermonde ao concurso
            <em>"Atreve-te a Sonhar!"</em> do Secretariado Diocesano da Pastoral Juvenil (SDPJ Porto).
          </p>
        </div>
      </div>

      <!-- Coluna de Mídia Estruturada (Imagem com Legenda Semântica) -->
      <div class="hero-media-wrapper" data-grid-avoid>
        <figure class="editorial-figure">
          <img
            :src="encounterImg"
            alt="Jovem voluntário e senhora idosa conversando amigavelmente com afeto e proximidade humana"
            class="editorial-img"
            width="800"
            height="520"
            loading="eager"
          />
          <figcaption class="editorial-caption">
            <div>
              <strong>Encontros de Proximidade</strong>
              <p class="caption-text">Visitas regulares em duplas de voluntários para escuta e companhia.</p>
            </div>
            <span class="editorial-caption-meta">Sermonde · 2025</span>
          </figcaption>
        </figure>

        <!-- Cartão de Apoio Paroquial Rápido -->
        <div class="hero-subcard">
          <div class="subcard-icon" aria-hidden="true">
            <Heart :size="20" />
          </div>
          <div class="subcard-text">
            <strong>Conhece um idoso que viva sozinho em Sermonde?</strong>
            <p>A família ou vizinhos podem sinalizar com discrição e apoio da paróquia.</p>
            <RouterLink to="/pedir-apoio" class="subcard-link">
              Pedir apoio ou sinalizar familiar →
            </RouterLink>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.hero-section {
  padding: 3.25rem 0 3.75rem 0;
  background-color: transparent;
  border-bottom: 1px solid var(--color-border);
}

@media (min-width: 768px) {
  .hero-section {
    padding: 5.5rem 0 6rem 0;
  }
}

.hero-layout {
  display: grid;
  grid-template-columns: 1fr;
  gap: 2.75rem;
  align-items: center;
}

@media (min-width: 992px) {
  .hero-layout {
    grid-template-columns: 1.15fr 0.85fr;
    gap: 4rem;
  }
}

.hero-content {
  display: flex;
  flex-direction: column;
}

.hero-tag-group {
  margin-bottom: 1.25rem;
}

.hero-badge {
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  font-size: 0.8125rem;
  font-weight: 700;
  letter-spacing: -0.01em;
  padding: 0.35rem 0.75rem;
}

.badge-desktop {
  display: none;
}

.badge-mobile {
  display: inline;
}

@media (min-width: 640px) {
  .badge-desktop {
    display: inline;
  }
  .badge-mobile {
    display: none;
  }
}

.hero-title {
  font-size: clamp(2.15rem, 3.8vw, 3.35rem);
  line-height: 1.15;
  font-weight: 800;
  letter-spacing: -0.03em;
  color: var(--color-text);
  margin-bottom: 1.25rem;
}

.hero-intro {
  font-size: clamp(1.05rem, 1.3vw, 1.2rem);
  line-height: 1.6;
  color: var(--color-text-muted);
  margin-bottom: 1.75rem;
  max-width: 580px;
}

.hero-commitments {
  list-style: none;
  padding: 0;
  margin: 0 0 2rem 0;
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
}

.commitment-item {
  display: flex;
  align-items: center;
  gap: 0.65rem;
  font-size: 0.95rem;
  font-weight: 600;
  color: var(--color-text);
}

.check-icon {
  color: var(--color-brand);
  flex-shrink: 0;
}

.hero-actions {
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
  margin-bottom: 1.75rem;
}

@media (min-width: 480px) {
  .hero-actions {
    flex-direction: row;
    align-items: center;
  }
}

.hero-btn {
  justify-content: center;
  font-size: 0.95rem;
  padding: 0.8rem 1.6rem;
}

.hero-context-note {
  padding-top: 1.25rem;
  border-top: 1px solid var(--color-border);
}

.hero-context-note p {
  font-size: 0.8125rem;
  line-height: 1.5;
  color: var(--color-text-muted);
  margin: 0;
}

.hero-context-note em {
  font-style: italic;
  font-weight: 600;
  color: var(--color-brand-dark);
}

/* Coluna de Mídia Estruturada */
.hero-media-wrapper {
  display: flex;
  flex-direction: column;
  gap: 1.25rem;
}

.editorial-figure {
  margin: 0;
  border-radius: var(--radius-lg);
  overflow: hidden;
  border: 1px solid var(--color-border);
  background-color: var(--color-surface);
  box-shadow: var(--shadow-md);
}

.editorial-img {
  width: 100%;
  height: 320px;
  object-fit: cover;
  display: block;
}

@media (min-width: 768px) {
  .editorial-img {
    height: 380px;
  }
}

.editorial-caption {
  padding: 1rem 1.25rem;
  background-color: var(--color-surface);
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  gap: 1rem;
  border-top: 1px solid var(--color-border);
}

.editorial-caption strong {
  display: block;
  font-size: 0.9375rem;
  color: var(--color-text);
  margin-bottom: 0.2rem;
}

.caption-text {
  font-size: 0.8125rem;
  color: var(--color-text-muted);
  margin: 0;
}

.editorial-caption-meta {
  font-size: 0.75rem;
  font-weight: 700;
  color: var(--color-brand);
  white-space: nowrap;
}

/* Subcard Rápido */
.hero-subcard {
  display: flex;
  gap: 1rem;
  padding: 1.25rem;
  background-color: var(--color-surface);
  border: 1px solid var(--color-border);
  border-left: 4px solid var(--color-accent);
  border-radius: var(--radius-md);
  box-shadow: var(--shadow-sm);
}

.subcard-icon {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background-color: rgba(225, 29, 72, 0.1);
  color: var(--color-accent);
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.subcard-text strong {
  display: block;
  font-size: 0.875rem;
  color: var(--color-text);
  margin-bottom: 0.25rem;
}

.subcard-text p {
  font-size: 0.8125rem;
  color: var(--color-text-muted);
  margin: 0 0 0.5rem 0;
}

.subcard-link {
  font-size: 0.8125rem;
  font-weight: 700;
  color: var(--color-brand);
  text-decoration: none;
}

.subcard-link:hover {
  text-decoration: underline;
}
</style>
