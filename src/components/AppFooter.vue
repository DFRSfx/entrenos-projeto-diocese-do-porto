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
              <RouterLink to="/" class="footer-link">
                <ChevronRight :size="14" class="link-arrow" aria-hidden="true" />
                <span>Início</span>
              </RouterLink>
            </li>
            <li>
              <RouterLink to="/como-funciona" class="footer-link">
                <ChevronRight :size="14" class="link-arrow" aria-hidden="true" />
                <span>Como Funciona (12 Workshops)</span>
              </RouterLink>
            </li>
            <li>
              <RouterLink to="/participar" class="footer-link">
                <ChevronRight :size="14" class="link-arrow" aria-hidden="true" />
                <span>Participar & Inscrições</span>
              </RouterLink>
            </li>
            <li>
              <RouterLink to="/demo" class="footer-link">
                <ChevronRight :size="14" class="link-arrow" aria-hidden="true" />
                <span>Consola de Demonstração</span>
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

      <!-- Barra Inferior de Direitos e Transparência -->
      <div class="footer-bottom-bar">
        <p class="copyright-text">
          &copy; {{ new Date().getFullYear() }} EntreNós · Paróquia de São Pedro de Sermonde &amp; Grupo de Jovens de Sermonde.
        </p>
        <p class="diocese-credit">
          Candidatura ao Concurso <em>«Atreve-te a Sonhar!»</em> · Diocese do Porto
        </p>
      </div>
    </div>
  </footer>
</template>

<style scoped>
.site-footer {
  background-color: #0f172a;
  color: #94a3b8;
  border-top: 1px solid #1e293b;
  padding: 3.5rem 0 2rem 0;
  font-size: 0.875rem;
}

.footer-inner {
  display: flex;
  flex-direction: column;
  gap: 3rem;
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

.footer-col-title {
  color: #f8fafc;
  font-size: 0.95rem;
  font-weight: 700;
  margin: 0;
  letter-spacing: -0.01em;
}

.footer-brand {
  display: inline-block;
}

.footer-logo-img {
  height: 2.5rem;
  width: auto;
  object-fit: contain;
  filter: brightness(0) invert(1);
}

.brand-desc {
  color: #cbd5e1;
  font-size: 0.82rem;
  line-height: 1.5;
  margin: 0;
}

.brand-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem;
}

.tag-item {
  display: inline-flex;
  align-items: center;
  padding: 0.2rem 0.55rem;
  border-radius: 9999px;
  font-size: 0.68rem;
  font-weight: 700;
  letter-spacing: 0.02em;
}

.diocesan-tag {
  background-color: rgba(147, 51, 234, 0.2);
  color: #d8b4fe;
  border: 1px solid rgba(147, 51, 234, 0.4);
}

.parish-tag {
  background-color: rgba(59, 130, 246, 0.2);
  color: #93c5fd;
  border: 1px solid rgba(59, 130, 246, 0.4);
}

.youth-tag {
  background-color: rgba(16, 185, 129, 0.2);
  color: #6ee7b7;
  border: 1px solid rgba(16, 185, 129, 0.4);
}

.footer-pdf-card {
  margin-top: 0.25rem;
}

.pdf-link {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  padding: 0.75rem 0.85rem;
  border-radius: 0.6rem;
  background-color: rgba(255, 255, 255, 0.05);
  border: 1px solid rgba(255, 255, 255, 0.1);
  color: #f8fafc;
  text-decoration: none;
  transition: all 0.15s ease;
}

.pdf-link:hover {
  background-color: rgba(255, 255, 255, 0.1);
  border-color: #a855f7;
  color: #ffffff;
}

.link-icon {
  color: #c084fc;
  flex-shrink: 0;
}

.pdf-info {
  display: flex;
  flex-direction: column;
  gap: 0.15rem;
  flex: 1;
}

.pdf-title {
  font-size: 0.8rem;
  font-weight: 700;
  line-height: 1.2;
}

.pdf-meta {
  font-size: 0.68rem;
  color: #94a3b8;
}

.link-ext {
  color: #64748b;
  flex-shrink: 0;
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
  color: #cbd5e1;
  text-decoration: none;
  font-size: 0.82rem;
  transition: color 0.15s ease, transform 0.15s ease;
}

.footer-link:hover {
  color: #ffffff;
  transform: translateX(2px);
}

.link-arrow {
  color: #64748b;
  transition: color 0.15s ease;
}

.footer-link:hover .link-arrow {
  color: #c084fc;
}

.contact-details {
  display: flex;
  flex-direction: column;
  gap: 0.9rem;
}

.contact-entry {
  display: flex;
  align-items: flex-start;
  gap: 0.65rem;
  font-size: 0.82rem;
}

.contact-icon {
  color: #a855f7;
  margin-top: 0.2rem;
  flex-shrink: 0;
}

.entry-title {
  display: block;
  color: #f8fafc;
  font-weight: 600;
}

.entry-sub {
  display: block;
  color: #94a3b8;
  font-size: 0.78rem;
}

.mail-link {
  color: #c084fc;
  text-decoration: none;
  transition: color 0.15s ease;
}

.mail-link:hover {
  color: #e9d5ff;
  text-decoration: underline;
}

.parish-seal {
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
  padding: 0.35rem 0.65rem;
  border-radius: 0.4rem;
  background-color: rgba(255, 255, 255, 0.04);
  border: 1px solid rgba(255, 255, 255, 0.07);
  width: fit-content;
  margin-top: 0.25rem;
}

.seal-icon {
  color: #d8b4fe;
  font-weight: bold;
}

.seal-text {
  font-size: 0.72rem;
  font-weight: 600;
  color: #cbd5e1;
}

.footer-bottom-bar {
  padding-top: 1.75rem;
  border-top: 1px solid #1e293b;
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  font-size: 0.75rem;
  color: #64748b;
  text-align: center;
}

@media (min-width: 640px) {
  .footer-bottom-bar {
    flex-direction: row;
    justify-content: space-between;
    text-align: left;
  }
}

.footer-bottom-bar p {
  margin: 0;
}

.diocese-credit em {
  font-style: italic;
  color: #94a3b8;
}
</style>
