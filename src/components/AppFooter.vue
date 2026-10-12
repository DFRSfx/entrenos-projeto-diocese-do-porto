<script setup lang="ts">
import { RouterLink } from 'vue-router'
import { NAVIGATION_ITEMS } from '@/data/siteContent'
import {
  HeartHandshake,
  MapPin,
  Plus,
  ShieldAlert
} from 'lucide-vue-next'
import logoGjs from '@/assets/grupodejovens.png'

const currentYear = new Date().getFullYear()
</script>

<template>
  <footer class="site-footer">
    <!-- Silhueta Vetorial de Cidade / Freguesia (Inspirada no Serve the City) -->
    <div class="footer-skyline-wrapper" aria-hidden="true">
      <svg
        class="footer-skyline-svg"
        viewBox="0 0 1440 90"
        preserveAspectRatio="none"
        fill="currentColor"
      >
        <path d="M0,90 L0,78 
          L20,78 L20,70 L34,70 L34,74 L46,74 L46,64 L60,64 L60,78 
          L80,78 L80,60 L86,60 L86,52 L92,46 L98,52 L98,60 L108,60 L108,78 
          L130,78 L130,68 L148,68 L148,78 
          L170,78 L170,55 L184,55 L184,65 L198,65 L198,78 
          L220,78 L220,62 L234,62 L234,74 L248,74 L248,58 L262,58 L262,78 
          <!-- Torre Sineira da Paróquia de Sermonde -->
          L285,78 L285,44 L292,44 L292,30 L295,30 L295,16 L297,16 L297,8 L299,8 L299,4 L301,4 L301,8 L303,8 L303,16 L305,16 L305,30 L308,30 L308,44 L315,44 L315,78 
          L335,78 L335,62 L350,62 L350,72 L365,72 L365,78 
          L390,78 L390,54 L408,54 L408,78 
          L428,78 L428,66 L442,66 L442,56 L455,56 L455,66 L470,66 L470,78 
          L492,78 L492,60 L508,60 L508,70 L522,70 L522,78 
          <!-- Casario e Telhados Tradicionais -->
          L545,78 L545,50 L555,50 L560,44 L565,50 L576,50 L576,64 L590,64 L590,78 
          L612,78 L612,58 L628,58 L628,68 L642,68 L642,78 
          <!-- Monumento Histórico / Skyline Porto & Gaia -->
          L668,78 L668,48 L676,48 L680,36 L684,36 L684,26 L686,26 L686,18 L688,18 L688,12 L690,12 L690,18 L692,18 L692,26 L694,26 L694,36 L698,36 L702,48 L712,48 L712,78 
          L734,78 L734,60 L750,60 L750,72 L766,72 L766,78 
          L788,78 L788,52 L802,52 L802,64 L818,64 L818,78 
          L838,78 L838,64 L850,64 L850,56 L862,56 L862,78 
          <!-- Capela de Sermonde -->
          L882,78 L882,46 L888,46 L892,38 L896,46 L905,46 L905,62 L918,62 L918,78 
          L938,78 L938,56 L954,56 L954,68 L970,68 L970,78 
          L990,78 L990,62 L1008,62 L1008,72 L1024,72 L1024,78 
          <!-- Perfil da Torre / Sé -->
          L1045,78 L1045,44 L1050,44 L1053,28 L1055,28 L1055,18 L1057,18 L1057,10 L1058,10 L1058,18 L1060,18 L1060,28 L1062,28 L1065,44 L1074,44 L1074,78 
          L1095,78 L1095,64 L1112,64 L1112,78 
          L1135,78 L1135,54 L1152,54 L1152,68 L1168,68 L1168,78 
          L1190,78 L1190,60 L1205,60 L1205,72 L1220,72 L1220,78 
          <!-- Bairro / Freguesia -->
          L1242,78 L1242,50 L1252,50 L1258,44 L1264,50 L1275,50 L1275,64 L1290,64 L1290,78 
          L1312,78 L1312,58 L1328,58 L1328,70 L1344,70 L1344,78 
          L1368,78 L1368,52 L1384,52 L1384,66 L1400,66 L1400,78 
          L1440,78 L1440,90 Z"
        />
      </svg>
    </div>

    <div class="footer-main-bg">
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
                    width="32"
                    height="32"
                  />
                </div>
              </div>
              <p class="gjs-label">Grupo de Jovens de Sermonde</p>
            </div>

            <p class="brand-desc">
              Rede de proximidade e voluntariado intergeracional entre jovens e seniores. Uma iniciativa viva promovida pela Paróquia de São Pedro de Sermonde.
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
    </div>
  </footer>
</template>

<style scoped>
/* ==========================================================================
   Base do Rodapé com Silhueta de Cidade
   ========================================================================== */
.site-footer {
  position: relative;
  background-color: transparent;
  color: #c4b5fd;
  width: 100%;
}

/* Transição de Silhueta de Cidade / Freguesia */
.footer-skyline-wrapper {
  width: 100%;
  overflow: hidden;
  line-height: 0;
  color: #1a0b2e; /* Mesma cor do fundo principal do footer */
  margin-bottom: -1px; /* Encaixe perfeito sem costuras */
}

.footer-skyline-svg {
  width: 100%;
  height: 52px;
  display: block;
}

@media (min-width: 768px) {
  .footer-skyline-svg {
    height: 75px;
  }
}

.footer-main-bg {
  background-color: #1a0b2e;
  padding: 4.5rem 0 2.5rem 0;
  border-top: 1px solid rgba(255, 255, 255, 0.08);
}

.footer-container {
  display: flex;
  flex-direction: column;
  gap: 3.5rem;
}

/* Grelha de Conteúdos */
.footer-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 3rem;
}

@media (min-width: 768px) {
  .footer-grid {
    grid-template-columns: 1.5fr 1fr;
    gap: 3rem;
  }
}

@media (min-width: 1024px) {
  .footer-grid {
    grid-template-columns: 1.6fr 1fr 1.4fr;
    gap: 3.5rem;
  }
}

/* Coluna 1: Branding e Logótipos */
.footer-col {
  display: flex;
  flex-direction: column;
}

.footer-brand-lockup {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  margin-bottom: 1.25rem;
}

.footer-logos {
  display: flex;
  align-items: center;
  gap: 0.75rem;
}

.brand-logo-mini {
  width: 32px;
  height: 32px;
  border-radius: var(--radius-sm);
  background-color: var(--color-brand-light);
  color: #ffffff;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.brand-name {
  font-family: var(--font-sans);
  font-size: 1.35rem;
  font-weight: 800;
  color: #ffffff;
  letter-spacing: -0.03em;
}

.brand-plus-badge {
  color: #d8b4fe;
  display: flex;
  align-items: center;
}

.gjs-badge-mini {
  width: 32px;
  height: 32px;
  border-radius: var(--radius-sm);
  background-color: #ffffff;
  border: 1px solid rgba(255, 255, 255, 0.2);
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
  padding: 2px;
}

.gjs-footer-img {
  width: 100%;
  height: 100%;
  object-fit: contain;
}

.gjs-label {
  font-size: 0.75rem;
  color: #e9d5ff;
  font-weight: 600;
  letter-spacing: 0.02em;
  margin: 0;
}

.brand-desc {
  font-size: 0.925rem;
  line-height: 1.65;
  color: #c4b5fd;
  margin: 0 0 1.25rem 0;
  max-width: 440px;
}

.location-info {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  font-size: 0.8125rem;
  color: #a78bfa;
}

.loc-icon {
  flex-shrink: 0;
}

/* Coluna 2: Navegação */
.footer-title {
  color: #ffffff;
  font-size: 1.05rem;
  font-weight: 700;
  margin-bottom: 1.25rem;
  letter-spacing: -0.01em;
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
  text-decoration: none;
  font-size: 0.9rem;
  font-weight: 500;
  transition: color 0.15s ease, transform 0.15s ease;
  display: inline-block;
}

.footer-link:hover {
  color: #ffffff;
  transform: translateX(3px);
  text-decoration: none;
}

.highlight-link {
  color: #fef08a !important;
  font-weight: 700;
}

.demo-highlight {
  color: #67e8f9 !important;
  font-weight: 600;
}

/* Coluna 3: Enquadramento & Linhas de Socorro */
.footer-note {
  font-size: 0.875rem;
  line-height: 1.6;
  color: #c4b5fd;
  margin: 0 0 1.5rem 0;
}

.footer-note em {
  color: #fef08a;
  font-style: italic;
}

.emergency-box {
  background-color: rgba(255, 255, 255, 0.05);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: var(--radius-md);
  padding: 1rem 1.25rem;
}

.emergency-head {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  color: #ffffff;
  font-size: 0.8125rem;
  margin-bottom: 0.75rem;
}

.emergency-icon {
  color: #f87171;
  flex-shrink: 0;
}

.emergency-pills {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
}

.emergency-pill {
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  background-color: rgba(0, 0, 0, 0.25);
  border: 1px solid rgba(255, 255, 255, 0.12);
  padding: 0.25rem 0.6rem;
  border-radius: var(--radius-sm);
  font-size: 0.775rem;
  font-weight: 700;
  color: #ffffff;
}

.emergency-pill span {
  font-weight: 400;
  color: #94a3b8;
  font-size: 0.7rem;
}

/* Linha Inferior */
.footer-bottom {
  padding-top: 2rem;
  border-top: 1px solid rgba(255, 255, 255, 0.08);
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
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
  color: #94a3b8;
  margin: 0;
}

.disclaimer-text {
  font-size: 0.75rem;
  color: #64748b;
  margin: 0;
  max-width: 480px;
}
</style>
