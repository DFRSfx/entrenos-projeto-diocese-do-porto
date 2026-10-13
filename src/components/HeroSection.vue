<script setup lang="ts">
import { RouterLink } from 'vue-router'
import { ArrowRight, MapPin, CheckCircle2, Heart } from 'lucide-vue-next'
import GridPulse from '@/components/GridPulse.vue'
import encounterImg from '@/assets/intergenerational-encounter.svg'

const commitments = [
  'Visitas semanais e conversas de proximidade',
  'Ajuda paciente com videochamadas e telemóvel',
  'Totalmente gratuito e com supervisão paroquial'
]
</script>

<template>
  <section class="hero-section relative isolate overflow-hidden" aria-labelledby="hero-title">
    <!-- GridPulse Interativo: Reage ao cursor com pulso suave de cor sem quebrar o contraste -->
    <GridPulse :cell="28" :reach="2.5" :ambient="2" avoid="[data-grid-avoid]" />

    <div class="container hero-layout relative z-10">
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
    grid-template-columns: 1.15fr 0.85fr;
    gap: 4rem;
  }
}

.hero-content {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}

.hero-tag-group {
  display: flex;
}

.hero-badge {
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
  background-color: var(--color-brand-subtle);
  color: var(--color-brand);
  border: 1px solid var(--color-brand-border);
  padding: 0.35rem 0.75rem;
  border-radius: var(--radius-full);
  font-size: 0.8125rem;
  font-weight: 600;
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

.badge-icon {
  flex-shrink: 0;
}

.hero-title {
  font-family: var(--font-sans);
  font-size: clamp(2rem, 3.8vw, 3.25rem);
  font-weight: 800;
  line-height: 1.15;
  letter-spacing: -0.03em;
  color: var(--color-text);
  margin: 0;
}

.hero-intro {
  font-size: 1.0625rem;
  line-height: 1.68;
  color: var(--color-text-muted);
  margin: 0;
  max-width: 580px;
}

.hero-intro strong {
  color: var(--color-brand);
  font-weight: 700;
}

.hero-commitments {
  list-style: none;
  padding: 0;
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: 0.65rem;
}

.commitment-item {
  display: flex;
  align-items: center;
  gap: 0.6rem;
  font-size: 0.9375rem;
  color: var(--color-text);
  font-weight: 500;
}

.check-icon {
  color: var(--color-brand);
  flex-shrink: 0;
}

.hero-actions {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
  margin-top: 0.5rem;
}

@media (min-width: 540px) {
  .hero-actions {
    flex-direction: row;
    align-items: center;
  }
}

.hero-btn {
  width: 100%;
  justify-content: center;
  min-height: 48px;
}

@media (min-width: 540px) {
  .hero-btn {
    width: auto;
  }
}

.hero-context-note {
  font-size: 0.8125rem;
  color: var(--color-text-subtle);
  border-top: 1px solid var(--color-border);
  padding-top: 1rem;
}

.hero-context-note p {
  margin: 0;
  line-height: 1.5;
}

.hero-context-note em {
  font-style: italic;
  color: var(--color-text);
}

/* Coluna de Mídia */
.hero-media-wrapper {
  display: flex;
  flex-direction: column;
  gap: 1.25rem;
}

.editorial-figure {
  margin: 0;
  background-color: #ffffff;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-lg);
  overflow: hidden;
  box-shadow: var(--shadow-card);
}

.editorial-img {
  width: 100%;
  height: auto;
  display: block;
  object-fit: cover;
  background-color: var(--color-bg-alt);
}

.editorial-caption {
  padding: 0.875rem 1.25rem;
  background-color: #ffffff;
  border-top: 1px solid var(--color-border);
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
}

.editorial-caption strong {
  display: block;
  font-size: 0.875rem;
  font-weight: 700;
  color: var(--color-text);
}

.caption-text {
  font-size: 0.775rem;
  color: var(--color-text-muted);
  margin: 0.15rem 0 0 0;
}

.editorial-caption-meta {
  font-size: 0.75rem;
  font-weight: 600;
  color: var(--color-brand);
  background-color: var(--color-brand-subtle);
  padding: 0.2rem 0.5rem;
  border-radius: var(--radius-sm);
  white-space: nowrap;
}

/* Subcard de Apoio Paroquial */
.hero-subcard {
  display: flex;
  gap: 1rem;
  align-items: flex-start;
  padding: 1.15rem 1.25rem;
  background-color: #ffffff;
  border: 1px solid var(--color-border);
  border-left: 3px solid var(--color-brand);
  border-radius: var(--radius-md);
  box-shadow: var(--shadow-subtle);
}

.subcard-icon {
  color: var(--color-brand);
  flex-shrink: 0;
  margin-top: 0.1rem;
}

.subcard-text {
  font-size: 0.845rem;
}

.subcard-text strong {
  display: block;
  color: var(--color-text);
  margin-bottom: 0.25rem;
}

.subcard-text p {
  color: var(--color-text-muted);
  margin: 0 0 0.5rem 0;
  line-height: 1.45;
}

.subcard-link {
  font-weight: 700;
  color: var(--color-brand);
  text-decoration: none;
  font-size: 0.8125rem;
  display: inline-block;
}

.subcard-link:hover {
  text-decoration: underline;
}
</style>
