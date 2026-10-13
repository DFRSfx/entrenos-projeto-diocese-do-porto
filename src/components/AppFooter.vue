<script setup lang="ts">
import { computed } from 'vue'
import { RouterLink } from 'vue-router'
import { NAVIGATION_ITEMS } from '@/data/siteContent'
import {
  HeartHandshake,
  MapPin,
  Mail,
  ExternalLink,
  ShieldCheck,
  FileText
} from 'lucide-vue-next'

const currentYear = computed(() => new Date().getFullYear())
</script>

<template>
  <footer class="app-footer" role="contentinfo">
    <div class="footer-main">
      <div class="container">
        <div class="footer-grid">
          <!-- Coluna 1: Identidade e Missão -->
          <div class="footer-col brand-col">
            <div class="footer-brand">
              <div class="brand-icon-box" aria-hidden="true">
                <HeartHandshake :size="20" />
              </div>
              <div>
                <span class="brand-title">EntreNós</span>
                <span class="brand-tagline">Estar presente também é cuidar</span>
              </div>
            </div>

            <p class="brand-desc">
              Iniciativa de combate à solidão sénior e literacia digital prática, promovida pelo <strong>Grupo de Jovens de Sermonde</strong> no âmbito do concurso <em>"Atreve-te a Sonhar!"</em> da Diocese do Porto.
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
              <li>
                <a
                  href="/Projeto_EntreNos_Grupo_Jovens_Sermonde.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="footer-link pdf-highlight"
                >
                  <FileText :size="13" class="pdf-link-icon" aria-hidden="true" />
                  <span>Dossiê do Projeto (PDF)</span>
                </a>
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

          <div class="footer-disclaimer">
            <ShieldCheck :size="14" class="disc-shield" aria-hidden="true" />
            <span>Iniciativa de voluntariado paroquial. Não substitui os serviços formais de emergência ou saúde.</span>
          </div>
        </div>
      </div>
    </div>
  </footer>
</template>

<style scoped>
.app-footer {
  background-color: #0f172a;
  color: #94a3b8;
  font-size: 0.875rem;
  border-top: 1px solid #1e293b;
}

.footer-main {
  padding: 4.5rem 0 2rem 0;
}

.container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 1.25rem;
}

.footer-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 3rem;
  padding-bottom: 3.5rem;
  border-bottom: 1px solid #1e293b;
}

@media (min-width: 768px) {
  .footer-grid {
    grid-template-columns: 1.5fr 1fr 1.3fr;
    gap: 3.5rem;
  }
}

.footer-title {
  color: #f8fafc;
  font-size: 0.875rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  margin: 0 0 1.25rem 0;
}

/* Coluna Brand */
.footer-brand {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  margin-bottom: 1rem;
}

.brand-icon-box {
  width: 40px;
  height: 40px;
  border-radius: 10px;
  background: rgba(124, 58, 237, 0.2);
  border: 1px solid rgba(124, 58, 237, 0.4);
  color: #c4b5fd;
  display: flex;
  align-items: center;
  justify-content: center;
}

.brand-title {
  display: block;
  font-size: 1.25rem;
  font-weight: 800;
  color: #f8fafc;
  letter-spacing: -0.02em;
}

.brand-tagline {
  display: block;
  font-size: 0.75rem;
  color: #a78bfa;
  font-weight: 500;
}

.brand-desc {
  font-size: 0.875rem;
  line-height: 1.65;
  color: #94a3b8;
  margin: 0 0 1.25rem 0;
}

.brand-desc strong {
  color: #e2e8f0;
}

.brand-desc em {
  color: #cbd5e1;
}

.location-info {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  font-size: 0.8125rem;
  color: #64748b;
}

.loc-icon {
  color: #a78bfa;
  flex-shrink: 0;
}

/* Coluna Links */
.footer-list {
  list-style: none;
  padding: 0;
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: 0.65rem;
}

.footer-link {
  color: #94a3b8;
  text-decoration: none;
  font-size: 0.875rem;
  transition: color 0.15s ease;
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
}

.footer-link:hover {
  color: #f8fafc;
}

.highlight-link {
  color: #38bdf8;
  font-weight: 600;
}

.highlight-link:hover {
  color: #7dd3fc;
}

.demo-highlight {
  color: #a78bfa;
  font-weight: 600;
}

.demo-highlight:hover {
  color: #c4b5fd;
}

.pdf-highlight {
  color: #fbbf24;
  font-weight: 600;
}

.pdf-highlight:hover {
  color: #fde68a;
}

.pdf-link-icon {
  color: #fbbf24;
  flex-shrink: 0;
}

/* Coluna Contactos */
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
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  color: #64748b;
}

.contact-value {
  color: #e2e8f0;
  font-weight: 600;
  font-size: 0.875rem;
}

.contact-sub {
  color: #64748b;
  font-size: 0.8125rem;
}

.contact-email {
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  color: #a78bfa;
  text-decoration: none;
  font-size: 0.875rem;
  font-weight: 600;
  transition: color 0.15s ease;
}

.contact-email:hover {
  color: #c4b5fd;
  text-decoration: underline;
}

.context-note {
  font-size: 0.8125rem;
  color: #64748b;
  line-height: 1.55;
  margin: 0;
}

.context-note em {
  color: #94a3b8;
}

/* Rodapé Inferior */
.footer-bottom {
  padding-top: 2rem;
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
  align-items: flex-start;
}

@media (min-width: 768px) {
  .footer-bottom {
    flex-direction: row;
    align-items: center;
    justify-content: space-between;
  }
}

.copyright {
  font-size: 0.8125rem;
  color: #64748b;
  margin: 0;
}

.footer-disclaimer {
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  font-size: 0.75rem;
  color: #64748b;
}

.disc-shield {
  color: #10b981;
  flex-shrink: 0;
}
</style>
