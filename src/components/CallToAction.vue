<script setup lang="ts">
import { RouterLink } from 'vue-router'
import { ArrowRight, Church } from '@lucide/vue'
</script>

<template>
  <section class="cta-section" aria-labelledby="cta-heading">
    <div class="container">
      <div class="card-clean cta-box">
        <div class="cta-content">
          <span class="badge-clean">Comunidade de Sermonde</span>
          <h2 id="cta-heading" class="cta-title">
            Dizer olá e escutar com carinho transforma vidas.
          </h2>
          <p class="cta-desc">
            Se és jovem e queres partilhar algumas horas por semana, ou se conheces alguém idoso que precisa de companhia e apoio no telemóvel, junta-te a nós.
          </p>

          <div class="cta-buttons">
            <RouterLink to="/participar" class="btn btn-primary cta-main-btn">
              <span>Inscrever como Voluntário</span>
              <ArrowRight :size="18" aria-hidden="true" />
            </RouterLink>

            <RouterLink to="/pedir-apoio" class="btn btn-secondary">
              <span>Pedir Apoio para Familiar</span>
            </RouterLink>
          </div>
        </div>

        <div class="cta-aside">
          <div class="contact-box-mini">
            <div class="parish-lead">
              <Church :size="20" class="parish-lead-icon" aria-hidden="true" />
              <h3 class="contact-title">Grupo de Jovens de Sermonde</h3>
            </div>
            <p class="contact-text">
              Podes falar diretamente com os animadores do grupo após as celebrações comunitárias ou contactar o cartório paroquial.
            </p>
            <RouterLink to="/sobre" class="contact-link">
              Conhecer a história do projeto →
            </RouterLink>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.cta-section {
  padding: 5.5rem 0;
  background-color: var(--color-bg-alt);
  border-bottom: 1px solid var(--color-border);
}

.cta-box {
  background-color: #ffffff;
  padding: 3.5rem 3rem;
  display: grid;
  grid-template-columns: 1fr;
  gap: 3rem;
  border-left: 5px solid var(--color-brand);
}

@media (max-width: 640px) {
  .cta-box {
    padding: 2rem 1.5rem;
  }
}

@media (min-width: 960px) {
  .cta-box {
    grid-template-columns: 1.5fr 1fr;
    align-items: center;
  }
}

.cta-title {
  font-size: clamp(1.6rem, 2.5vw, 2.2rem);
  color: var(--color-text);
  margin-top: 0.75rem;
  margin-bottom: 0.85rem;
  line-height: 1.25;
}

.cta-desc {
  font-size: 1.05rem;
  color: var(--color-text-muted);
  line-height: 1.65;
  margin-bottom: 2rem;
  max-width: 600px;
}

.cta-buttons {
  display: flex;
  flex-wrap: wrap;
  gap: 1rem;
}

.cta-main-btn {
  font-size: 1rem;
  padding: 0.75rem 1.5rem;
}

/* Coluna Lateral */
.contact-box-mini {
  background-color: var(--color-brand-subtle);
  border: 1px solid var(--color-brand-border);
  border-radius: var(--radius-md);
  padding: 2rem;
}

.parish-lead {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  margin-bottom: 0.5rem;
}

.parish-lead-icon {
  color: var(--color-brand);
}

.contact-title {
  font-size: 1.1rem;
  color: var(--color-brand-dark);
  margin: 0;
}

.contact-text {
  font-size: 0.925rem;
  color: var(--color-text-muted);
  line-height: 1.6;
  margin-bottom: 1.25rem;
}

.contact-link {
  font-size: 0.885rem;
  font-weight: 700;
  color: var(--color-brand);
  text-decoration: none;
}

.contact-link:hover {
  text-decoration: underline;
}
</style>
