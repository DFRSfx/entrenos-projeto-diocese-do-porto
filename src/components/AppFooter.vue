<script setup lang="ts">
import { RouterLink } from 'vue-router'
import {
  MapPin,
  Mail,
  Shield,
  FileText,
  Lock,
  ExternalLink,
  ChevronRight,
  Info
} from 'lucide-vue-next'
import { SITE_INFO } from '@/data/siteContent'
</script>

<template>
  <footer role="contentinfo" class="app-footer">
    <div class="container footer-inner">
      <div class="footer-grid">
        <!-- Coluna 1: Identidade e Enquadramento Oficial -->
        <div class="footer-col brand-col">
          <div class="footer-brand">
            <RouterLink to="/" class="footer-logo-link" aria-label="EntreNós — Voltar à página inicial">
              <img
                src="/logo1-rect.png"
                alt="Logótipo EntreNós"
                class="footer-logo-img"
              />
            </RouterLink>
          </div>
          <p class="brand-desc">
            Iniciativa intergeracional comunitária promovida pelo
            <strong>Grupo de Jovens da Paróquia de Sermonde (São Pedro)</strong>,
            candidata à 4.ª edição do concurso <em>«Atreve-te a Sonhar!»</em> do
            Secretariado da Pastoral Social da Diocese do Porto.
          </p>
          <div class="badge-edicao">
            <Info :size="14" class="badge-icon" aria-hidden="true" />
            <span>4.ª Edição · Atreve-te a Sonhar! · 2026</span>
          </div>
        </div>

        <!-- Coluna 2: Navegação Principal -->
        <div class="footer-col">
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
                <span>Ser Voluntário</span>
              </RouterLink>
            </li>
            <li>
              <RouterLink to="/pedir-apoio" class="footer-link">
                <ChevronRight :size="14" class="link-arrow" aria-hidden="true" />
                <span>Sinalizar Apoio</span>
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
                <span>A Nossa Equipa</span>
              </RouterLink>
            </li>
          </ul>
        </div>

        <!-- Coluna 3: Compromisso & Segurança -->
        <div class="footer-col">
          <h2 class="footer-col-title">Transparência</h2>
          <ul class="footer-links-list">
            <li>
              <RouterLink to="/seguranca" class="footer-link">
                <Shield :size="14" class="link-icon" aria-hidden="true" />
                <span>Regras de Proteção</span>
              </RouterLink>
            </li>
            <li>
              <RouterLink to="/demo" class="footer-link highlight-link">
                <span class="live-dot" aria-hidden="true"></span>
                <span>Área de Demonstração</span>
              </RouterLink>
            </li>
            <li>
              <a
                href="/Projeto_EntreNos_Grupo_Jovens_Sermonde.pdf"
                target="_blank"
                rel="noopener noreferrer"
                class="footer-link pdf-link"
                title="Descarregar proposta oficial em formato PDF"
              >
                <FileText :size="14" class="link-icon" aria-hidden="true" />
                <span>Dossiê da Proposta (PDF)</span>
              </a>
            </li>
            <li>
              <a
                href="https://pastoralsocial.pt"
                target="_blank"
                rel="noopener noreferrer"
                class="footer-link external"
              >
                <ExternalLink :size="14" class="link-icon" aria-hidden="true" />
                <span>Pastoral Social Porto</span>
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

        <!-- Coluna 4: Contacto e Localização -->
        <div class="footer-col contact-col">
          <h2 class="footer-col-title">Localização</h2>
          <div class="contact-details">
            <div class="contact-entry">
              <MapPin :size="16" class="contact-icon" aria-hidden="true" />
              <div>
                <strong class="entry-title">{{ SITE_INFO.parishName }}</strong>
                <span class="entry-sub">Rua da Igreja, Sermonde, VN Gaia</span>
                <span class="entry-sub">Diocese do Porto</span>
              </div>
            </div>
            <div class="contact-entry">
              <Mail :size="16" class="contact-icon" aria-hidden="true" />
              <div>
                <span class="entry-sub">Contacto do Grupo de Jovens</span>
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
            Iniciativa de cariz estritamente voluntário e comunitário. Não recolhemos dados comerciais
            nem intermediamos pagamentos.
          </p>
        </div>

        <div class="bottom-trust-badges">
          <span class="trust-badge">
            <Shield :size="13" aria-hidden="true" />
            <span>Voluntariado Seguro</span>
          </span>
          <span class="trust-badge">
            <Lock :size="13" aria-hidden="true" />
            <span>Privacidade Respeitada</span>
          </span>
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
  line-height: 1.6;
  border-top: 1px solid rgba(255, 255, 255, 0.08);
  margin-top: auto;
  position: relative;
  z-index: 10;
}

.footer-inner {
  padding-top: 3.5rem;
  padding-bottom: 2.5rem;
}

.footer-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 2.5rem;
  padding-bottom: 3rem;
  border-bottom: 1px solid rgba(255, 255, 255, 0.08);
}

@media (min-width: 640px) {
  .footer-grid {
    grid-template-columns: repeat(2, 1fr);
    gap: 2.5rem 2rem;
  }
}

@media (min-width: 1024px) {
  .footer-grid {
    grid-template-columns: 1.4fr 1fr 1fr 1.2fr;
    gap: 2.5rem;
  }
}

.footer-col {
  display: flex;
  flex-direction: column;
}

.footer-col-title {
  color: #f8fafc;
  font-size: 0.875rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  margin: 0 0 1.25rem 0;
}

.footer-brand {
  display: flex;
  align-items: center;
  margin-bottom: 1rem;
}

.footer-logo-link {
  display: inline-flex;
  background: #ffffff;
  border-radius: 10px;
  padding: 0.35rem 0.6rem;
  line-height: 0;
  text-decoration: none;
  transition: transform 0.2s cubic-bezier(0.16, 1, 0.3, 1),
              box-shadow 0.2s cubic-bezier(0.16, 1, 0.3, 1);
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.15);
}

.footer-logo-link:hover {
  transform: translateY(-2px) scale(1.03);
  box-shadow: 0 6px 16px rgba(0, 0, 0, 0.28);
}

.footer-logo-link:active {
  transform: translateY(0) scale(0.98);
}

.footer-logo-img {
  height: 52px;
  width: auto;
  max-width: 160px;
  object-fit: contain;
  display: block;
}

@media (min-width: 768px) {
  .footer-logo-img {
    height: 58px;
    max-width: 180px;
  }
}

.brand-desc {
  margin: 0 0 1.25rem 0;
  color: #94a3b8;
  font-size: 0.85rem;
  line-height: 1.65;
}

.brand-desc strong {
  color: #e2e8f0;
  font-weight: 600;
}

.brand-desc em {
  color: #c4b5fd;
  font-style: normal;
  font-weight: 600;
}

.badge-edicao {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.4rem 0.75rem;
  background: rgba(124, 58, 237, 0.12);
  border: 1px solid rgba(124, 58, 237, 0.28);
  border-radius: 6px;
  color: #c4b5fd;
  font-size: 0.75rem;
  font-weight: 600;
  width: fit-content;
}

.badge-icon {
  color: #a78bfa;
  flex-shrink: 0;
  opacity: 0.8;
}

.footer-links-list {
  list-style: none;
  padding: 0;
  margin: 0;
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
  font-size: 0.875rem;
  transition: color 0.18s cubic-bezier(0.16, 1, 0.3, 1),
              transform 0.18s cubic-bezier(0.16, 1, 0.3, 1);
  width: fit-content;
}

.footer-link:hover {
  color: #ffffff;
  transform: translateX(3px);
}

.link-arrow {
  color: #64748b;
  transition: transform 0.18s ease, color 0.18s ease;
}

.footer-link:hover .link-arrow {
  color: #a78bfa;
  transform: translateX(2px);
}

.link-icon {
  color: #818cf8;
  opacity: 0.85;
  transition: color 0.18s ease;
}

.footer-link:hover .link-icon {
  color: #c4b5fd;
}

.highlight-link {
  color: #e2e8f0;
  font-weight: 600;
}

.live-dot {
  width: 7px;
  height: 7px;
  background-color: #22c55e;
  border-radius: 50%;
  box-shadow: 0 0 8px rgba(34, 197, 94, 0.6);
  flex-shrink: 0;
}

.pdf-link {
  color: #fde68a;
}

.pdf-link .link-icon {
  color: #f59e0b;
}

.contact-details {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.contact-entry {
  display: flex;
  align-items: flex-start;
  gap: 0.75rem;
}

.contact-icon {
  color: #818cf8;
  margin-top: 0.2rem;
  flex-shrink: 0;
}

.entry-title {
  display: block;
  color: #f1f5f9;
  font-size: 0.875rem;
  font-weight: 600;
}

.entry-sub {
  display: block;
  color: #94a3b8;
  font-size: 0.8125rem;
}

.mail-link {
  color: #a78bfa;
  text-decoration: none;
  font-size: 0.8125rem;
  font-weight: 500;
  transition: color 0.15s ease;
}

.mail-link:hover {
  color: #ffffff;
  text-decoration: underline;
}

.parish-seal {
  margin-top: 1.25rem;
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.35rem 0.65rem;
  border-radius: 6px;
  background: rgba(255, 255, 255, 0.04);
  border: 1px solid rgba(255, 255, 255, 0.08);
  font-size: 0.75rem;
  color: #94a3b8;
  width: fit-content;
}

.seal-icon {
  color: #c4b5fd;
  font-weight: 700;
}

.footer-bottom {
  padding-top: 2rem;
  display: flex;
  flex-direction: column;
  gap: 1.25rem;
  align-items: flex-start;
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
  color: #94a3b8;
  font-size: 0.8125rem;
}

.ethics-line {
  margin: 0;
  color: #64748b;
  font-size: 0.75rem;
}

.bottom-trust-badges {
  display: flex;
  align-items: center;
  gap: 1rem;
  flex-wrap: wrap;
}

.trust-badge {
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  font-size: 0.75rem;
  color: #94a3b8;
  background: rgba(255, 255, 255, 0.04);
  padding: 0.3rem 0.6rem;
  border-radius: 9999px;
  border: 1px solid rgba(255, 255, 255, 0.08);
}

.trust-badge svg {
  color: #818cf8;
  flex-shrink: 0;
}

@media (max-width: 767px) {
  .footer-col {
    display: flex;
    flex-direction: column;
    align-items: center;
    text-align: center;
  }

  .footer-links-list {
    align-items: center;
  }

  .footer-brand {
    justify-content: center;
  }

  .brand-desc {
    text-align: center;
  }

  .badge-edicao {
    margin: 0 auto;
  }

  .contact-details {
    align-items: center;
  }

  .contact-entry {
    flex-direction: column;
    align-items: center;
    text-align: center;
    gap: 0.35rem;
  }

  .contact-icon {
    margin-top: 0;
  }

  .parish-seal {
    margin: 1.25rem auto 0 auto;
  }

  .footer-bottom {
    align-items: center;
    text-align: center;
  }

  .bottom-trust-badges {
    justify-content: center;
  }
}
</style>
