<script setup lang="ts">
import {
  Globe,
  Facebook,
  Instagram,
  Mail,
  ExternalLink
} from 'lucide-vue-next'
import { COMMUNITY_PARTNERS } from '@/data/siteContent'
</script>

<template>
  <section class="community-partners-section" aria-labelledby="partners-section-title">
    <div class="container partners-inner">
      <div class="partners-header">
        <h2 id="partners-section-title" class="partners-title">
          Entidades Parceiras
        </h2>
      </div>

      <div class="partners-grid">
        <div
          v-for="partner in COMMUNITY_PARTNERS"
          :key="partner.id"
          class="partner-card"
        >
          <!-- Logótipo da Entidade -->
          <div class="partner-logo-box">
            <img
              :src="partner.logo"
              :alt="`Logótipo ${partner.name}`"
              class="partner-logo-img"
              loading="lazy"
            />
          </div>

          <!-- Nome da Entidade -->
          <h3 class="partner-name">{{ partner.name }}</h3>

          <!-- Website e Redes Sociais -->
          <div class="partner-links">
            <!-- Website Oficial -->
            <a
              v-if="partner.website"
              :href="partner.website"
              target="_blank"
              rel="noopener noreferrer"
              class="partner-link-btn website-btn"
              :title="`Visitar website de ${partner.name} (abre num novo separador)`"
              :aria-label="`Website de ${partner.name} (abre num novo separador)`"
            >
              <Globe :size="15" aria-hidden="true" />
              <span>Website</span>
              <ExternalLink :size="11" class="ext-icon" aria-hidden="true" />
            </a>

            <div class="social-icons-group">
              <!-- Facebook -->
              <a
                v-if="partner.facebook"
                :href="partner.facebook"
                target="_blank"
                rel="noopener noreferrer"
                class="social-icon-btn fb-btn"
                :title="`Facebook de ${partner.name} (abre num novo separador)`"
                :aria-label="`Facebook de ${partner.name} (abre num novo separador)`"
              >
                <Facebook :size="16" aria-hidden="true" />
              </a>

              <!-- Instagram -->
              <a
                v-if="partner.instagram"
                :href="partner.instagram"
                target="_blank"
                rel="noopener noreferrer"
                class="social-icon-btn ig-btn"
                :title="`Instagram de ${partner.name} (abre num novo separador)`"
                :aria-label="`Instagram de ${partner.name} (abre num novo separador)`"
              >
                <Instagram :size="16" aria-hidden="true" />
              </a>

              <!-- E-mail -->
              <a
                v-if="partner.email"
                :href="`mailto:${partner.email}`"
                class="social-icon-btn email-btn"
                :title="`Enviar e-mail para ${partner.email}`"
                :aria-label="`E-mail de ${partner.name}: ${partner.email}`"
              >
                <Mail :size="16" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
/* ==========================================================================
   Secção das Entidades Parceiras — Design Limpo & Direto
   ========================================================================== */
.community-partners-section {
  padding: 3.5rem 0;
  background-color: #f8fafc;
  border-top: 1px solid #e2e8f0;
  border-bottom: 1px solid #e2e8f0;
}

.partners-inner {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 1rem;
}

@media (min-width: 640px) {
  .partners-inner {
    padding: 0 1.5rem;
  }
}

.partners-header {
  text-align: center;
  margin-bottom: 2.5rem;
}

.partners-title {
  font-size: 1.85rem;
  font-weight: 800;
  color: #0f172a;
  letter-spacing: -0.025em;
  margin: 0;
}

@media (min-width: 768px) {
  .partners-title {
    font-size: 2.25rem;
  }
}

/* Grelha de 4 Parceiros */
.partners-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 1.25rem;
}

@media (min-width: 540px) {
  .partners-grid {
    grid-template-columns: repeat(2, 1fr);
    gap: 1.5rem;
  }
}

@media (min-width: 1024px) {
  .partners-grid {
    grid-template-columns: repeat(4, 1fr);
    gap: 1.5rem;
  }
}

/* Card Individual */
.partner-card {
  background: #ffffff;
  border: 1px solid #e2e8f0;
  border-radius: 16px;
  padding: 1.75rem 1.25rem;
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  box-shadow: 0 2px 6px rgba(15, 23, 42, 0.04);
  transition: transform 0.22s cubic-bezier(0.16, 1, 0.3, 1),
              box-shadow 0.22s cubic-bezier(0.16, 1, 0.3, 1),
              border-color 0.2s ease;
}

.partner-card:hover {
  transform: translateY(-3px);
  box-shadow: 0 10px 24px rgba(15, 23, 42, 0.08);
  border-color: #cbd5e1;
}

/* Caixa do Logótipo */
.partner-logo-box {
  width: 100%;
  height: 90px;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 1.25rem;
  padding: 0.25rem;
}

.partner-logo-img {
  max-width: 100%;
  max-height: 85px;
  width: auto;
  height: auto;
  object-fit: contain;
  display: block;
  transition: transform 0.22s cubic-bezier(0.16, 1, 0.3, 1);
}

.partner-card:hover .partner-logo-img {
  transform: scale(1.05);
}

/* Nome do Parceiro */
.partner-name {
  font-size: 1.05rem;
  font-weight: 700;
  color: #0f172a;
  line-height: 1.35;
  margin: 0 0 1.25rem 0;
  min-height: 2.7rem;
  display: flex;
  align-items: center;
  justify-content: center;
}

/* Links e Redes Sociais */
.partner-links {
  margin-top: auto;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.65rem;
  width: 100%;
}

.partner-link-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.4rem;
  padding: 0.42rem 0.95rem;
  border-radius: 8px;
  font-size: 0.8125rem;
  font-weight: 700;
  text-decoration: none;
  background: #f8fafc;
  color: #1e293b;
  border: 1px solid #cbd5e1;
  transition: all 0.2s cubic-bezier(0.16, 1, 0.3, 1);
  width: 100%;
  max-width: 160px;
}

.partner-link-btn:hover {
  background: #4c1d95;
  color: #ffffff;
  border-color: #4c1d95;
  transform: translateY(-1px);
}

.ext-icon {
  opacity: 0.7;
}

.social-icons-group {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  flex-wrap: wrap;
}

.social-icon-btn {
  width: 36px;
  height: 36px;
  border-radius: 8px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border: 1px solid #e2e8f0;
  background: #ffffff;
  color: #64748b;
  text-decoration: none;
  transition: transform 0.2s cubic-bezier(0.16, 1, 0.3, 1),
              background-color 0.2s ease,
              color 0.2s ease,
              border-color 0.2s ease,
              box-shadow 0.2s ease;
}

.social-icon-btn:hover {
  transform: translateY(-2px);
}

.fb-btn:hover {
  background: #1877f2;
  color: #ffffff;
  border-color: #1877f2;
  box-shadow: 0 4px 10px rgba(24, 119, 242, 0.25);
}

.ig-btn:hover {
  background: radial-gradient(circle at 30% 107%, #fdf497 0%, #fdf497 5%, #fd5949 45%, #d6249f 60%, #285aeb 90%);
  color: #ffffff;
  border-color: transparent;
  box-shadow: 0 4px 10px rgba(214, 36, 159, 0.25);
}

.email-btn:hover {
  background: #4c1d95;
  color: #ffffff;
  border-color: #4c1d95;
  box-shadow: 0 4px 10px rgba(76, 29, 149, 0.25);
}

@media (prefers-reduced-motion: reduce) {
  .partner-card,
  .partner-logo-img,
  .partner-link-btn,
  .social-icon-btn {
    transition: none !important;
    transform: none !important;
  }
}
</style>
