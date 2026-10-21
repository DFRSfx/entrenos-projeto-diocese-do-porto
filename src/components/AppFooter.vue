<script setup lang="ts">
import { RouterLink } from 'vue-router'
import {
  FileText,
  ExternalLink,
  ChevronRight,
  Mail,
  MapPin,
  Church,
  Landmark,
  Users,
  ArrowUp
} from 'lucide-vue-next'
import { SITE_INFO } from '@/data/siteContent'

const currentYear = new Date().getFullYear()

const scrollToTop = () => {
  window.scrollTo({ top: 0, behavior: 'smooth' })
}
</script>

<template>
  <footer role="contentinfo" class="site-footer">
    <!-- Linha de brilho superior subtil em tom lilás/rosa -->
    <div class="footer-top-glow" aria-hidden="true"></div>

    <div class="container footer-inner">
      <!-- Grelha Principal do Rodapé (4 Colunas) -->
      <div class="footer-main-grid">
        <!-- Coluna 1: Identidade e Enquadramento da Candidatura -->
        <div class="footer-col brand-col">
          <RouterLink to="/" class="footer-brand" aria-label="EntreNós — Voltar ao Início">
            <img
              src="/logo1-horiz-transparent.png"
              alt="Logótipo EntreNós"
              class="footer-logo-img"
              loading="lazy"
            />
          </RouterLink>

          <p class="brand-desc">
            Candidatura à 4.ª edição do concurso <em>«Atreve-te a Sonhar!»</em>, promovido pelo Secretariado da Pastoral Social da Diocese do Porto.
          </p>

          <div class="brand-tags" aria-label="Palavras-chave institucionais">
            <span class="tag-item">Diocese do Porto</span>
            <span class="tag-item">Paróquia de Sermonde</span>
            <span class="tag-item">Grupo de Jovens</span>
          </div>

          <!-- Acesso Direto ao Dossiê PDF da Proposta -->
          <div class="footer-pdf-card">
            <a
              :href="SITE_INFO.pdfPath"
              target="_blank"
              rel="noopener noreferrer"
              class="pdf-link"
              title="Abrir o dossiê oficial da candidatura em PDF (8 páginas)"
            >
              <div class="pdf-icon-box" aria-hidden="true">
                <FileText :size="18" class="link-icon" />
              </div>
              <div class="pdf-info">
                <span class="pdf-title">Dossiê da Proposta Oficial</span>
                <span class="pdf-meta">8 páginas · 21 secções · PDF</span>
              </div>
              <ExternalLink :size="14" class="link-ext" aria-hidden="true" />
            </a>
          </div>
        </div>

        <!-- Coluna 2: Navegação Rápida do Projeto -->
        <nav class="footer-col" aria-label="Navegação do Projeto">
          <h2 class="footer-col-title">O Projeto</h2>
          <ul class="footer-links-list">
            <li>
              <RouterLink to="/" class="footer-link">
                <ChevronRight :size="14" class="link-arrow" aria-hidden="true" />
                <span>Início</span>
              </RouterLink>
            </li>
            <li>
              <RouterLink to="/como-funciona" class="footer-link">
                <ChevronRight :size="14" class="link-arrow" aria-hidden="true" />
                <span>Como Funciona</span>
              </RouterLink>
            </li>
            <li>
              <RouterLink to="/participar" class="footer-link">
                <ChevronRight :size="14" class="link-arrow" aria-hidden="true" />
                <span>Participar</span>
              </RouterLink>
            </li>
            <li>
              <RouterLink to="/demo" class="footer-link">
                <ChevronRight :size="14" class="link-arrow" aria-hidden="true" />
                <span>Área de Demonstração</span>
              </RouterLink>
            </li>
          </ul>
        </nav>

        <!-- Coluna 3: Entidades Envolvidas e Comunidade -->
        <div class="footer-col">
          <h2 class="footer-col-title">Comunidade Local</h2>
          <ul class="footer-links-list">
            <li>
              <a
                href="https://paroquia.sermonde.pt"
                target="_blank"
                rel="noopener noreferrer"
                class="footer-link"
              >
                <Church :size="14" class="entity-icon" aria-hidden="true" />
                <span>Paróquia de São Pedro de Sermonde</span>
                <ExternalLink :size="11" class="link-ext-subtle" aria-hidden="true" />
              </a>
            </li>
            <li>
              <a
                :href="SITE_INFO.gjsUrl"
                target="_blank"
                rel="noopener noreferrer"
                class="footer-link"
              >
                <Users :size="14" class="entity-icon" aria-hidden="true" />
                <span>Grupo de Jovens de Sermonde</span>
                <ExternalLink :size="11" class="link-ext-subtle" aria-hidden="true" />
              </a>
            </li>
            <li>
              <a
                href="https://jf-sermonde.pt"
                target="_blank"
                rel="noopener noreferrer"
                class="footer-link"
              >
                <Landmark :size="14" class="entity-icon" aria-hidden="true" />
                <span>Junta de Freguesia de Sermonde</span>
                <ExternalLink :size="11" class="link-ext-subtle" aria-hidden="true" />
              </a>
            </li>
          </ul>
        </div>

        <!-- Coluna 4: Contacto e Localização em Sermonde -->
        <div class="footer-col">
          <h2 class="footer-col-title">Contacto Paroquial</h2>
          <address class="contact-details">
            <div class="contact-entry">
              <MapPin :size="16" class="contact-icon" aria-hidden="true" />
              <div>
                <a
                  href="https://paroquia.sermonde.pt"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="entry-title-link"
                >
                  Paróquia de Sermonde
                </a>
                <a
                  href="https://maps.google.com/?q=Igreja+Paroquial+de+Sermonde,+Vila+Nova+de+Gaia"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="map-link"
                  title="Ver localização no Google Maps"
                >
                  <span class="entry-sub">R. Igreja, 4415-106 Sermonde</span>
                  <span class="entry-sub">Vila Nova de Gaia, Portugal</span>
                </a>
              </div>
            </div>

            <div class="contact-entry">
              <Mail :size="16" class="contact-icon" aria-hidden="true" />
              <div>
                <span class="entry-title">Correio Eletrónico</span>
                <a :href="`mailto:${SITE_INFO.contactEmail}`" class="mail-link">
                  {{ SITE_INFO.contactEmail }}
                </a>
              </div>
            </div>

            <div class="parish-seal">
              <span class="seal-icon" aria-hidden="true">✦</span>
              <span>«Atreve-te a Sonhar!» {{ currentYear }}</span>
            </div>
          </address>
        </div>
      </div>

      <!-- Barra Inferior de Direitos e Enquadramento Ético -->
      <div class="footer-bottom">
        <div class="bottom-legal">
          <p class="copyright-line">
            © {{ currentYear }} Projeto EntreNós · Grupo de Jovens de Sermonde. Concurso «Atreve-te a Sonhar!».
          </p>
          <p class="ethics-line">
            Iniciativa de cariz estritamente comunitário e voluntário. Não recolhemos dados comerciais nem intermediamos pagamentos.
          </p>
        </div>

        <div class="bottom-right-actions">
          <div class="bottom-badges">
            <span class="bottom-badge">Sermonde, Vila Nova de Gaia</span>
            <span class="bottom-badge diocesan-seal">Diocese do Porto</span>
          </div>

          <button
            type="button"
            class="scroll-top-btn"
            aria-label="Voltar ao topo da página"
            title="Voltar ao topo"
            @click="scrollToTop"
          >
            <ArrowUp :size="15" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  </footer>
</template>

<style scoped>
.site-footer {
  position: relative;
  background-color: #f7eaf7;
  background: linear-gradient(180deg, #fcf4fb 0%, #f6e6f6 50%, #f2daf2 100%);
  color: #334155;
  border-top: 1px solid rgba(168, 85, 247, 0.3);
  padding: 3.5rem 0 2rem;
  font-size: 0.875rem;
  overflow: hidden;
}

@media (min-width: 640px) {
  .site-footer {
    padding: 4.5rem 0 2.5rem;
  }
}

/* Linha luminosa de destaque no topo do rodapé em tom lilás/rosa */
.footer-top-glow {
  position: absolute;
  top: 0;
  left: 50%;
  transform: translateX(-50%);
  width: min(85%, 52rem);
  height: 2px;
  background: linear-gradient(
    90deg,
    transparent 0%,
    rgba(192, 132, 252, 0.6) 30%,
    rgba(216, 70, 239, 0.7) 50%,
    rgba(192, 132, 252, 0.6) 70%,
    transparent 100%
  );
}

.footer-inner {
  display: flex;
  flex-direction: column;
  gap: 2.75rem;
}

@media (min-width: 640px) {
  .footer-inner {
    gap: 3.5rem;
  }
}

.footer-main-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 2.25rem;
}

@media (min-width: 640px) {
  .footer-main-grid {
    grid-template-columns: repeat(2, 1fr);
    gap: 2.75rem;
  }
}

@media (min-width: 1024px) {
  .footer-main-grid {
    grid-template-columns: 1.5fr 0.95fr 1.15fr 1.15fr;
    gap: 2.5rem;
  }
}

.footer-col {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

/* Em mobile, a coluna da marca fica centralizada para um impacto visual mais nobre e acolhedor */
.brand-col {
  align-items: center;
  text-align: center;
}

@media (min-width: 640px) {
  .brand-col {
    align-items: flex-start;
    text-align: left;
  }
}

.footer-brand {
  display: inline-flex;
  align-items: center;
  text-decoration: none;
  transition: transform 0.2s cubic-bezier(0.16, 1, 0.3, 1);
}

.footer-brand:hover {
  transform: translateY(-2px);
}

.footer-logo-img {
  height: 2.75rem;
  width: auto;
  object-fit: contain;
  display: block;
}

@media (min-width: 640px) {
  .footer-logo-img {
    height: 3.15rem;
  }
}

.brand-desc {
  font-size: 0.875rem;
  line-height: 1.6;
  color: #475569;
  max-width: 23rem;
  margin: 0;
}

.brand-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 0.45rem;
  justify-content: center;
}

@media (min-width: 640px) {
  .brand-tags {
    justify-content: flex-start;
  }
}

.tag-item {
  font-family: var(--font-sans);
  font-size: 0.6875rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.04em;
  padding: 0.22rem 0.6rem;
  border-radius: 9999px;
  background-color: rgba(255, 255, 255, 0.85);
  border: 1px solid rgba(168, 85, 247, 0.25);
  color: #581c87;
  box-shadow: 0 1px 3px rgba(109, 40, 217, 0.05);
}

.footer-pdf-card {
  margin-top: 0.25rem;
  width: 100%;
  display: flex;
  justify-content: center;
}

@media (min-width: 640px) {
  .footer-pdf-card {
    justify-content: flex-start;
  }
}

.pdf-link {
  display: inline-flex;
  align-items: center;
  gap: 0.75rem;
  padding: 0.65rem 0.95rem;
  border-radius: 0.85rem;
  background: #ffffff;
  border: 1px solid rgba(168, 85, 247, 0.25);
  box-shadow: 0 2px 8px rgba(109, 40, 217, 0.06);
  color: #1e1b4b;
  text-decoration: none;
  transition: all 0.2s cubic-bezier(0.16, 1, 0.3, 1);
  width: 100%;
  max-width: 20rem;
}

@media (min-width: 640px) {
  .pdf-link {
    width: auto;
    max-width: none;
  }
}

.pdf-link:hover {
  background-color: #faf5ff;
  border-color: rgba(168, 85, 247, 0.45);
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(109, 40, 217, 0.12);
}

.pdf-icon-box {
  width: 2.1rem;
  height: 2.1rem;
  border-radius: 0.5rem;
  background-color: #f3e8ff;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.link-icon {
  color: #7c3aed;
}

.pdf-info {
  display: flex;
  flex-direction: column;
  gap: 0.1rem;
  text-align: left;
}

.pdf-title {
  font-size: 0.8125rem;
  font-weight: 700;
  color: #1e1b4b;
}

.pdf-meta {
  font-size: 0.6875rem;
  font-family: var(--font-sans);
  color: #64748b;
}

.link-ext {
  margin-left: auto;
  opacity: 0.7;
  color: #7c3aed;
  transition: transform 0.2s ease, opacity 0.2s ease;
}

.pdf-link:hover .link-ext {
  opacity: 1;
  transform: translate(2px, -2px);
}

.footer-col-title {
  font-size: 0.8125rem;
  font-weight: 800;
  font-family: var(--font-sans);
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: #4c1d95;
  margin: 0;
}

.footer-links-list {
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 0.65rem;
}

.footer-link {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  color: #334155;
  text-decoration: none;
  font-size: 0.875rem;
  transition: color 0.2s ease, transform 0.2s ease;
}

.footer-link:hover {
  color: #6d28d9;
  transform: translateX(3px);
}

.footer-link.router-link-exact-active {
  color: #581c87;
  font-weight: 700;
}

.link-arrow,
.entity-icon {
  color: #7c3aed;
  flex-shrink: 0;
  transition: transform 0.2s ease;
}

.footer-link:hover .link-arrow {
  transform: translateX(2px);
}

.link-ext-subtle {
  opacity: 0.6;
  margin-left: 0.2rem;
  flex-shrink: 0;
  color: #7c3aed;
  transition: opacity 0.2s ease, transform 0.2s ease;
}

.footer-link:hover .link-ext-subtle {
  opacity: 1;
  transform: translate(1px, -1px);
}

.contact-details {
  font-style: normal;
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.contact-entry {
  display: flex;
  align-items: flex-start;
  gap: 0.65rem;
}

.contact-icon {
  color: #7c3aed;
  flex-shrink: 0;
  margin-top: 0.2rem;
}

.entry-title,
.entry-title-link {
  display: block;
  font-size: 0.875rem;
  font-weight: 700;
  color: #1e1b4b;
  text-decoration: none;
  margin-bottom: 0.1rem;
  transition: color 0.2s ease;
}

.entry-title-link:hover {
  color: #6d28d9;
}

.map-link {
  text-decoration: none;
  display: block;
  transition: color 0.2s ease;
}

.map-link:hover .entry-sub {
  color: #581c87;
  text-decoration: underline;
}

.entry-sub {
  display: block;
  font-size: 0.8125rem;
  color: #475569;
  line-height: 1.45;
  transition: color 0.2s ease;
}

.mail-link {
  color: #334155;
  text-decoration: none;
  font-size: 0.8125rem;
  font-weight: 500;
  transition: color 0.2s ease;
}

.mail-link:hover {
  color: #6d28d9;
  text-decoration: underline;
}

.parish-seal {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding-top: 0.65rem;
  border-top: 1px solid rgba(168, 85, 247, 0.2);
  font-size: 0.8125rem;
  font-weight: 600;
  color: #581c87;
}

.seal-icon {
  color: #7c3aed;
}

.footer-bottom {
  padding-top: 1.75rem;
  border-top: 1px solid rgba(168, 85, 247, 0.2);
  display: flex;
  flex-direction: column;
  gap: 1.25rem;
  justify-content: space-between;
}

@media (min-width: 768px) {
  .footer-bottom {
    flex-direction: row;
    align-items: center;
  }
}

.bottom-legal {
  display: flex;
  flex-direction: column;
  gap: 0.35rem;
}

@media (max-width: 767px) {
  .bottom-legal {
    text-align: center;
  }
}

.copyright-line {
  margin: 0;
  color: #334155;
  font-weight: 600;
}

.ethics-line {
  margin: 0;
  font-size: 0.75rem;
  color: #64748b;
}

.bottom-right-actions {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  flex-wrap: wrap;
}

@media (max-width: 767px) {
  .bottom-right-actions {
    justify-content: center;
  }
}

.bottom-badges {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  flex-wrap: wrap;
}

.bottom-badge {
  font-family: var(--font-sans);
  font-size: 0.6875rem;
  font-weight: 600;
  padding: 0.25rem 0.6rem;
  border-radius: 0.35rem;
  background-color: rgba(255, 255, 255, 0.85);
  border: 1px solid rgba(168, 85, 247, 0.2);
  color: #475569;
}

.diocesan-seal {
  background-color: #f3e8ff;
  color: #581c87;
  border: 1px solid rgba(168, 85, 247, 0.35);
}

.scroll-top-btn {
  width: 2.1rem;
  height: 2.1rem;
  border-radius: 0.45rem;
  background-color: #ffffff;
  border: 1px solid rgba(168, 85, 247, 0.28);
  box-shadow: 0 1px 3px rgba(109, 40, 217, 0.08);
  color: #7c3aed;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all 0.2s ease;
}

.scroll-top-btn:hover {
  background-color: #f3e8ff;
  border-color: rgba(168, 85, 247, 0.5);
  color: #581c87;
  transform: translateY(-2px);
}
</style>
