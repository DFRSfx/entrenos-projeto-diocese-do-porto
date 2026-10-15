<script setup lang="ts">
import { computed } from 'vue'
import { RouterLink } from 'vue-router'
import {
  HeartHandshake,
  MapPin,
  Mail,
  ShieldCheck,
  FileText,
  ExternalLink
} from 'lucide-vue-next'

const currentYear = computed(() => new Date().getFullYear())

const footerNavLinks = [
  { label: 'Início', to: '/' },
  { label: 'Como Funciona', to: '/como-funciona' },
  { label: 'Voluntariado', to: '/participar' },
  { label: 'Segurança', to: '/seguranca' },
  { label: 'Sobre Nós', to: '/sobre' },
  { label: 'Pedir Apoio', to: '/pedir-apoio' }
]

const churchMapsUrl = 'https://www.google.com/maps/place//data=!4m2!3m1!1s0xd247bfcaf9e2753:0xa4005dea4606d5e9?sa=X&ved=1t:8290&ictx=111'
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

            <a
              :href="churchMapsUrl"
              target="_blank"
              rel="noopener noreferrer"
              class="location-info location-link"
              title="Ver localização no Google Maps"
            >
              <MapPin :size="15" class="loc-icon" aria-hidden="true" />
              <span>Sermonde · Vila Nova de Gaia · Diocese do Porto</span>
              <ExternalLink :size="12" class="loc-ext" aria-hidden="true" />
            </a>
          </div>

          <!-- Coluna 2: Navegação Rápida -->
          <div class="footer-col links-col">
            <h2 class="footer-title">Navegação</h2>
            <ul class="footer-links-list" role="list">
              <li v-for="item in footerNavLinks" :key="item.to">
                <RouterLink :to="item.to" class="footer-link">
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
                <a
                  :href="churchMapsUrl"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="contact-map-link"
                  title="Abrir no Google Maps"
                >
                  <span class="contact-value">Igreja Paroquial de Sermonde</span>
                  <span class="contact-sub">R. Igreja, 4415-106 Sermonde</span>
                  <span class="map-hint">
                    <ExternalLink :size="12" aria-hidden="true" />
                    <span>Ver no Google Maps</span>
                  </span>
                </a>
              </div>

              <div class="contact-entry">
                <span class="contact-label">Contacto da Paróquia:</span>
                <a href="mailto:paroquia@sermonde.pt" class="contact-email">
                  <Mail :size="14" aria-hidden="true" />
                  <span>paroquia@sermonde.pt</span>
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

        <!-- Rodapé Inferior -->
        <div class="footer-bottom">
          <p class="copyright">
            © {{ currentYear }} EntreNós · Paróquia de Sermonde · Diocese do Porto.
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
  width: 100%;
  background-color: #0f172a;
  color: #94a3b8;
  font-size: 0.875rem;
  border-top: 1px solid #1e293b;
  margin-top: auto;
}

.footer-main {
  padding: 4.5rem 0 2.5rem 0;
}

.footer-container {
  max-width: 1240px;
  margin: 0 auto;
  padding: 0 1.5rem;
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
  flex-shrink: 0;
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
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  font-size: 0.8125rem;
  color: #94a3b8;
  text-decoration: none;
  transition: color 0.15s ease;
}

.location-link:hover {
  color: #f8fafc;
}

.loc-icon {
  color: #a78bfa;
  flex-shrink: 0;
}

.loc-ext {
  color: #64748b;
  opacity: 0.8;
}

/* Coluna Links */
.footer-links-list {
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

.demo-link {
  color: #a78bfa;
  font-weight: 600;
}

.demo-link:hover {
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
  gap: 1.15rem;
}

.contact-entry {
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
}

.contact-label {
  font-size: 0.75rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  color: #64748b;
}

.contact-map-link {
  display: flex;
  flex-direction: column;
  gap: 0.15rem;
  text-decoration: none;
  padding: 0.35rem 0.5rem;
  margin: -0.35rem -0.5rem;
  border-radius: 6px;
  transition: background-color 0.15s ease;
}

.contact-map-link:hover {
  background-color: rgba(255, 255, 255, 0.05);
}

.contact-value {
  color: #f8fafc;
  font-weight: 600;
  font-size: 0.875rem;
}

.contact-map-link:hover .contact-value {
  color: #c4b5fd;
}

.contact-sub {
  color: #94a3b8;
  font-size: 0.8125rem;
}

.map-hint {
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  font-size: 0.75rem;
  color: #a78bfa;
  margin-top: 0.2rem;
  font-weight: 500;
}

.contact-map-link:hover .map-hint {
  color: #d8b4fe;
  text-decoration: underline;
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
  color: #cbd5e1;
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
