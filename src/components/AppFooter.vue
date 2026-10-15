<script setup lang="ts">
import { RouterLink } from 'vue-router'
import {
  HeartHandshake,
  MapPin,
  Mail,
  Shield,
  FileText,
  ExternalLink,
  ArrowRight
} from 'lucide-vue-next'
import { SITE_INFO } from '@/data/siteContent'
</script>

<template>
  <footer class="app-footer" role="contentinfo">
    <div class="footer-main">
      <div class="content-wrap footer-container">
        <div class="footer-grid">
          <!-- Coluna 1: Identidade e Enquadramento Oficial -->
          <div class="footer-col brand-col">
            <div class="footer-brand">
              <div class="brand-icon-box" aria-hidden="true">
                <HeartHandshake :size="20" />
              </div>
              <div class="brand-texts">
                <span class="brand-title">EntreNós</span>
                <span class="brand-tagline">Estar presente também é cuidar</span>
              </div>
            </div>
            <p class="brand-desc">
              Iniciativa intergeracional comunitária promovida pelo
              <a
                :href="SITE_INFO.gjsUrl"
                target="_blank"
                rel="noopener noreferrer"
                class="footer-gjs-link"
                title="Visitar página do Grupo de Jovens de Sermonde (abre num novo separador)"
              >
                <strong>Grupo de Jovens da Paróquia de Sermonde (São Pedro)</strong>
                <ExternalLink :size="11" class="footer-inline-ext" aria-hidden="true" />
              </a>
              no âmbito da 4.ª edição do concurso <em>«Atreve-te a Sonhar!»</em> do Secretariado Diocesano da Pastoral Social da Diocese do Porto.
            </p>
            <div class="location-wrapper">
              <a
                :href="SITE_INFO.mapsUrl"
                target="_blank"
                rel="noopener noreferrer"
                class="location-info location-link"
                title="Abrir localização no Google Maps"
              >
                <MapPin :size="15" class="loc-icon" aria-hidden="true" />
                <span>{{ SITE_INFO.church }} · {{ SITE_INFO.address }}</span>
                <ExternalLink :size="12" class="loc-ext" aria-hidden="true" />
              </a>
            </div>
          </div>

          <!-- Coluna 2: Navegação & Acesso Rápido -->
          <div class="footer-col links-col">
            <h3 class="footer-title">Navegação</h3>
            <ul class="footer-links-list">
              <li>
                <RouterLink to="/" class="footer-link">Início</RouterLink>
              </li>
              <li>
                <RouterLink to="/como-funciona" class="footer-link">Como Funciona</RouterLink>
              </li>
              <li>
                <RouterLink to="/participar" class="footer-link">Quero ser Voluntário</RouterLink>
              </li>
              <li>
                <RouterLink to="/seguranca" class="footer-link">Segurança e Salvaguarda</RouterLink>
              </li>
              <li>
                <RouterLink to="/impacto" class="footer-link">Metas e Impacto</RouterLink>
              </li>
              <li>
                <RouterLink to="/pedir-apoio" class="footer-link">Pedir Apoio</RouterLink>
              </li>
              <li>
                <RouterLink to="/sobre" class="footer-link">Sobre o Projeto & Sermonde</RouterLink>
              </li>
              <li>
                <RouterLink to="/demo" class="footer-link demo-link">
                  <span>Área de Demonstração</span>
                  <ArrowRight :size="13" aria-hidden="true" />
                </RouterLink>
              </li>
              <li>
                <a
                  href="/Projeto_EntreNos_Grupo_Jovens_Sermonde.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="footer-link pdf-highlight"
                  title="Descarregar ou consultar a proposta completa (PDF)"
                >
                  <FileText :size="14" class="pdf-link-icon" aria-hidden="true" />
                  <span>Dossiê do Projeto (PDF)</span>
                </a>
              </li>
            </ul>
          </div>

          <!-- Coluna 3: Contactos e Paróquia -->
          <div class="footer-col contact-col">
            <h3 class="footer-title">Contacto & Paróquia</h3>
            <div class="contact-details">
              <div class="contact-entry">
                <span class="contact-label">Localização Paroquial</span>
                <a
                  :href="SITE_INFO.mapsUrl"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="contact-map-link"
                  title="Abrir Igreja Paroquial de Sermonde no Google Maps"
                >
                  <span class="contact-value">{{ SITE_INFO.church }}</span>
                  <span class="contact-sub">{{ SITE_INFO.address }} · Vila Nova de Gaia</span>
                  <span class="map-hint">
                    <ExternalLink :size="12" aria-hidden="true" />
                    <span>Ver no Google Maps</span>
                  </span>
                </a>
              </div>

              <div class="contact-entry">
                <span class="contact-label">Contacto do Projeto</span>
                <a :href="`mailto:${SITE_INFO.email}`" class="contact-email">
                  <Mail :size="14" aria-hidden="true" />
                  <span>{{ SITE_INFO.email }}</span>
                </a>
              </div>

              <div class="contact-entry">
                <span class="contact-label">Enquadramento Diocesano</span>
                <p class="context-note">
                  Secretariado Diocesano da Pastoral Social · <em>Diocese do Porto</em>. Paróquia de São Pedro de Sermonde.
                </p>
              </div>
            </div>
          </div>
        </div>

        <!-- Rodapé Inferior -->
        <div class="footer-bottom">
          <p class="copyright">
            © 2026 EntreNós ·
            <a
              :href="SITE_INFO.gjsUrl"
              target="_blank"
              rel="noopener noreferrer"
              class="footer-gjs-inline"
              title="Visitar página do Grupo de Jovens de Sermonde (abre num novo separador)"
            >
              Grupo de Jovens da Paróquia de Sermonde (São Pedro)
            </a>
            · Diocese do Porto.
          </p>
          <div class="footer-disclaimer">
            <Shield :size="14" class="disc-shield" aria-hidden="true" />
            <span>Projeto desenvolvido no âmbito do concurso «Atreve-te a Sonhar!»</span>
          </div>
        </div>
      </div>
    </div>
  </footer>
</template>

<style scoped>
/* ==========================================================================
   Footer Dark (#0f172a) com Máxima Legibilidade e Contraste Sólido
   ========================================================================== */
.app-footer {
  background-color: #0f172a;
  color: #94a3b8;
  font-size: 0.875rem;
  border-top: 1px solid #1e293b;
  margin-top: auto;
  width: 100%;
}

.footer-main {
  padding: 3.5rem 0 2rem 0;
}

@media (min-width: 768px) {
  .footer-main {
    padding: 4.5rem 0 2.5rem 0;
  }
}

.footer-container {
  max-width: 1240px;
  margin: 0 auto;
  padding: 0 1rem;
}

@media (min-width: 640px) {
  .footer-container {
    padding: 0 1.5rem;
  }
}

.footer-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 2.5rem;
  padding-bottom: 3rem;
  border-bottom: 1px solid #1e293b;
}

@media (min-width: 768px) {
  .footer-grid {
    grid-template-columns: 1.5fr 1fr 1.3fr;
    gap: 3.5rem;
    padding-bottom: 3.5rem;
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

.footer-gjs-link {
  color: #c4b5fd;
  text-decoration: none;
  display: inline-flex;
  align-items: center;
  gap: 0.2rem;
  transition: color 0.15s ease;
}

.footer-gjs-link strong {
  color: #c4b5fd;
  transition: color 0.15s ease;
}

.footer-gjs-link:hover,
.footer-gjs-link:hover strong {
  color: #ffffff;
  text-decoration: underline;
}

.footer-inline-ext {
  opacity: 0.7;
  flex-shrink: 0;
}

.location-wrapper {
  display: flex;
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
  gap: 0.4rem;
}

.footer-link {
  color: #94a3b8;
  text-decoration: none;
  font-size: 0.875rem;
  transition: color 0.15s ease;
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  min-height: 38px;
  touch-action: manipulation;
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
  touch-action: manipulation;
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
  min-height: 38px;
  transition: color 0.15s ease;
  touch-action: manipulation;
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

.footer-gjs-inline {
  color: #94a3b8;
  text-decoration: underline;
  transition: color 0.15s ease;
}

.footer-gjs-inline:hover {
  color: #f8fafc;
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

/* ==========================================================================
   Centralização Mobile (< 768px)
   ========================================================================== */
@media (max-width: 767px) {
  .footer-col {
    display: flex;
    flex-direction: column;
    align-items: center;
    text-align: center;
  }

  .footer-title {
    text-align: center;
  }

  .footer-brand {
    justify-content: center;
    text-align: left;
  }

  .brand-desc {
    text-align: center;
    max-width: 480px;
    margin-left: auto;
    margin-right: auto;
  }

  .location-wrapper {
    justify-content: center;
    width: 100%;
  }

  .location-info {
    justify-content: center;
    text-align: center;
  }

  .footer-links-list {
    align-items: center;
    width: 100%;
  }

  .footer-link {
    justify-content: center;
    text-align: center;
  }

  .contact-details {
    align-items: center;
    width: 100%;
  }

  .contact-entry {
    align-items: center;
    text-align: center;
  }

  .contact-map-link {
    align-items: center;
    text-align: center;
  }

  .map-hint {
    justify-content: center;
  }

  .contact-email {
    justify-content: center;
  }

  .context-note {
    text-align: center;
    max-width: 420px;
    margin-left: auto;
    margin-right: auto;
  }

  .footer-bottom {
    align-items: center;
    text-align: center;
    justify-content: center;
  }

  .copyright {
    text-align: center;
  }

  .footer-disclaimer {
    justify-content: center;
    text-align: center;
  }
}
</style>
