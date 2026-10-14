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
      <div class="content-wrap footer-container">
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

          <!-- Coluna 2: Acesso Rápido -->
          <div class="footer-col links-col">
            <h2 class="footer-title">Navegação</h2>
            <ul class="footer-links-list">
              <li v-for="item in NAVIGATION_ITEMS" :key="item.href">
                <RouterLink :to="item.href" class="footer-link">
                  {{ item.label }}
                </RouterLink>
              </li>
              <li>
                <RouterLink to="/demo" class="footer-link demo-link">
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
  margin-top: auto;
  background-color: #0f172a;
  color: #94a3b8;
  border-top: 1px solid rgba(255, 255, 255, 0.08);
}

.footer-main {
  padding: 5rem 0 2.5rem;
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

/* Brand Col */
.footer-brand {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  margin-bottom: 1.25rem;
}

.brand-icon-box {
  width: 38px;
  height: 38px;
  border-radius: 10px;
  background: linear-gradient(135deg, #7c3aed 0%, #4c1d95 100%);
  color: #ffffff;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 4px 12px rgba(124, 58, 237, 0.3);
}

.brand-title {
  display: block;
  font-family: var(--font-sans);
  font-size: 1.2rem;
  font-weight: 800;
  color: #ffffff;
  letter-spacing: -0.02em;
  line-height: 1.15;
}

.brand-tagline {
  display: block;
  font-size: 0.75rem;
  font-weight: 500;
  color: #a78bfa;
  letter-spacing: 0.02em;
}

.brand-desc {
  font-size: 0.875rem;
  line-height: 1.65;
  color: #cbd5e1;
  margin: 0 0 1.5rem;
}

.brand-desc strong {
  color: #ffffff;
}

.brand-desc em {
  color: #fde047;
  font-style: normal;
}

.location-info {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  font-size: 0.8125rem;
  color: #94a3b8;
}

.loc-icon {
  color: #a78bfa;
  flex-shrink: 0;
}

/* Titles */
.footer-title {
  font-family: var(--font-sans);
  font-size: 0.875rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: #ffffff;
  margin: 0 0 1.25rem;
}

/* Links */
.footer-links-list {
  list-style: none;
  padding: 0;
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
}

.footer-link {
  font-size: 0.875rem;
  color: #cbd5e1;
  text-decoration: none;
  transition: color 0.15s ease, transform 0.15s ease;
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
}

.footer-link:hover {
  color: #ffffff;
  transform: translateX(2px);
}

.demo-link {
  color: #c4b5fd;
  font-weight: 600;
}

.demo-link:hover {
  color: #ffffff;
}

.pdf-highlight {
  color: #fde047;
  font-weight: 600;
}

.pdf-highlight:hover {
  color: #fef08a;
}

.pdf-link-icon {
  color: #fde047;
}

/* Contact */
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
  text-transform: uppercase;
  letter-spacing: 0.04em;
  color: #64748b;
}

.contact-value {
  font-size: 0.875rem;
  font-weight: 600;
  color: #ffffff;
}

.contact-sub {
  font-size: 0.75rem;
  color: #94a3b8;
}

.contact-email {
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  font-size: 0.875rem;
  color: #c4b5fd;
  text-decoration: none;
  transition: color 0.15s ease;
}

.contact-email:hover {
  color: #ffffff;
  text-decoration: underline;
}

.context-entry {
  margin-top: 0.25rem;
  padding-top: 0.75rem;
  border-top: 1px solid rgba(255, 255, 255, 0.08);
}

.context-note {
  font-size: 0.8125rem;
  line-height: 1.5;
  color: #94a3b8;
  margin: 0;
}

.context-note em {
  color: #fde047;
  font-style: normal;
}

/* Bottom Bar */
.footer-bottom {
  margin-top: 4rem;
  padding-top: 1.75rem;
  border-top: 1px solid rgba(255, 255, 255, 0.08);
  display: flex;
  flex-direction: column;
  gap: 1rem;
  align-items: center;
  justify-content: space-between;
  font-size: 0.8125rem;
  color: #64748b;
}

@media (min-width: 768px) {
  .footer-bottom {
    flex-direction: row;
  }
}

.copyright {
  margin: 0;
  color: #94a3b8;
}

.footer-disclaimer {
  display: flex;
  align-items: center;
  gap: 0.4rem;
  color: #64748b;
  font-size: 0.75rem;
}

.disc-shield {
  color: #a78bfa;
  flex-shrink: 0;
}
</style>
