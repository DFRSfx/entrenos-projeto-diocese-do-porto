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
    <!-- Linha de brilho superior subtil para separar do fundo claro da página -->
    <div class="footer-top-glow" aria-hidden="true"></div>

    <div class="container footer-inner">
      <!-- Grelha Principal do Rodapé (4 Colunas) -->
      <div class="footer-main-grid">
        <!-- Coluna 1: Identidade e Enquadramento da Candidatura -->
        <div class="footer-col brand-col">
          <RouterLink to="/" class="footer-brand" aria-label="EntreNós — Voltar ao Início">
            <div class="footer-logo-badge">
              <img
                src="/logo1-rect.png"
                alt="Logótipo EntreNós"
                class="footer-logo-img"
                loading="lazy"
              />
            </div>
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
                  <span class="entry-sub">Largo da Igreja, Sermonde</span>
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
  background-color: #0b0718;
  color: #94a3b8;
  border-top: 1px solid rgba(255, 255, 255, 0.08);
  padding: 4.5rem 0 2.25rem;
  font-size: 0.875rem;
  overflow: hidden;
}

/* Linha luminosa de destaque no topo do rodapé */
.footer-top-glow {
  position: absolute;
  top: 0;
  left: 50%;
  transform: translateX(-50%);
  width: min(80%, 48rem);
  height: 1px;
  background: linear-gradient(
    90deg,
    transparent 0%,
    rgba(168, 85, 247, 0.55) 50%,
    transparent 100%
  );
}

.footer-inner {
  display: flex;
  flex-direction: column;
  gap: 3.5rem;
}

.footer-main-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 2.5rem;
}

@media (min-width: 640px) {
  .footer-main-grid {
    grid-template-columns: repeat(2, 1fr);
    gap: 3rem;
  }
}

@media (min-width: 1024px) {
  .footer-main-grid {
    grid-template-columns: 1.55fr 0.95fr 1.15fr 1.15fr;
    gap: 2.5rem;
  }
}

.footer-col {
  display: flex;
  flex-direction: column;
  gap: 1.25rem;
}

.footer-brand {
  display: inline-flex;
  align-items: center;
  text-decoration: none;
  width: max-content;
}

.footer-logo-badge {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  background: rgba(255, 255, 255, 0.96);
  padding: 0.35rem 0.75rem;
  border-radius: 0.6rem;
  border: 1px solid rgba(168, 85, 247, 0.25);
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.25);
  transition: transform 0.2s ease, box-shadow 0.2s ease;
}

.footer-brand:hover .footer-logo-badge {
  transform: translateY(-1px);
  box-shadow: 0 6px 20px rgba(168, 85, 247, 0.2);
}

.footer-logo-img {
  height: 2.1rem;
  width: auto;
  object-fit: contain;
  display: block;
}

.brand-desc {
  font-size: 0.875rem;
  line-height: 1.6;
  color: #cbd5e1;
  max-width: 22rem;
  margin: 0;
}

.brand-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem;
}

.tag-item {
  font-family: var(--font-mono);
  font-size: 0.6875rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  padding: 0.2rem 0.55rem;
  border-radius: 9999px;
  background-color: rgba(255, 255, 255, 0.03);
  border: 1px solid rgba(255, 255, 255, 0.14);
  color: #e2e8f0;
}

.footer-pdf-card {
  margin-top: 0.25rem;
}

.pdf-link {
  display: inline-flex;
  align-items: center;
  gap: 0.75rem;
  padding: 0.65rem 0.9rem;
  border-radius: 0.65rem;
  background-color: rgba(255, 255, 255, 0.04);
  border: 1px solid rgba(255, 255, 255, 0.1);
  color: #ffffff;
  text-decoration: none;
  transition: all 0.2s ease;
}

.pdf-link:hover {
  background-color: rgba(168, 85, 247, 0.12);
  border-color: rgba(168, 85, 247, 0.35);
  transform: translateY(-1px);
}

.pdf-icon-box {
  width: 2.1rem;
  height: 2.1rem;
  border-radius: 0.45rem;
  background-color: rgba(168, 85, 247, 0.15);
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.link-icon {
  color: #c084fc;
}

.pdf-info {
  display: flex;
  flex-direction: column;
  gap: 0.1rem;
}

.pdf-title {
  font-size: 0.8125rem;
  font-weight: 600;
  color: #ffffff;
}

.pdf-meta {
  font-size: 0.6875rem;
  font-family: var(--font-mono);
  color: #94a3b8;
}

.link-ext {
  margin-left: 0.35rem;
  opacity: 0.6;
  transition: transform 0.2s ease, opacity 0.2s ease;
}

.pdf-link:hover .link-ext {
  opacity: 1;
  transform: translate(1px, -1px);
}

.footer-col-title {
  font-size: 0.8125rem;
  font-weight: 700;
  font-family: var(--font-mono);
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: #ffffff;
  margin: 0;
}

.footer-links-list {
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
}

.footer-link {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  color: #cbd5e1;
  text-decoration: none;
  font-size: 0.875rem;
  transition: color 0.2s ease, transform 0.2s ease;
}

.footer-link:hover {
  color: #ffffff;
  transform: translateX(3px);
}

.footer-link.router-link-exact-active {
  color: #e9d5ff;
  font-weight: 600;
}

.link-arrow,
.entity-icon {
  color: #a855f7;
  flex-shrink: 0;
  transition: transform 0.2s ease;
}

.footer-link:hover .link-arrow {
  transform: translateX(2px);
}

.link-ext-subtle {
  opacity: 0.55;
  margin-left: 0.15rem;
  flex-shrink: 0;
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
  color: #a855f7;
  flex-shrink: 0;
  margin-top: 0.2rem;
}

.entry-title,
.entry-title-link {
  display: block;
  font-size: 0.875rem;
  font-weight: 600;
  color: #ffffff;
  text-decoration: none;
  margin-bottom: 0.1rem;
  transition: color 0.2s ease;
}

.entry-title-link:hover {
  color: #d8b4fe;
}

.map-link {
  text-decoration: none;
  display: block;
  transition: color 0.2s ease;
}

.map-link:hover .entry-sub {
  color: #e2e8f0;
  text-decoration: underline;
}

.entry-sub {
  display: block;
  font-size: 0.8125rem;
  color: #94a3b8;
  line-height: 1.45;
  transition: color 0.2s ease;
}

.mail-link {
  color: #cbd5e1;
  text-decoration: none;
  font-size: 0.8125rem;
  transition: color 0.2s ease;
}

.mail-link:hover {
  color: #d8b4fe;
  text-decoration: underline;
}

.parish-seal {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding-top: 0.65rem;
  border-top: 1px solid rgba(255, 255, 255, 0.08);
  font-size: 0.8125rem;
  font-weight: 500;
  color: #cbd5e1;
}

.seal-icon {
  color: #a855f7;
}

.footer-bottom {
  padding-top: 2rem;
  border-top: 1px solid rgba(255, 255, 255, 0.08);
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

.copyright-line {
  margin: 0;
  color: #cbd5e1;
  font-weight: 500;
}

.ethics-line {
  margin: 0;
  font-size: 0.75rem;
  color: #94a3b8;
}

.bottom-right-actions {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  flex-wrap: wrap;
}

.bottom-badges {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  flex-wrap: wrap;
}

.bottom-badge {
  font-family: var(--font-mono);
  font-size: 0.6875rem;
  padding: 0.25rem 0.6rem;
  border-radius: 0.25rem;
  background-color: rgba(255, 255, 255, 0.05);
  color: #cbd5e1;
}

.diocesan-seal {
  background-color: rgba(168, 85, 247, 0.15);
  color: #d8b4fe;
  border: 1px solid rgba(168, 85, 247, 0.28);
}

.scroll-top-btn {
  width: 2rem;
  height: 2rem;
  border-radius: 0.375rem;
  background-color: rgba(255, 255, 255, 0.05);
  border: 1px solid rgba(255, 255, 255, 0.12);
  color: #cbd5e1;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all 0.2s ease;
}

.scroll-top-btn:hover {
  background-color: rgba(168, 85, 247, 0.2);
  border-color: rgba(168, 85, 247, 0.4);
  color: #ffffff;
  transform: translateY(-2px);
}
</style>