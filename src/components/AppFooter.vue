<script setup lang="ts">
import { RouterLink } from 'vue-router'
import { NAVIGATION_ITEMS } from '@/data/siteContent'
import {
  HeartHandshake,
  MapPin,
  Mail,
  Plus
} from 'lucide-vue-next'
import logoGjs from '@/assets/grupodejovens.png'

const currentYear = new Date().getFullYear()
</script>

<template>
  <footer class="site-footer">
    <div class="footer-main-bg">
      <div class="container footer-container">
        <!-- Grelha Principal do Rodapé -->
        <div class="footer-grid">
          <!-- Coluna 1: Identidade e Logótipos Paroquiais -->
          <div class="footer-col brand-col">
            <div class="footer-brand-lockup">
              <div class="footer-logos">
                <div class="brand-logo-mini" aria-hidden="true">
                  <HeartHandshake :size="18" />
                </div>
                <span class="brand-name">EntreNós</span>

                <div class="brand-plus-badge" aria-hidden="true">
                  <Plus :size="12" stroke-width="3" />
                </div>

                <div class="gjs-badge-mini">
                  <img
                    :src="logoGjs"
                    alt="Logótipo do Grupo de Jovens de Sermonde"
                    class="gjs-footer-img"
                    width="32"
                    height="32"
                  />
                </div>
              </div>
              <p class="gjs-label">Grupo de Jovens de Sermonde</p>
            </div>

            <p class="brand-desc">
              Rede de proximidade e voluntariado intergeracional entre jovens e seniores, promovida com afeto na freguesia pela Paróquia de São Pedro de Sermonde.
            </p>

            <div class="location-info">
              <MapPin :size="15" class="loc-icon" aria-hidden="true" />
              <span>Sermonde · Vila Nova de Gaia · Diocese do Porto</span>
            </div>
          </div>

          <!-- Coluna 2: Navegação Rápida -->
          <div class="footer-col links-col">
            <h2 class="footer-title">Navegação</h2>
            <ul class="footer-list">
              <li v-for="item in NAVIGATION_ITEMS" :key="item.to">
                <RouterLink :to="item.to" class="footer-link">
                  {{ item.label }}
                </RouterLink>
              </li>
              <li>
                <RouterLink to="/pedir-apoio" class="footer-link highlight-link">
                  Pedir Apoio
                </RouterLink>
              </li>
              <li>
                <RouterLink to="/demo" class="footer-link demo-highlight">
                  Ver Demonstração do Piloto
                </RouterLink>
              </li>
            </ul>
          </div>

          <!-- Coluna 3: Contacto e Comunidade Paroquial -->
          <div class="footer-col contact-col">
            <h2 class="footer-title">Contacto Paroquial</h2>
            <div class="contact-details">
              <div class="contact-entry">
                <span class="contact-label">Ponto de Encontro:</span>
                <span class="contact-value">Igreja Paroquial de São Pedro de Sermonde</span>
                <span class="contact-sub">Rua da Igreja, 4410-062 Sermonde, V. N. Gaia</span>
              </div>

              <div class="contact-entry">
                <span class="contact-label">Contacto da Equipa de Jovens:</span>
                <a href="mailto:jovens.sermonde@gmail.com" class="contact-email">
                  <Mail :size="14" aria-hidden="true" />
                  <span>jovens.sermonde@gmail.com</span>
                </a>
              </div>

              <div class="contact-entry context-entry">
                <span class="contact-label">Enquadramento Diocesano:</span>
                <p class="context-note">
                  Candidatura ao concurso de ideias <em>"Atreve-te a Sonhar!"</em> do Secretariado Diocesano da Pastoral da Juventude (SDPJ Porto).
                </p>
              </div>
            </div>
          </div>
        </div>

        <!-- Rodapé Inferior (Direitos e Isenção Limpa) -->
        <div class="footer-bottom">
          <p class="copyright">
            © {{ currentYear }} EntreNós · Paróquia de São Pedro de Sermonde · Diocese do Porto.
          </p>

          <p class="disclaimer">
            Projeto de voluntariado cívico e comunitário paroquial. Não substitui os cuidados de saúde nem os serviços oficiais de emergência médica.
          </p>
        </div>
      </div>
    </div>
  </footer>
</template>

<style scoped>
.site-footer {
  border-top: 1px solid var(--color-border);
  background-color: #0b0c10;
  color: #94a3b8;
  position: relative;
  overflow: hidden;
}

.footer-main-bg {
  padding: 4.5rem 0 3rem 0;
}

.footer-container {
  display: flex;
  flex-direction: column;
  gap: 3.5rem;
}

.footer-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 3rem;
}

@media (min-width: 768px) {
  .footer-grid {
    grid-template-columns: 1.5fr 1fr 1.3fr;
    gap: 3.5rem;
  }
}

.footer-col {
  display: flex;
  flex-direction: column;
}

/* Coluna 1: Marca e Logos */
.footer-brand-lockup {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  margin-bottom: 1.25rem;
}

.footer-logos {
  display: flex;
  align-items: center;
  gap: 0.6rem;
}

.brand-logo-mini {
  width: 32px;
  height: 32px;
  border-radius: var(--radius-sm);
  background-color: var(--color-brand);
  color: #ffffff;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.brand-name {
  font-family: var(--font-sans);
  font-size: 1.25rem;
  font-weight: 800;
  letter-spacing: -0.02em;
  color: #ffffff;
}

.brand-plus-badge {
  color: #64748b;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 0 0.1rem;
}

.gjs-badge-mini {
  width: 32px;
  height: 32px;
  border-radius: var(--radius-sm);
  background-color: #ffffff;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
  border: 1px solid rgba(255, 255, 255, 0.2);
  flex-shrink: 0;
}

.gjs-footer-img {
  width: 26px;
  height: 26px;
  object-fit: contain;
}

.gjs-label {
  font-size: 0.75rem;
  color: #c084fc;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  margin: 0;
}

.brand-desc {
  font-size: 0.875rem;
  line-height: 1.6;
  color: #94a3b8;
  margin-bottom: 1.5rem;
  max-width: 340px;
}

.location-info {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  font-size: 0.8125rem;
  color: #cbd5e1;
}

.loc-icon {
  color: #a855f7;
  flex-shrink: 0;
}

/* Coluna 2: Navegação */
.footer-title {
  font-size: 0.875rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  color: #ffffff;
  margin: 0 0 1.25rem 0;
}

.footer-list {
  list-style: none;
  padding: 0;
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
}

.footer-link {
  font-size: 0.875rem;
  color: #94a3b8;
  text-decoration: none;
  transition: color 0.15s ease;
  display: inline-block;
}

.footer-link:hover {
  color: #ffffff;
}

.highlight-link {
  color: #c084fc;
  font-weight: 600;
}

.highlight-link:hover {
  color: #e9d5ff;
}

.demo-highlight {
  color: #38bdf8;
  font-weight: 600;
}

.demo-highlight:hover {
  color: #7dd3fc;
}

/* Coluna 3: Contacto */
.contact-details {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.contact-entry {
  display: flex;
  flex-direction: column;
  gap: 0.2rem;
}

.contact-label {
  font-size: 0.75rem;
  font-weight: 600;
  color: #64748b;
  text-transform: uppercase;
  letter-spacing: 0.04em;
}

.contact-value {
  font-size: 0.875rem;
  font-weight: 600;
  color: #e2e8f0;
}

.contact-sub {
  font-size: 0.8125rem;
  color: #64748b;
}

.contact-email {
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  font-size: 0.875rem;
  font-weight: 600;
  color: #c084fc;
  text-decoration: none;
  transition: color 0.15s ease;
}

.contact-email:hover {
  color: #e9d5ff;
  text-decoration: underline;
}

.context-entry {
  padding-top: 0.5rem;
  border-top: 1px solid rgba(255, 255, 255, 0.08);
}

.context-note {
  font-size: 0.8125rem;
  color: #94a3b8;
  line-height: 1.5;
  margin: 0;
}

.context-note em {
  color: #fef08a;
  font-style: italic;
}

/* Rodapé Inferior */
.footer-bottom {
  padding-top: 2rem;
  border-top: 1px solid rgba(255, 255, 255, 0.08);
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
}

@media (min-width: 768px) {
  .footer-bottom {
    flex-direction: row;
    justify-content: space-between;
    align-items: center;
  }
}

.copyright {
  font-size: 0.8125rem;
  color: #64748b;
  margin: 0;
}

.disclaimer {
  font-size: 0.75rem;
  color: #475569;
  margin: 0;
  max-width: 480px;
  line-height: 1.5;
}

@media (min-width: 768px) {
  .disclaimer {
    text-align: right;
  }
}
</style>
