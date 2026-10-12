<script setup lang="ts">
import { RouterLink } from 'vue-router'
import { NAVIGATION_ITEMS } from '@/data/siteContent'
import {
  HeartHandshake,
  MapPin,
  AlertCircle,
  Plus,
  PhoneCall,
  ExternalLink,
  ShieldAlert
} from 'lucide-vue-next'
import logoGjs from '@/assets/grupodejovens.png'

const currentYear = new Date().getFullYear()
</script>

<template>
  <footer class="site-footer">
    <div class="container footer-container">
      <!-- Grelha Principal do Footer -->
      <div class="footer-grid">
        <!-- Coluna 1: Branding e Identidade Local -->
        <div class="footer-col brand-col">
          <div class="footer-brand-lockup">
            <div class="footer-logos">
              <div class="brand-logo-mini" aria-hidden="true">
                <HeartHandshake :size="18" />
              </div>
              <span class="brand-name">EntreNós</span>

              <div class="brand-plus-badge" aria-hidden="true">
                <Plus :size="12" stroke-width="3" />
              </div>

              <div class="gjs-badge-mini">
                <img
                  :src="logoGjs"
                  alt="Logótipo do Grupo de Jovens de Sermonde"
                  class="gjs-footer-img"
                />
              </div>
            </div>
            <p class="gjs-label">Grupo de Jovens de Sermonde</p>
          </div>

          <p class="brand-desc">
            Rede de proximidade e voluntariado intergeracional entre jovens e seniores. Uma iniciativa promovida pela Paróquia de São Pedro de Sermonde.
          </p>

          <div class="location-info">
            <MapPin :size="16" class="loc-icon" aria-hidden="true" />
            <span>Sermonde · Vila Nova de Gaia · Diocese do Porto</span>
          </div>
        </div>

        <!-- Coluna 2: Navegação Rápida -->
        <div class="footer-col links-col">
          <h2 class="footer-title">Navegação</h2>
          <ul class="footer-list">
            <li v-for="item in NAVIGATION_ITEMS" :key="item.to">
              <RouterLink :to="item.to" class="footer-link">
                {{ item.label }}
              </RouterLink>
            </li>
            <li>
              <RouterLink to="/pedir-apoio" class="footer-link highlight-link">
                Pedir Apoio
              </RouterLink>
            </li>
            <li>
              <RouterLink to="/demo" class="footer-link demo-highlight">
                Ver Demonstração do Piloto
              </RouterLink>
            </li>
          </ul>
        </div>

        <!-- Coluna 3: Enquadramento e Linhas Nacionais de Socorro -->
        <div class="footer-col notice-col">
          <h2 class="footer-title">Enquadramento Oficial</h2>
          <p class="footer-note">
            Candidatura à 4.ª edição do concurso de ideias <em>"Atreve-te a Sonhar!"</em> do Secretariado Diocesano da Pastoral da Juventude (SDPJ Porto).
          </p>

          <!-- Caixa de Apoio Urgente / Emergência -->
          <div class="emergency-box">
            <div class="emergency-head">
              <ShieldAlert :size="18" class="emergency-icon" aria-hidden="true" />
              <strong>Linhas Nacionais de Socorro</strong>
            </div>
            <div class="emergency-pills">
              <span class="emergency-pill">112 <span>Emergência</span></span>
              <span class="emergency-pill">808 24 24 24 <span>SNS 24</span></span>
              <span class="emergency-pill">144 <span>Emergência Social</span></span>
            </div>
          </div>
        </div>
      </div>

      <!-- Rodapé Inferior (Direitos e Isenção) -->
      <div class="footer-bottom">
        <p class="copyright-text">
          © {{ currentYear }} EntreNós · Paróquia de São Pedro de Sermonde · Diocese do Porto.
        </p>
        <p class="disclaimer-text">
          Protótipo demonstrativo desenvolvido para apresentação ao júri do concurso diocesano. Não recolhe nem armazena dados reais.
        </p>
      </div>
    </div>
  </footer>
</template>

<style scoped>
/* ==========================================================================
   Base do Rodapé
   ========================================================================== */
.site-footer {
  background-color: #1a0b2e; /* Roxo Profundo */
  color: #c4b5fd;
  padding: 4.5rem 0 2.5rem 0;
  border-top: 1px solid #2e1065;
}

.container {
  max-width: 1240px;
  margin: 0 auto;
  padding: 0 1.25rem;
}

.footer-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 2.5rem;
  padding-bottom: 3rem;
  border-bottom: 1px solid rgba(255, 255, 255, 0.08);
}

@media (min-width: 768px) {
  .footer-grid {
    grid-template-columns: 1.4fr 1fr 1.4fr;
    gap: 3.5rem;
  }
}

/* ==========================================================================
   Coluna 1: Marca & Localização
   ========================================================================== */
.footer-brand-lockup {
  margin-bottom: 1rem;
}

.footer-logos {
  display: flex;
  align-items: center;
  gap: 0.65rem;
  margin-bottom: 0.35rem;
}

.brand-logo-mini {
  width: 32px;
  height: 32px;
  border-radius: 8px;
  background: linear-gradient(135deg, #7c3aed 0%, #6d28d9 100%);
  color: #ffffff;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 2px 6px rgba(124, 58, 237, 0.3);
  flex-shrink: 0;
}

.brand-name {
  font-size: 1.35rem;
  font-weight: 800;
  color: #ffffff;
  letter-spacing: -0.02em;
}

.brand-plus-badge {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 20px;
  height: 20px;
  border-radius: 50%;
  background-color: rgba(255, 255, 255, 0.12);
  color: #c084fc;
  font-weight: 700;
  flex-shrink: 0;
}

.gjs-badge-mini {
  width: 32px;
  height: 32px;
  border-radius: 8px;
  background-color: #ffffff;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
  flex-shrink: 0;
}

.gjs-footer-img {
  width: 100%;
  height: 100%;
  object-fit: contain;
}

.gjs-label {
  font-size: 0.8125rem;
  color: #ddd6fe;
  font-weight: 600;
  margin: 0;
}

.brand-desc {
  font-size: 0.9rem;
  color: #c4b5fd;
  line-height: 1.65;
  margin-bottom: 1.25rem;
}

.location-info {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  font-size: 0.8125rem;
  color: #e9d5ff;
}

.loc-icon {
  color: #c084fc;
  flex-shrink: 0;
}

/* ==========================================================================
   Coluna 2: Links
   ========================================================================== */
.footer-title {
  font-size: 0.875rem;
  font-weight: 800;
  color: #ffffff;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  margin-bottom: 1.25rem;
}

.footer-list {
  list-style: none;
  padding: 0;
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: 0.65rem;
}

.footer-link {
  color: #c4b5fd;
  font-size: 0.925rem;
  font-weight: 500;
  text-decoration: none;
  transition: all 0.15s ease;
  display: inline-block;
}

.footer-link:hover {
  color: #ffffff;
  transform: translateX(3px);
}

.footer-link.highlight-link {
  color: #fef08a;
  font-weight: 700;
}

.footer-link.demo-highlight {
  color: #c084fc;
  font-weight: 600;
}

/* ==========================================================================
   Coluna 3: Emergência & Aviso Legal
   ========================================================================== */
.footer-note {
  font-size: 0.885rem;
  color: #c4b5fd;
  line-height: 1.6;
  margin-bottom: 1.25rem;
}

.footer-note em {
  color: #fef08a;
  font-style: normal;
  font-weight: 600;
}

.emergency-box {
  background-color: rgba(255, 255, 255, 0.05);
  border: 1px solid rgba(255, 255, 255, 0.12);
  border-radius: 14px;
  padding: 1rem 1.15rem;
}

.emergency-head {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  font-size: 0.8125rem;
  color: #ffffff;
  margin-bottom: 0.75rem;
}

.emergency-icon {
  color: #facc15;
}

.emergency-pills {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
}

.emergency-pill {
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  background-color: rgba(255, 255, 255, 0.08);
  color: #ffffff;
  font-size: 0.8125rem;
  font-weight: 700;
  padding: 0.25rem 0.6rem;
  border-radius: 6px;
  border: 1px solid rgba(255, 255, 255, 0.12);
}

.emergency-pill span {
  font-size: 0.7rem;
  color: #ddd6fe;
  font-weight: 500;
}

/* ==========================================================================
   Rodapé Inferior
   ========================================================================== */
.footer-bottom {
  padding-top: 1.75rem;
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
  align-items: flex-start;
}

@media (min-width: 768px) {
  .footer-bottom {
    flex-direction: row;
    justify-content: space-between;
    align-items: center;
  }
}

.copyright-text {
  font-size: 0.8125rem;
  color: #a78bfa;
  margin: 0;
  font-weight: 500;
}

.disclaimer-text {
  font-size: 0.75rem;
  color: #8b5cf6;
  margin: 0;
  max-width: 580px;
}
</style>