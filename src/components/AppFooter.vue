<script setup lang="ts">
import { computed } from 'vue'
import { RouterLink } from 'vue-router'
import { NAVIGATION_ITEMS, SITE_INFO } from '@/data/siteContent'
import { ShieldCheck, Mail, MapPin, Heart, FileText } from 'lucide-vue-next'

const currentYear = computed(() => new Date().getFullYear())
</script>

<template>
  <footer class="site-footer" role="contentinfo">
    <div class="footer-inner">
      <div class="content-wrap">
        <div class="footer-grid">
          <!-- Coluna 1: Identidade e Missão -->
          <div class="footer-col brand-col">
            <div class="footer-logo">
              <span class="logo-text">EntreNós</span>
            </div>

            <p class="footer-mission">
              {{ SITE_INFO.description }}
            </p>

            <div class="footer-badges">
              <span class="parish-tag">Paróquia de Sermonde (São Pedro)</span>
              <span class="contest-tag">Atreve-te a Sonhar! — 4.ª edição</span>
            </div>
          </div>

          <!-- Coluna 2: Navegação Rápida -->
          <div class="footer-col nav-col">
            <h2 class="footer-title">Navegação</h2>
            <ul class="footer-nav-list" role="list">
              <li v-for="item in NAVIGATION_ITEMS" :key="item.to">
                <RouterLink :to="item.to" class="footer-link">
                  {{ item.label }}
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
                  <span>Dossiê do Projeto (PDF Oficial)</span>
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
                <span class="contact-value">Igreja Paroquial de São Pedro de Sermonde</span>
                <span class="contact-sub">Rua da Igreja, 4410-062 Sermonde, V. N. Gaia</span>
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
                  Concurso de Ideias <em>«Atreve-te a Sonhar!» (4.ª edição)</em> promovido pelo <strong>Secretariado da Pastoral Social da Diocese do Porto</strong>.
                </p>
              </div>
            </div>
          </div>
        </div>

        <!-- Rodapé Inferior (Direitos e Isenção Limpa) -->
        <div class="footer-bottom">
          <p class="copyright">
            © {{ currentYear }} EntreNós · Paróquia de Sermonde (São Pedro) · Diocese do Porto.
          </p>

          <div class="footer-disclaimer">
            <ShieldCheck :size="14" class="disc-shield" aria-hidden="true" />
            <span>Iniciativa de voluntariado comunitário. Não substitui as respostas profissionais das instituições sociais.</span>
          </div>
        </div>
      </div>
    </div>
  </footer>
</template>

<style scoped>
.site-footer {
  width: 100%;
  background-color: var(--color-ink);
  color: var(--color-ink-muted);
  border-top: 1px solid rgba(255, 255, 255, 0.1);
  padding: 4.5rem 0 3rem 0;
  margin-top: auto;
}

.footer-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 3rem;
  padding-bottom: 3.5rem;
  border-bottom: 1px solid rgba(255, 255, 255, 0.08);
}

@media (min-width: 768px) {
  .footer-grid {
    grid-template-columns: 1.5fr 1fr 1.2fr;
    gap: 4rem;
  }
}

.brand-col {
  display: flex;
  flex-direction: column;
  gap: 1.25rem;
}

.footer-logo {
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.logo-text {
  font-family: var(--font-display);
  font-size: 1.5rem;
  font-weight: 800;
  color: #ffffff;
  letter-spacing: -0.02em;
}

.footer-mission {
  font-size: 0.875rem;
  line-height: 1.6;
  color: rgba(255, 255, 255, 0.7);
  max-width: 32ch;
}

.footer-badges {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  margin-top: 0.5rem;
}

.parish-tag,
.contest-tag {
  display: inline-block;
  font-size: 0.75rem;
  padding: 0.35rem 0.65rem;
  border-radius: 4px;
  width: fit-content;
}

.parish-tag {
  background-color: rgba(255, 255, 255, 0.06);
  color: rgba(255, 255, 255, 0.85);
  font-weight: 500;
}

.contest-tag {
  background-color: rgba(142, 60, 204, 0.25);
  color: #d8b4fe;
  border: 1px solid rgba(142, 60, 204, 0.4);
  font-weight: 600;
}

.footer-title {
  font-family: var(--font-display);
  font-size: 0.875rem;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  font-weight: 700;
  color: #ffffff;
  margin-bottom: 1.5rem;
}

.footer-nav-list {
  list-style: none;
  padding: 0;
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
}

.footer-link {
  font-size: 0.875rem;
  color: rgba(255, 255, 255, 0.7);
  text-decoration: none;
  transition: color 0.15s ease;
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
}

.footer-link:hover {
  color: #ffffff;
}

.pdf-highlight {
  color: #c4b5fd;
  font-weight: 500;
}

.pdf-highlight:hover {
  color: #ffffff;
}

.contact-details {
  display: flex;
  flex-direction: column;
  gap: 1.25rem;
}

.contact-entry {
  display: flex;
  flex-direction: column;
  gap: 0.2rem;
}

.contact-label {
  font-size: 0.75rem;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  color: rgba(255, 255, 255, 0.4);
}

.contact-value {
  font-size: 0.875rem;
  color: #ffffff;
  font-weight: 500;
}

.contact-sub {
  font-size: 0.75rem;
  color: rgba(255, 255, 255, 0.5);
}

.contact-email {
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  font-size: 0.875rem;
  color: #c4b5fd;
  text-decoration: none;
  font-weight: 500;
  transition: color 0.15s ease;
}

.contact-email:hover {
  color: #ffffff;
}

.context-note {
  font-size: 0.75rem;
  line-height: 1.5;
  color: rgba(255, 255, 255, 0.6);
  margin-top: 0.25rem;
}

.footer-bottom {
  display: flex;
  flex-direction: column;
  gap: 1rem;
  padding-top: 2rem;
  font-size: 0.75rem;
}

@media (min-width: 768px) {
  .footer-bottom {
    flex-direction: row;
    justify-content: space-between;
    align-items: center;
  }
}

.copyright {
  margin: 0;
  color: rgba(255, 255, 255, 0.5);
}

.footer-disclaimer {
  display: flex;
  align-items: center;
  gap: 0.4rem;
  color: rgba(255, 255, 255, 0.45);
}

.disc-shield {
  color: #a78bfa;
  flex-shrink: 0;
}
</style>
