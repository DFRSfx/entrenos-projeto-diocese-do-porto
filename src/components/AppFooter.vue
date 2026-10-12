<script setup lang="ts">
import { RouterLink } from 'vue-router'
import { NAVIGATION_ITEMS, INSTITUTIONAL_INFO } from '@/data/siteContent'
import { HeartHandshake, ShieldAlert, Sparkles, MapPin } from '@lucide/vue'

const currentYear = new Date().getFullYear()
</script>

<template>
  <footer class="app-footer">
    <div class="container footer-container">
      <div class="footer-grid">
        <!-- Brand & Context Column -->
        <div class="footer-col brand-col">
          <div class="footer-brand">
            <div class="brand-badge" aria-hidden="true">
              <HeartHandshake :size="20" />
            </div>
            <div>
              <span class="brand-name">EntreNós</span>
              <p class="brand-tagline">
                Rede de proximidade para combater a solidão e a exclusão digital.
              </p>
            </div>
          </div>

          <div class="entity-info">
            <p class="entity-lead">
              <strong>{{ INSTITUTIONAL_INFO.group }}</strong>
            </p>
            <p class="entity-sub">
              {{ INSTITUTIONAL_INFO.parish }}
            </p>
            <div class="location-pill">
              <MapPin :size="15" aria-hidden="true" />
              <span>{{ INSTITUTIONAL_INFO.community }} · {{ INSTITUTIONAL_INFO.municipality }}</span>
            </div>
          </div>
        </div>

        <!-- Quick Links Column -->
        <div class="footer-col">
          <h2 class="footer-heading">Navegação</h2>
          <ul class="footer-links">
            <li v-for="item in NAVIGATION_ITEMS" :key="item.to">
              <RouterLink :to="item.to" class="footer-link">
                {{ item.label }}
              </RouterLink>
            </li>
            <li>
              <RouterLink to="/pedir-apoio" class="footer-link">
                Pedir apoio
              </RouterLink>
            </li>
            <li>
              <RouterLink to="/demo" class="footer-link highlight">
                Área de demonstração
              </RouterLink>
            </li>
          </ul>
        </div>

        <!-- Institutional & Safety Notice Column -->
        <div class="footer-col disclaimer-col">
          <h2 class="footer-heading">Aviso & Limites do Projeto</h2>
          <div class="disclaimer-card">
            <div class="disclaimer-header">
              <ShieldAlert :size="18" class="disclaimer-icon" aria-hidden="true" />
              <strong class="disclaimer-title">Website demonstrativo</strong>
            </div>
            <p class="disclaimer-text">
              Este sítio é um protótipo para a candidatura ao
              <em>{{ INSTITUTIONAL_INFO.contest }}</em> promovido pela {{ INSTITUTIONAL_INFO.organizer }}.
              Não recolhe dados pessoais nem processa pedidos reais de apoio nesta fase.
            </p>
            <p class="disclaimer-boundary">
              <strong>Aviso de emergência:</strong> O EntreNós não substitui cuidados de saúde, apoio social
              profissional, proteção civil ou serviços de emergência (112).
            </p>
          </div>
        </div>
      </div>

      <div class="footer-bottom">
        <p class="copyright">
          © {{ currentYear }} EntreNós · Desenvolvido com Vue 3 & TypeScript para a comunidade de Sermonde.
        </p>
        <div class="footer-badges">
          <span class="badge-item">
            <Sparkles :size="14" aria-hidden="true" />
            <span>A tecnologia apoia. As pessoas cuidam.</span>
          </span>
        </div>
      </div>
    </div>
  </footer>
</template>

<style scoped>
.app-footer {
  background-color: #1f1426;
  color: #ede7f2;
  border-top: 1px solid rgba(234, 221, 233, 0.15);
  padding-top: 3.5rem;
  padding-bottom: 2rem;
  margin-top: 4rem;
}

.footer-container {
  display: flex;
  flex-direction: column;
  gap: 2.5rem;
}

.footer-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 2.5rem;
}

@media (min-width: 768px) {
  .footer-grid {
    grid-template-columns: 1.2fr 0.8fr 1.3fr;
    gap: 2rem;
  }
}

.footer-heading {
  font-family: var(--font-display);
  font-size: 1.05rem;
  color: #ffffff;
  margin-bottom: 1.25rem;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  font-weight: 700;
}

.footer-brand {
  display: flex;
  align-items: flex-start;
  gap: 0.85rem;
  margin-bottom: 1.25rem;
}

.brand-badge {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 38px;
  height: 38px;
  border-radius: 10px;
  background-color: var(--color-accent);
  color: #ffffff;
  flex-shrink: 0;
}

.brand-name {
  font-family: var(--font-display);
  font-size: 1.35rem;
  font-weight: 800;
  color: #ffffff;
  display: block;
  line-height: 1.1;
}

.brand-tagline {
  font-size: 0.875rem;
  color: #cfc2d8;
  margin-top: 0.35rem;
  margin-bottom: 0;
  line-height: 1.4;
}

.entity-info {
  background: rgba(255, 255, 255, 0.04);
  padding: 1rem 1.15rem;
  border-radius: var(--radius-sm);
  border: 1px solid rgba(255, 255, 255, 0.08);
}

.entity-lead {
  margin: 0;
  font-size: 0.95rem;
  color: #ffffff;
}

.entity-sub {
  margin: 0.15rem 0 0.65rem 0;
  font-size: 0.875rem;
  color: #cfc2d8;
}

.location-pill {
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  font-size: 0.8125rem;
  color: #ffccd5;
}

.footer-links {
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 0.65rem;
}

.footer-link {
  color: #cfc2d8;
  text-decoration: none;
  font-size: 0.95rem;
  transition: color 0.2s ease, transform 0.2s ease;
  display: inline-block;
}

.footer-link:hover {
  color: #ffffff;
  text-decoration: underline;
  transform: translateX(2px);
}

.footer-link.highlight {
  color: #ffb3cb;
  font-weight: 600;
}

.disclaimer-card {
  background: rgba(214, 79, 139, 0.08);
  border: 1px solid rgba(214, 79, 139, 0.25);
  border-radius: var(--radius-sm);
  padding: 1.15rem;
}

.disclaimer-header {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  margin-bottom: 0.5rem;
  color: #ffccd5;
}

.disclaimer-title {
  font-size: 0.9rem;
  text-transform: uppercase;
  letter-spacing: 0.03em;
}

.disclaimer-text {
  font-size: 0.85rem;
  color: #cfc2d8;
  margin-bottom: 0.75rem;
  line-height: 1.5;
}

.disclaimer-boundary {
  font-size: 0.8125rem;
  color: #ffccd5;
  margin: 0;
  line-height: 1.45;
  border-top: 1px dashed rgba(255, 204, 213, 0.2);
  padding-top: 0.5rem;
}

.footer-bottom {
  display: flex;
  flex-direction: column;
  gap: 1rem;
  border-top: 1px solid rgba(255, 255, 255, 0.08);
  padding-top: 1.75rem;
  align-items: center;
  text-align: center;
}

@media (min-width: 768px) {
  .footer-bottom {
    flex-direction: row;
    justify-content: space-between;
    text-align: left;
  }
}

.copyright {
  margin: 0;
  font-size: 0.85rem;
  color: #a497ad;
}

.footer-badges {
  display: flex;
  align-items: center;
}

.badge-item {
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  font-size: 0.8125rem;
  color: #ffccd5;
  background: rgba(255, 255, 255, 0.06);
  padding: 0.25rem 0.75rem;
  border-radius: var(--radius-full);
}
</style>
