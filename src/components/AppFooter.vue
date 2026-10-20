<script setup lang="ts">
import { RouterLink } from 'vue-router'
import {
  FileText,
  ExternalLink,
  ChevronRight,
  Mail,
  MapPin,
  Heart,
  ShieldCheck,
  Church
} from 'lucide-vue-next'
import { SITE_INFO } from '@/data/siteContent'
</script>

<template>
  <footer role="contentinfo" class="site-footer">
    <div class="container footer-inner">
      <!-- Grelha Principal do Rodapé (4 Colunas) -->
      <div class="footer-main-grid">
        <!-- Coluna 1: Identidade e Enquadramento da Candidatura -->
        <div class="footer-col brand-col">
          <RouterLink to="/" class="footer-brand" aria-label="EntreNós — Início">
            <img
              src="/logo1-rect.png"
              alt="Logótipo EntreNós"
              class="footer-logo-img"
            />
          </RouterLink>

          <p class="brand-desc">
            Candidatura à 4.ª edição do concurso <em>«Atreve-te a Sonhar!»</em>, promovido pelo Secretariado da Pastoral Social da Diocese do Porto.
          </p>

          <div class="brand-tags">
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
              <FileText :size="18" class="link-icon" aria-hidden="true" />
              <div class="pdf-info">
                <span class="pdf-title">Dossiê da Proposta Oficial</span>
                <span class="pdf-meta">8 páginas · 21 secções · PDF</span>
              </div>
              <ExternalLink :size="13" class="link-ext" aria-hidden="true" />
            </a>
          </div>
        </div>

        <!-- Coluna 2: Navegação Rápida do Projeto -->
        <div class="footer-col">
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
        </div>

        <!-- Coluna 3: Entidades Envolvidas e Comunidade -->
        <div class="footer-col">
          <h2 class="footer-col-title">Comunidade Local</h2>
          <ul class="footer-links-list">
            <li>
              <span class="footer-entity-item">
                <Church :size="14" class="entity-icon" aria-hidden="true" />
                <span>Paróquia de São Pedro de Sermonde</span>
              </span>
            </li>
            <li>
              <a
                :href="SITE_INFO.gjsUrl"
                target="_blank"
                rel="noopener noreferrer"
                class="footer-link"
              >
                <ChevronRight :size="14" class="link-arrow" aria-hidden="true" />
                <span>Grupo de Jovens de Sermonde</span>
                <ExternalLink :size="11" class="link-ext-subtle" aria-hidden="true" />
              </a>
            </li>
            <li>
              <span class="footer-entity-item">
                <Heart :size="14" class="entity-icon" aria-hidden="true" />
                <span>Centro Social de Sermonde</span>
              </span>
            </li>
            <li>
              <span class="footer-entity-item">
                <ShieldCheck :size="14" class="entity-icon" aria-hidden="true" />
                <span>Pastoral Social · Diocese do Porto</span>
              </span>
            </li>
          </ul>
        </div>

        <!-- Coluna 4: Contacto e Localização em Sermonde -->
        <div class="footer-col">
          <h2 class="footer-col-title">Contacto Paroquial</h2>
          <div class="contact-details">
            <div class="contact-entry">
              <MapPin :size="16" class="contact-icon" aria-hidden="true" />
              <div>
                <span class="entry-title">Paróquia de Sermonde</span>
                <span class="entry-sub">Largo da Igreja, Sermonde</span>
                <span class="entry-sub">Vila Nova de Gaia, Portugal</span>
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
              <span class="seal-icon">✦</span>
              <span>«Atreve-te a Sonhar!» 2026</span>
            </div>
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
    gap: 3rem;
  }
}

@media (min-width: 1024px) {
  .footer-main-grid {
    grid-template-columns: 1.5fr 1fr 1fr 1.25fr;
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

.link-icon {
  color: #a855f7;
  flex-shrink: 0;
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

.link-ext-subtle {
  opacity: 0.5;
  margin-left: 0.2rem;
}

.footer-entity-item {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  color: #cbd5e1;
  font-size: 0.875rem;
}

.entity-icon {
  color: #a855f7;
  flex-shrink: 0;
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
