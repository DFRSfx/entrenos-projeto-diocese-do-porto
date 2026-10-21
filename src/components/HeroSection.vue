<script setup lang="ts">
import { RouterLink } from 'vue-router'
import { ArrowRight, MapPin, CheckCircle2, Heart } from 'lucide-vue-next'

const encounterImg = 'https://images.unsplash.com/photo-1516307365426-bea591f05011?auto=format&fit=crop&w=1200&q=85'

const commitments = [
  'Apoio humano: visitas, companhia e caminhadas',
  'Apoio digital: telemóveis, chamadas e segurança',
  '100% gratuito e com supervisão comunitária'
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
            <span class="badge-desktop">Paróquia de Sermonde (São Pedro) · Diocese do Porto</span>
            <span class="badge-mobile">Paróquia de Sermonde · Diocese do Porto</span>
          </span>
        </div>

        <h1 id="hero-title" class="hero-title" data-grid-avoid>
          Aproximamos os jovens e os mais velhos na nossa freguesia.
        </h1>

        <p class="hero-intro" data-grid-avoid>
          O <strong>EntreNós</strong> é uma proposta de intervenção comunitária do <strong>Grupo de Jovens de Sermonde</strong> para combater a solidão e a exclusão digital através do contacto humano, visitas de proximidade e entreajuda intergeracional.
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
          <RouterLink to="/participar#inscricao" class="btn btn-primary hero-btn">
            <span>Quero ser Voluntário</span>
            <ArrowRight :size="16" aria-hidden="true" />
          </RouterLink>

          <RouterLink to="/como-funciona" class="btn btn-secondary hero-btn">
            <span>Como Funciona o Apoio</span>
          </RouterLink>
        </div>

        <div class="hero-context-note" data-grid-avoid>
          <p>
            Proposta apresentada pelo Grupo de Jovens de Sermonde à 4.ª edição do concurso
            <em>«Atreve-te a Sonhar!»</em>, promovido pelo <strong>Secretariado da Pastoral Social da Diocese do Porto</strong>.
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
              <p class="caption-text">Visitas regulares em duplas ou grupo para escuta e companhia.</p>
            </div>
            <span class="editorial-caption-meta">Sermonde · Paróquia</span>
          </figcaption>
        </figure>
      </div>
    </div>
  </section>
</template>

<style scoped>
.hero-section {
  position: relative;
  background-color: var(--color-bg);
  padding: 3.5rem 0 4rem 0;
  border-bottom: 1px solid var(--color-border);
}

@media (min-width: 992px) {
  .hero-section {
    padding: 5rem 0 5.5rem 0;
  }
}

.hero-layout {
  display: grid;
  grid-template-columns: 1fr;
  gap: 2.5rem;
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
  align-items: flex-start;
}

.hero-tag-group {
  margin-bottom: 1.25rem;
}

.hero-badge {
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  font-weight: 600;
  font-size: 0.8rem;
  color: var(--color-primary);
  background-color: rgba(142, 60, 204, 0.08);
  border: 1px solid rgba(142, 60, 204, 0.2);
}

.badge-mobile {
  display: inline;
}

.badge-desktop {
  display: none;
}

@media (min-width: 640px) {
  .badge-mobile {
    display: none;
  }
  .badge-desktop {
    display: inline;
  }
}

.hero-title {
  font-size: clamp(2rem, 3.5vw, 2.85rem);
  font-weight: 800;
  line-height: 1.18;
  letter-spacing: -0.03em;
  color: var(--color-ink);
  margin-top: 0;
  margin-bottom: 1.25rem;
}

.hero-intro {
  font-size: clamp(1rem, 1.35vw, 1.15rem);
  line-height: 1.6;
  color: var(--color-ink-muted);
  margin-bottom: 1.5rem;
  max-width: 58ch;
}

.hero-commitments {
  list-style: none;
  padding: 0;
  margin: 0 0 1.75rem 0;
  display: flex;
  flex-direction: column;
  gap: 0.65rem;
}

.commitment-item {
  display: flex;
  align-items: center;
  gap: 0.65rem;
  font-size: 0.95rem;
  font-weight: 500;
  color: var(--color-ink);
}

.check-icon {
  color: var(--color-success);
  flex-shrink: 0;
}

.hero-actions {
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
  width: 100%;
}

@media (min-width: 480px) {
  .hero-actions {
    flex-direction: row;
    align-items: center;
    width: auto;
  }
}

.hero-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  padding: 0.85rem 1.65rem;
}

.hero-context-note {
  margin-top: 1.75rem;
  font-size: 0.8125rem;
  line-height: 1.5;
  color: var(--color-ink-muted);
  border-left: 2px solid var(--color-border);
  padding-left: 0.85rem;
}

.hero-context-note p {
  margin: 0;
}

.hero-media-wrapper {
  position: relative;
  width: 100%;
}

.editorial-figure {
  margin: 0;
  border-radius: var(--radius-md);
  overflow: hidden;
  box-shadow: 0 16px 36px -10px rgba(0, 0, 0, 0.12);
  border: 1px solid var(--color-border);
  background-color: var(--color-surface);
}

.editorial-img {
  width: 100%;
  height: auto;
  aspect-ratio: 4 / 3;
  object-fit: cover;
  display: block;
}

.editorial-caption {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0.85rem 1.25rem;
  background-color: var(--color-surface);
  border-top: 1px solid var(--color-border);
  font-size: 0.825rem;
}

.editorial-caption strong {
  display: block;
  color: var(--color-ink);
  font-weight: 600;
}

.caption-text {
  margin: 0;
  color: var(--color-ink-light);
  font-size: 0.775rem;
}

.editorial-caption-meta {
  font-family: var(--font-sans);
  font-size: 0.75rem;
  color: var(--color-ink-muted);
  font-weight: 600;
  background-color: var(--color-bg);
  padding: 0.2rem 0.5rem;
  border-radius: 4px;
  border: 1px solid var(--color-border);
  white-space: nowrap;
}
</style>
