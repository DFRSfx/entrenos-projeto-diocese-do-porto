<script setup lang="ts">
import { RouterLink } from 'vue-router'
import { ArrowRight, MapPin, CheckCircle2, Heart } from '@lucide/vue'
import encounterImg from '@/assets/intergenerational-encounter.svg'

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
        <div class="hero-tag-group">
          <span class="badge-clean hero-badge">
            <MapPin :size="13" class="badge-icon" aria-hidden="true" />
            <span class="badge-desktop">Paróquia de São Pedro de Sermonde · Diocese do Porto</span>
            <span class="badge-mobile">Paróquia de Sermonde · Diocese do Porto</span>
          </span>
        </div>

        <h1 id="hero-title" class="hero-title">
          Aproximamos os jovens e os mais velhos na nossa freguesia.
        </h1>

        <p class="hero-intro">
          O <strong>EntreNós</strong> é um projeto de voluntariado paroquial que combate o isolamento social
          dos seniores em Sermonde através de encontros semanais, partilha de histórias e apoio descomplicado no uso do telemóvel.
        </p>

        <!-- Lista de Compromissos Rápidos -->
        <ul class="hero-commitments">
          <li v-for="item in commitments" :key="item" class="commitment-item">
            <CheckCircle2 :size="18" class="check-icon" aria-hidden="true" />
            <span>{{ item }}</span>
          </li>
        </ul>

        <!-- Botões de Ação Adaptados a Mobile & Desktop -->
        <div class="hero-actions">
          <RouterLink to="/participar" class="btn btn-primary hero-btn">
            <span>Quero ser Voluntário</span>
            <ArrowRight :size="16" aria-hidden="true" />
          </RouterLink>

          <RouterLink to="/como-funciona" class="btn btn-secondary hero-btn">
            <span>Como Funciona o Apoio</span>
          </RouterLink>
        </div>

        <div class="hero-context-note">
          <p>
            Proposta apresentada pelo Grupo de Jovens de Sermonde ao concurso
            <em>"Atreve-te a Sonhar!"</em> do Secretariado Diocesano da Pastoral Juvenil (SDPJ Porto).
          </p>
        </div>
      </div>

      <!-- Coluna de Mídia Estruturada (Imagem Real com Legenda Semântica) -->
      <div class="hero-media-wrapper">
        <figure class="editorial-figure">
          <img
            :src="encounterImg"
            alt="Jovem voluntário e senhora idosa conversando amigavelmente num banco de jardim junto ao adro da Igreja Paroquial de São Pedro de Sermonde"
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
  background-color: var(--color-bg);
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

@media (min-width: 1024px) {
  .hero-layout {
    grid-template-columns: 1.15fr 1fr;
    gap: 4.5rem;
  }
}

.hero-content {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  text-align: left;
}

.hero-tag-group {
  margin-bottom: 1.25rem;
  width: 100%;
}

.hero-badge {
  font-size: 0.775rem;
  padding: 0.35rem 0.75rem;
}

.badge-icon {
  flex-shrink: 0;
}

.badge-desktop {
  display: none;
}

.badge-mobile {
  display: inline;
  white-space: nowrap;
}

@media (min-width: 580px) {
  .badge-desktop {
    display: inline;
  }
  .badge-mobile {
    display: none;
  }
}

.hero-title {
  font-size: 1.95rem;
  line-height: 1.2;
  margin-bottom: 1.15rem;
  color: var(--color-text);
}

@media (min-width: 640px) {
  .hero-title {
    font-size: 2.35rem;
  }
}

@media (min-width: 1024px) {
  .hero-title {
    font-size: clamp(2.35rem, 3.2vw, 3.2rem);
  }
}

.hero-intro {
  font-size: 1.05rem;
  color: var(--color-text-muted);
  line-height: 1.65;
  margin-bottom: 1.5rem;
  max-width: 580px;
}

.hero-intro strong {
  color: var(--color-brand);
  font-weight: 700;
}

.hero-commitments {
  list-style: none;
  padding: 0;
  margin: 0 0 2rem 0;
  display: flex;
  flex-direction: column;
  gap: 0.65rem;
  width: 100%;
}

.commitment-item {
  display: flex;
  align-items: flex-start;
  gap: 0.65rem;
  font-size: 0.925rem;
  color: var(--color-text);
  font-weight: 500;
  line-height: 1.5;
}

.check-icon {
  color: var(--color-brand);
  flex-shrink: 0;
  margin-top: 0.15rem;
}

.hero-actions {
  display: flex;
  flex-direction: column;
  width: 100%;
  gap: 0.75rem;
  margin-bottom: 2rem;
}

@media (min-width: 520px) {
  .hero-actions {
    flex-direction: row;
    width: auto;
    gap: 1rem;
  }
}

.hero-btn {
  font-size: 0.95rem;
  padding: 0.8rem 1.5rem;
  width: 100%;
  justify-content: center;
}

@media (min-width: 520px) {
  .hero-btn {
    width: auto;
  }
}

.hero-context-note {
  padding-top: 1.25rem;
  border-top: 1px solid var(--color-border);
  width: 100%;
}

.hero-context-note p {
  font-size: 0.8125rem;
  color: var(--color-text-light);
  line-height: 1.55;
  margin: 0;
}

.hero-context-note em {
  font-style: italic;
  color: var(--color-text);
}

/* Coluna de Mídia Estruturada */
.hero-media-wrapper {
  display: flex;
  flex-direction: column;
  gap: 1.25rem;
  width: 100%;
}

.caption-text {
  font-size: 0.775rem;
  color: var(--color-text-muted);
  margin: 0.15rem 0 0 0;
}

.hero-subcard {
  background-color: var(--color-bg-alt);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-lg);
  padding: 1.25rem 1.25rem;
  display: flex;
  align-items: flex-start;
  gap: 0.85rem;
}

@media (min-width: 640px) {
  .hero-subcard {
    padding: 1.25rem 1.5rem;
    gap: 1rem;
  }
}

.subcard-icon {
  color: var(--color-brand);
  background-color: var(--color-brand-subtle);
  border: 1px solid var(--color-brand-border);
  width: 36px;
  height: 36px;
  border-radius: var(--radius-sm);
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.subcard-text {
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
}

.subcard-text strong {
  font-size: 0.925rem;
  color: var(--color-text);
  line-height: 1.35;
}

.subcard-text p {
  font-size: 0.85rem;
  color: var(--color-text-muted);
  margin: 0;
  line-height: 1.5;
}

.subcard-link {
  font-size: 0.85rem;
  font-weight: 700;
  color: var(--color-brand);
  text-decoration: none;
  margin-top: 0.25rem;
}

.subcard-link:hover {
  text-decoration: underline;
}
</style>
