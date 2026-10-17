<script setup lang="ts">
import {
  Globe,
  Facebook,
  Instagram,
  Mail,
  ExternalLink,
  Quote,
  CheckCircle2,
  Handshake,
  Sparkles
} from 'lucide-vue-next'
import { COMMUNITY_PARTNERS } from '@/data/siteContent'
</script>

<template>
  <section class="community-partners-section" aria-labelledby="partners-section-title">
    <div class="container partners-inner">
      <!-- Cabeçalho Editorial da Secção -->
      <div class="partners-header">
        <div class="partners-badge-wrapper">
          <span class="partners-badge">
            <Handshake :size="15" aria-hidden="true" />
            <span>Rede Local de Proximidade</span>
          </span>
        </div>
        <h2 id="partners-section-title" class="partners-title">
          Entidades Parceiras & Rede Comunitária
        </h2>
        <p class="partners-subtitle">
          O <strong>EntreNós</strong> não caminha sozinho. A verdadeira força deste projeto reside na união das forças
          vivas de Sermonde — da autarquia local às associações culturais, solidárias e musicais — cada uma colocando
          espaços, saberes e afeto ao serviço dos nossos seniores.
        </p>
      </div>

      <!-- Grelha Editorial das 4 Entidades Parceiras -->
      <div class="partners-grid">
        <article
          v-for="partner in COMMUNITY_PARTNERS"
          :key="partner.id"
          class="partner-card"
          :aria-label="partner.name"
        >
          <!-- Cabeçalho do Card: Logo + Categoria + Nome -->
          <div class="partner-top">
            <div class="partner-logo-box">
              <img
                :src="partner.logo"
                :alt="`Logótipo da ${partner.name}`"
                class="partner-logo-img"
                loading="lazy"
              />
            </div>

            <div class="partner-meta">
              <span class="partner-category-badge">{{ partner.category }}</span>
              <h3 class="partner-name">{{ partner.name }}</h3>
              <div class="partner-role-pill">
                <Sparkles :size="13" class="role-icon" aria-hidden="true" />
                <span>{{ partner.roleSummary }}</span>
              </div>
            </div>
          </div>

          <!-- Corpo do Card: Descrição, Citação (se aplicável) e Destaques -->
          <div class="partner-body">
            <p class="partner-desc">{{ partner.description }}</p>

            <!-- Testemunho / Citação Oficial da Entidade -->
            <blockquote v-if="partner.quote" class="partner-quote">
              <Quote :size="20" class="quote-icon" aria-hidden="true" />
              <p class="quote-text">«{{ partner.quote }}»</p>
              <footer class="quote-author">— Declaração oficial da Direção</footer>
            </blockquote>

            <!-- Destaques / O que oferecem concretamente -->
            <div class="partner-highlights">
              <span class="highlights-title">O que oferece e desempenha:</span>
              <ul class="highlights-list">
                <li v-for="(item, idx) in partner.highlights" :key="idx" class="highlight-item">
                  <CheckCircle2 :size="15" class="check-icon" aria-hidden="true" />
                  <span>{{ item }}</span>
                </li>
              </ul>
            </div>
          </div>

          <!-- Rodapé do Card: Redes Sociais, Website e Contacto -->
          <div class="partner-footer">
            <div class="partner-socials">
              <!-- Website Oficial -->
              <a
                v-if="partner.website"
                :href="partner.website"
                target="_blank"
                rel="noopener noreferrer"
                class="social-btn website-btn"
                :title="`Visitar website oficial de ${partner.name} (abre num novo separador)`"
                :aria-label="`Website de ${partner.name} (abre num novo separador)`"
              >
                <Globe :size="15" aria-hidden="true" />
                <span>Website</span>
                <ExternalLink :size="11" class="ext-icon" aria-hidden="true" />
              </a>

              <!-- Facebook -->
              <a
                v-if="partner.facebook"
                :href="partner.facebook"
                target="_blank"
                rel="noopener noreferrer"
                class="social-icon-btn fb-btn"
                :title="`Página de Facebook de ${partner.name} (abre num novo separador)`"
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
                :title="`Perfil de Instagram de ${partner.name} (abre num novo separador)`"
                :aria-label="`Instagram de ${partner.name} (abre num novo separador)`"
              >
                <Instagram :size="16" aria-hidden="true" />
              </a>

              <!-- E-mail direto -->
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
        </article>
      </div>

      <!-- Nota de Agradecimento e Abertura Comunitária -->
      <div class="partners-closing-note">
        <p>
          Tem interesse em juntar a sua instituição, associação ou coletividade à rede do
          <strong>EntreNós</strong>?
          <a href="/participar" class="closing-link">
            Fale connosco e participe nesta missão comum de proximidade intergeracional.
          </a>
        </p>
      </div>
    </div>
  </section>
</template>

<style scoped>
/* ==========================================================================
   Secção das Entidades Parceiras
   ========================================================================== */
.community-partners-section {
  padding: 4.5rem 0;
  background: linear-gradient(180deg, #f8fafc 0%, #ffffff 100%);
  border-top: 1px solid #e2e8f0;
  border-bottom: 1px solid #e2e8f0;
  position: relative;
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

/* ==========================================================================
   Cabeçalho Editorial
   ========================================================================== */
.partners-header {
  text-align: center;
  max-width: 780px;
  margin: 0 auto 3rem auto;
}

.partners-badge-wrapper {
  display: flex;
  justify-content: center;
  margin-bottom: 0.85rem;
}

.partners-badge {
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
  background-color: #f5f3ff;
  color: #4c1d95;
  border: 1px solid #ddd6fe;
  font-size: 0.8125rem;
  font-weight: 700;
  padding: 0.35rem 0.85rem;
  border-radius: 9999px;
  letter-spacing: 0.02em;
}

.partners-title {
  font-size: 1.875rem;
  font-weight: 800;
  color: #0f172a;
  letter-spacing: -0.025em;
  line-height: 1.25;
  margin: 0 0 1rem 0;
}

@media (min-width: 768px) {
  .partners-title {
    font-size: 2.35rem;
  }
}

.partners-subtitle {
  font-size: 1rem;
  color: #475569;
  line-height: 1.65;
  margin: 0;
}

.partners-subtitle strong {
  color: #0f172a;
  font-weight: 700;
}

/* ==========================================================================
   Grelha de Cards de Parceiros
   ========================================================================== */
.partners-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 1.75rem;
}

@media (min-width: 768px) {
  .partners-grid {
    grid-template-columns: repeat(2, 1fr);
    gap: 2rem;
  }
}

/* ==========================================================================
   Design do Card Individual de Parceria
   ========================================================================== */
.partner-card {
  background: #ffffff;
  border: 1px solid #e2e8f0;
  border-radius: 16px;
  padding: 1.75rem;
  display: flex;
  flex-direction: column;
  box-shadow: 0 2px 8px rgba(15, 23, 42, 0.04);
  transition: transform 0.25s cubic-bezier(0.16, 1, 0.3, 1),
              box-shadow 0.25s cubic-bezier(0.16, 1, 0.3, 1),
              border-color 0.2s ease;
  position: relative;
}

.partner-card:hover {
  transform: translateY(-3px);
  box-shadow: 0 12px 28px rgba(15, 23, 42, 0.08);
  border-color: #c4b5fd;
}

/* Topo do Card */
.partner-top {
  display: flex;
  align-items: flex-start;
  gap: 1.25rem;
  padding-bottom: 1.25rem;
  border-bottom: 1px solid #f1f5f9;
}

.partner-logo-box {
  width: 76px;
  height: 76px;
  background: #ffffff;
  border: 1px solid #e2e8f0;
  border-radius: 14px;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 0.5rem;
  flex-shrink: 0;
  box-shadow: 0 1px 3px rgba(15, 23, 42, 0.06);
  transition: transform 0.25s cubic-bezier(0.16, 1, 0.3, 1),
              border-color 0.2s ease;
}

.partner-card:hover .partner-logo-box {
  transform: scale(1.04);
  border-color: #ddd6fe;
}

.partner-logo-img {
  max-width: 100%;
  max-height: 100%;
  object-fit: contain;
  display: block;
}

.partner-meta {
  display: flex;
  flex-direction: column;
  gap: 0.3rem;
  min-width: 0;
  flex: 1;
}

.partner-category-badge {
  font-size: 0.72rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  color: #7c3aed;
  background: #f5f3ff;
  border: 1px solid #ede9fe;
  padding: 0.18rem 0.55rem;
  border-radius: 6px;
  width: fit-content;
}

.partner-name {
  font-size: 1.15rem;
  font-weight: 800;
  color: #0f172a;
  margin: 0;
  line-height: 1.3;
}

.partner-role-pill {
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  font-size: 0.8125rem;
  font-weight: 600;
  color: #334155;
  background: #f8fafc;
  border: 1px solid #e2e8f0;
  padding: 0.22rem 0.6rem;
  border-radius: 6px;
  width: fit-content;
  margin-top: 0.15rem;
}

.role-icon {
  color: #7c3aed;
  flex-shrink: 0;
}

/* Corpo do Card */
.partner-body {
  padding: 1.25rem 0;
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 1.15rem;
}

.partner-desc {
  font-size: 0.885rem;
  line-height: 1.6;
  color: #475569;
  margin: 0;
}

/* Citação / Testemunho da Entidade */
.partner-quote {
  background: #faf5ff;
  border-left: 3px solid #8b5cf6;
  border-radius: 0 10px 10px 0;
  padding: 0.85rem 1rem;
  margin: 0;
  position: relative;
}

.quote-icon {
  color: #8b5cf6;
  opacity: 0.4;
  margin-bottom: 0.25rem;
}

.quote-text {
  font-size: 0.865rem;
  font-style: italic;
  font-weight: 600;
  color: #3b0764;
  line-height: 1.5;
  margin: 0 0 0.35rem 0;
}

.quote-author {
  font-size: 0.72rem;
  font-weight: 700;
  color: #7c3aed;
  text-transform: uppercase;
  letter-spacing: 0.04em;
}

/* Lista de Ações / Contributos */
.partner-highlights {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.highlights-title {
  font-size: 0.75rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  color: #64748b;
}

.highlights-list {
  list-style: none;
  padding: 0;
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: 0.45rem;
}

.highlight-item {
  display: flex;
  align-items: flex-start;
  gap: 0.5rem;
  font-size: 0.84rem;
  color: #334155;
  line-height: 1.45;
}

.check-icon {
  color: #7c3aed;
  flex-shrink: 0;
  margin-top: 0.15rem;
}

/* ==========================================================================
   Rodapé com Ações e Redes Sociais
   ========================================================================== */
.partner-footer {
  padding-top: 1.15rem;
  border-top: 1px solid #f1f5f9;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.75rem;
  flex-wrap: wrap;
}

.partner-socials {
  display: flex;
  align-items: center;
  gap: 0.55rem;
  flex-wrap: wrap;
  width: 100%;
}

.social-btn {
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  padding: 0.42rem 0.85rem;
  border-radius: 8px;
  font-size: 0.8125rem;
  font-weight: 700;
  text-decoration: none;
  transition: all 0.2s cubic-bezier(0.16, 1, 0.3, 1);
  margin-right: auto;
}

.website-btn {
  background: #f8fafc;
  color: #1e293b;
  border: 1px solid #cbd5e1;
}

.website-btn:hover {
  background: #4c1d95;
  color: #ffffff;
  border-color: #4c1d95;
  transform: translateY(-1px);
}

.ext-icon {
  opacity: 0.7;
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
              border-color 0.2s ease;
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

/* ==========================================================================
   Nota de Encerramento da Secção
   ========================================================================== */
.partners-closing-note {
  margin-top: 3rem;
  padding: 1.25rem 1.75rem;
  background: #ffffff;
  border: 1px dashed #cbd5e1;
  border-radius: 12px;
  text-align: center;
}

.partners-closing-note p {
  margin: 0;
  font-size: 0.92rem;
  color: #475569;
  line-height: 1.6;
}

.partners-closing-note strong {
  color: #0f172a;
}

.closing-link {
  color: #4c1d95;
  font-weight: 700;
  text-decoration: underline;
  text-underline-offset: 3px;
  transition: color 0.15s ease;
  margin-left: 0.25rem;
}

.closing-link:hover {
  color: #6b21a8;
}

/* ==========================================================================
   Acessibilidade: Redução de Movimento
   ========================================================================== */
@media (prefers-reduced-motion: reduce) {
  .partner-card,
  .partner-logo-box,
  .social-btn,
  .social-icon-btn {
    transition: none !important;
    transform: none !important;
  }
}
</style>
