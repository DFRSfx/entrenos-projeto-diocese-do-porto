<script setup lang="ts">
import SectionTitle from '@/components/SectionTitle.vue'
import {
  MessageCircle,
  Users,
  PhoneCall,
  Sparkles,
  CheckCircle2
} from '@lucide/vue'
import digitalImg from '@/assets/digital-inclusion.svg'

const activities = [
  {
    title: 'Conversa e Escuta Ativa',
    tag: 'Presencial · 1 a 2 horas',
    desc: 'Visitas regulares ao domicílio em duplas de jovens para ouvir memórias, partilhar o dia e quebrar o silêncio da casa.',
    icon: MessageCircle
  },
  {
    title: 'Caminhadas de Proximidade',
    tag: 'Ar Livre · Fim de Semana',
    desc: 'Passeios calmos pelo centro cívico ou adro da Igreja de Sermonde para apanhar ar fresco e conversar.',
    icon: Users
  },
  {
    title: 'Videochamadas com a Família',
    tag: 'Ligação Afetiva',
    desc: 'Apoio aos seniores para falarem com filhos e netos emigrados ou residentes noutros concelhos.',
    icon: PhoneCall
  },
  {
    title: 'Registo de Memórias e Tradições',
    tag: 'Património Humano',
    desc: 'Recolha voluntária de saberes, receitas antigas e episódios históricos de Sermonde contados na primeira pessoa.',
    icon: Sparkles
  }
]
</script>

<template>
  <section class="support-section" aria-labelledby="support-heading">
    <div class="container">
      <SectionTitle
        id="support-heading"
        kicker="Apoio Prático e Humano"
        title="O que fazem os voluntários no dia a dia"
        subtitle="Atividades simples, sem burocracia e orientadas para as necessidades reais de quem vive sozinho."
      />

      <div class="support-bento">
        <!-- Coluna de Destaque com Container Estruturado de Mídia Real -->
        <article class="bento-featured">
          <figure class="editorial-figure bento-figure">
            <img
              :src="digitalImg"
              alt="Voluntária jovem explicando pacientemente como fazer uma videochamada familiar num smartphone a um senhor idoso"
              class="editorial-img"
              width="800"
              height="520"
              loading="lazy"
            />
            <figcaption class="editorial-caption">
              <div>
                <strong>Apoio Prático no Telemóvel</strong>
                <p class="caption-text">Aprender sem pressas: videochamadas, mensagens e fotografias da família.</p>
              </div>
              <span class="editorial-caption-meta">Sessão Paroquial</span>
            </figcaption>
          </figure>

          <div class="featured-content">
            <h3 class="featured-title">Literacia Digital com Paciência e Carinho</h3>
            <p class="featured-desc">
              Não se trata de ensinar informática complexa, mas de devolver a autonomia aos seniores: atender uma chamada sem medo, carregar na fotografia dos netos ou ver o boletim paroquial no ecrã.
            </p>

            <ul class="featured-checklist">
              <li>
                <CheckCircle2 :size="15" class="check-icon" aria-hidden="true" />
                <span>Configurar contactos de emergência e familiares com foto</span>
              </li>
              <li>
                <CheckCircle2 :size="15" class="check-icon" aria-hidden="true" />
                <span>Aumentar o tamanho das letras no telemóvel para leitura confortável</span>
              </li>
              <li>
                <CheckCircle2 :size="15" class="check-icon" aria-hidden="true" />
                <span>Sessões individuais ou no espaço paroquial aos fins de semana</span>
              </li>
            </ul>
          </div>
        </article>

        <!-- Coluna Lateral: Lista Estruturada de Ações de Proximidade -->
        <div class="bento-list">
          <article
            v-for="item in activities"
            :key="item.title"
            class="bento-list-card"
          >
            <div class="card-icon-box" aria-hidden="true">
              <component :is="item.icon" :size="20" />
            </div>

            <div class="card-body">
              <div class="card-top-meta">
                <h4 class="card-title">{{ item.title }}</h4>
                <span class="card-tag">{{ item.tag }}</span>
              </div>
              <p class="card-desc">{{ item.desc }}</p>
            </div>
          </article>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.support-section {
  padding: 3.5rem 0;
  background-color: var(--color-bg);
  border-bottom: 1px solid var(--color-border);
}

@media (min-width: 768px) {
  .support-section {
    padding: 6rem 0;
  }
}

.support-bento {
  display: grid;
  grid-template-columns: 1fr;
  gap: 2rem;
}

@media (min-width: 1024px) {
  .support-bento {
    grid-template-columns: 1.15fr 1fr;
    gap: 3rem;
    align-items: start;
  }
}

/* Coluna em Destaque */
.bento-featured {
  background-color: #ffffff;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-lg);
  overflow: hidden;
  box-shadow: var(--shadow-subtle);
  display: flex;
  flex-direction: column;
}

.bento-figure {
  border-radius: 0;
  border: none;
  border-bottom: 1px solid var(--color-border);
  box-shadow: none;
}

.caption-text {
  font-size: 0.775rem;
  color: var(--color-text-muted);
  margin: 0.15rem 0 0 0;
}

.featured-content {
  padding: 1.5rem 1.25rem;
}

@media (min-width: 640px) {
  .featured-content {
    padding: 2.25rem 2rem;
  }
}

.featured-title {
  font-size: 1.15rem;
  font-weight: 700;
  color: var(--color-text);
  margin-bottom: 0.65rem;
}

@media (min-width: 640px) {
  .featured-title {
    font-size: 1.25rem;
  }
}

.featured-desc {
  font-size: 0.925rem;
  color: var(--color-text-muted);
  line-height: 1.6;
  margin-bottom: 1.25rem;
}

.featured-checklist {
  list-style: none;
  padding: 0;
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: 0.65rem;
}

.featured-checklist li {
  display: flex;
  align-items: flex-start;
  gap: 0.65rem;
  font-size: 0.85rem;
  color: var(--color-text);
  line-height: 1.5;
}

.check-icon {
  color: var(--color-brand);
  flex-shrink: 0;
  margin-top: 0.15rem;
}

/* Coluna Lateral */
.bento-list {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.bento-list-card {
  background-color: #ffffff;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-lg);
  padding: 1.25rem 1.25rem;
  display: flex;
  align-items: flex-start;
  gap: 1rem;
  box-shadow: var(--shadow-subtle);
  transition: border-color 0.15s ease;
}

@media (min-width: 640px) {
  .bento-list-card {
    padding: 1.5rem 1.5rem;
    gap: 1.25rem;
  }
}

.bento-list-card:hover {
  border-color: #cbd5e1;
}

.card-icon-box {
  width: 38px;
  height: 38px;
  border-radius: var(--radius-md);
  background-color: var(--color-brand-subtle);
  border: 1px solid var(--color-brand-border);
  color: var(--color-brand);
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.card-body {
  display: flex;
  flex-direction: column;
  gap: 0.35rem;
  flex-grow: 1;
}

.card-top-meta {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  justify-content: space-between;
  gap: 0.4rem;
}

.card-title {
  font-size: 0.975rem;
  font-weight: 700;
  color: var(--color-text);
  margin: 0;
}

.card-tag {
  font-size: 0.725rem;
  font-weight: 600;
  color: var(--color-brand);
  background-color: var(--color-brand-subtle);
  padding: 0.15rem 0.5rem;
  border-radius: var(--radius-xs);
}

.card-desc {
  font-size: 0.85rem;
  color: var(--color-text-muted);
  line-height: 1.5;
  margin: 0;
}
</style>
