<script setup lang="ts">
import { RouterLink } from 'vue-router'
import {
  FileText,
  MapPin,
  Mail,
  ExternalLink,
  ChevronRight
} from 'lucide-vue-next'
import { SITE_INFO } from '@/data/siteContent'
</script>

<template>
  <footer class="site-footer" role="contentinfo">
    <div class="container footer-inner">
      <!-- Grelha Principal de Navegação (4 Colunas) -->
      <div class="footer-main-grid">
        <!-- Coluna 1: Identidade, Logo e Paróquia -->
        <div class="footer-col brand-col">
          <RouterLink to="/" class="footer-brand" aria-label="EntreNós — Início">
            <img
              src="/logo1-rect.png"
              alt="Logótipo EntreNós"
              class="footer-logo-img"
            />
          </RouterLink>

          <p class="brand-desc">
            {{ SITE_INFO.description }}
          </p>

          <!-- Badges de Enquadramento Oficial -->
          <div class="brand-tags">
            <span class="tag-item diocesan-tag">Diocese do Porto</span>
            <span class="tag-item parish-tag">Pastoral Social</span>
            <span class="tag-item youth-tag">Grupo de Jovens</span>
          </div>

          <!-- Documento PDF em Destaque no Rodapé -->
          <div class="footer-pdf-card">
            <a
              :href="SITE_INFO.pdfPath"
              target="_blank"
              rel="noopener noreferrer"
              class="pdf-link"
            >
              <FileText :size="18" class="link-icon" aria-hidden="true" />
              <div class="pdf-info">
                <strong class="pdf-title">Dossiê da Proposta Oficial</strong>
                <span class="pdf-meta">PDF · 8 Páginas · 21 Secções</span>
              </div>
              <ExternalLink :size="13" class="link-ext" aria-hidden="true" />
            </a>
          </div>
        </div>

        <!-- Coluna 2: Navegação Rápida do Projeto -->
        <div class="footer-col nav-col">
          <h2 class="footer-col-title">O Projeto</h2>
          <ul class="footer-links-list">
            <li>
              <RouterLink to="/como-funciona" class="footer-link">
                <ChevronRight :size="14" class="link-arrow" aria-hidden="true" />
                <span>Como Funciona</span>
              </RouterLink>
            </li>
            <li>
              <RouterLink to="/participar" class="footer-link">
                <ChevronRight :size="14" class="link-arrow" aria-hidden="true" />
                <span>Voluntariado Jovem</span>
              </RouterLink>
            </li>
            <li>
              <RouterLink to="/pedir-apoio" class="footer-link">
                <ChevronRight :size="14" class="link-arrow" aria-hidden="true" />
                <span>Inscrições & Informações</span>
              </RouterLink>
            </li>
            <li>
              <RouterLink to="/impacto" class="footer-link">
                <ChevronRight :size="14" class="link-arrow" aria-hidden="true" />
                <span>Metas & Indicadores</span>
              </RouterLink>
            </li>
            <li>
              <RouterLink to="/sobre" class="footer-link">
                <ChevronRight :size="14" class="link-arrow" aria-hidden="true" />
                <span>Sobre o Projeto</span>
              </RouterLink>
            </li>
          </ul>
        </div>

        <!-- Coluna 3: Entidades Locais de Sermonde -->
        <div class="footer-col partners-col">
          <h2 class="footer-col-title">Entidades Locais</h2>
          <ul class="footer-links-list">
            <li>
              <a
                href="https://jf-sermonde.pt"
                target="_blank"
                rel="noopener noreferrer"
                class="footer-link external"
              >
                <ExternalLink :size="14" class="link-icon" aria-hidden="true" />
                <span>Junta de Freguesia</span>
              </a>
            </li>
            <li>
              <a
                href="https://cultural.sermonde.pt"
                target="_blank"
                rel="noopener noreferrer"
                class="footer-link external"
              >
                <ExternalLink :size="14" class="link-icon" aria-hidden="true" />
                <span>Sermonde Cultural</span>
              </a>
            </li>
            <li>
              <a
                href="https://maranatha.com/"
                target="_blank"
                rel="noopener noreferrer"
                class="footer-link external"
              >
                <ExternalLink :size="14" class="link-icon" aria-hidden="true" />
                <span>Tenda do Encontro</span>
              </a>
            </li>
            <li>
              <a
                href="https://www.facebook.com/tunajuvenildesermonde"
                target="_blank"
                rel="noopener noreferrer"
                class="footer-link external"
              >
                <ExternalLink :size="14" class="link-icon" aria-hidden="true" />
                <span>Tuna Juvenil</span>
              </a>
            </li>
            <li>
              <a
                :href="SITE_INFO.gjsUrl"
                target="_blank"
                rel="noopener noreferrer"
                class="footer-link external"
              >
                <ExternalLink :size="14" class="link-icon" aria-hidden="true" />
                <span>Jovens de Sermonde</span>
              </a>
            </li>
          </ul>
        </div>

        <!-- Coluna 4: Localização e Contactos -->
        <div class="footer-col contact-col">
          <h2 class="footer-col-title">Localização & Espaço</h2>
          <div class="contact-details">
            <div class="contact-entry">
              <MapPin :size="16" class="contact-icon" aria-hidden="true" />
              <div>
                <strong class="entry-title">Centro Social de Sermonde</strong>
                <span class="entry-sub">Espaço das atividades (~80 lugares)</span>
                <span class="entry-sub">Plataforma elevatória · Acessível</span>
              </div>
            </div>
            <div class="contact-entry">
              <Mail :size="16" class="contact-icon" aria-hidden="true" />
              <div>
                <span class="entry-sub">Coordenação do Projeto</span>
                <a :href="`mailto:${SITE_INFO.contactEmail}`" class="mail-link">
                  {{ SITE_INFO.contactEmail }}
                </a>
              </div>
            </div>
          </div>
          <div class="parish-seal">
            <span class="seal-icon">†</span>
            <span class="seal-text">Paróquia de São Pedro de Sermonde</span>
          </div>
        </div>
      </div>

      <!-- Barra Inferior de Direitos e Enquadramento Ético -->
      <div class="footer-bottom">
        <div class="bottom-legal">
          <p class="copyright-line">
            © 2026 Projeto EntreNós · Grupo de Jovens de Sermonde. Concurso «Atreve-te a Sonhar!».
          </p>
          <p class="ethics-line">
            Iniciativa de cariz estritamente comunitário e voluntário. Não recolhemos dados comerciais nem intermediamos pagamentos.
          </p>
        </div>

        <div class="bottom-badges">
          <span class="bottom-badge">Sermonde, Vila Nova de Gaia</span>
          <span class="bottom-badge diocesan-seal">Diocese do Porto</span>
        </div>
      </div>
    </div>
  </footer>
</template>

<style scoped>
.site-footer {
  background-color: #0b0718;
  color: #94a3b8;
  border-top: 1px solid rgba(255, 255, 255, 0.08);
  padding: 4.5rem 0 2rem;
  font-size: 0.875rem;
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
  }
}

@media (min-width: 1024px) {
  .footer-main-grid {
    grid-template-columns: 2fr 1fr 1fr 1.5fr;
    gap: 3rem;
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
}

.footer-logo-img {
  height: 2.25rem;
  width: auto;
  object-fit: contain;
  background-color: #ffffff;
  padding: 0.25rem 0.65rem;
  border-radius: 0.5rem;
}

.brand-desc {
  font-size: 0.875rem;
  line-height: 1.6;
  color: #cbd5e1;
  max-width: 22rem;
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
  border: 1px solid rgba(255, 255, 255, 0.15);
  color: #e2e8f0;
}

.footer-pdf-card {
  margin-top: 0.5rem;
}

.pdf-link {
  display: inline-flex;
  align-items: center;
  gap: 0.75rem;
  padding: 0.65rem 0.85rem;
  border-radius: 0.5rem;
  background-color: rgba(255, 255, 255, 0.05);
  border: 1px solid rgba(255, 255, 255, 0.1);
  color: #ffffff;
  text-decoration: none;
  transition: background-color 0.2s ease, border-color 0.2s ease;
}

.pdf-link:hover {
  background-color: rgba(255, 255, 255, 0.1);
  border-color: rgba(255, 255, 255, 0.25);
}

.pdf-info {
  display: flex;
  flex-direction: column;
}

.pdf-title {
  font-size: 0.8125rem;
  color: #ffffff;
}

.pdf-meta {
  font-size: 0.6875rem;
  color: #94a3b8;
}

.link-ext {
  margin-left: auto;
  opacity: 0.6;
}

.footer-col-title {
  font-size: 0.875rem;
  font-weight: 700;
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
  gap: 0.65rem;
}

.footer-link {
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  color: #94a3b8;
  text-decoration: none;
  font-size: 0.875rem;
  transition: color 0.2s ease, transform 0.2s ease;
}

.footer-link:hover {
  color: #ffffff;
  transform: translateX(2px);
}

.link-arrow {
  color: #a855f7;
}

.contact-details {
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

.entry-title {
  display: block;
  font-size: 0.875rem;
  color: #ffffff;
}

.entry-sub {
  display: block;
  font-size: 0.8125rem;
  color: #94a3b8;
}

.mail-link {
  color: #cbd5e1;
  text-decoration: none;
  transition: color 0.2s ease;
}

.mail-link:hover {
  color: #ffffff;
  text-decoration: underline;
}

.parish-seal {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding-top: 0.5rem;
  border-top: 1px solid rgba(255, 255, 255, 0.08);
  font-size: 0.8125rem;
  color: #cbd5e1;
}

.seal-icon {
  color: #a855f7;
  font-weight: bold;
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
  color: #64748b;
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
  color: #94a3b8;
}

.diocesan-seal {
  background-color: rgba(168, 85, 247, 0.15);
  color: #d8b4fe;
  border: 1px solid rgba(168, 85, 247, 0.25);
}
</style>
