<script setup lang="ts">
import { RouterLink } from 'vue-router'
import { NAVIGATION_ITEMS, INSTITUTIONAL_INFO } from '@/data/siteContent'
import { HeartHandshake, MapPin, AlertCircle } from '@lucide/vue'
import logoGjs from '@/assets/grupodejovens.png'

const currentYear = new Date().getFullYear()
</script>

<template>
  <footer class="site-footer">
    <div class="container footer-container">
      <div class="footer-grid">
        <!-- Coluna 1: Sobre a Iniciativa e Junção Paroquial -->
        <div class="footer-col brand-col">
          <div class="footer-brand-lockup">
            <div class="footer-logos">
              <div class="brand-logo-mini" aria-hidden="true">
                <HeartHandshake :size="18" />
              </div>
              <span class="brand-name">EntreNós</span>
              <span class="lockup-sep">+</span>
              <div class="gjs-badge-mini">
                <img :src="logoGjs" alt="Logótipo do Grupo de Jovens de Sermonde" class="gjs-footer-img" />
              </div>
            </div>
            <p class="gjs-label">Grupo de Jovens de Sermonde</p>
          </div>

          <p class="brand-desc">
            Rede de proximidade e voluntariado entre jovens e seniores em Sermonde.
            Promovido pelo Grupo de Jovens da Paróquia de São Pedro de Sermonde.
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
              <RouterLink to="/pedir-apoio" class="footer-link">
                Pedir Apoio
              </RouterLink>
            </li>
            <li>
              <RouterLink to="/demo" class="footer-link demo-highlight">
                Área de Demonstração (Piloto)
              </RouterLink>
            </li>
          </ul>
        </div>

        <!-- Coluna 3: Enquadramento e Socorro -->
        <div class="footer-col notice-col">
          <h2 class="footer-title">Enquadramento Oficial</h2>
          <p class="footer-note">
            Candidatura à 4.ª edição do concurso de ideias <em>"Atreve-te a Sonhar!"</em> do Secretariado Diocesano da Pastoral da Juventude (SDPJ Porto).
          </p>

          <div class="emergency-box">
            <div class="emergency-head">
              <AlertCircle :size="16" class="emergency-icon" aria-hidden="true" />
              <strong>Linhas Nacionais de Socorro</strong>
            </div>
            <p class="emergency-numbers">
              Emergência: <strong>112</strong> · SNS 24: <strong>808 24 24 24</strong> · Emergência Social: <strong>144</strong>
            </p>
          </div>
        </div>
      </div>

      <!-- Barra Inferior de Direitos e Isenção -->
      <div class="footer-bottom">
        <p class="copyright-text">
          © {{ currentYear }} EntreNós · Paróquia de São Pedro de Sermonde · Diocese do Porto.
        </p>
        <p class="disclaimer-text">
          Protótipo demonstrativo para apresentação ao júri do concurso diocesano. Não recolhe dados reais de munícipes.
        </p>
      </div>
    </div>
  </footer>
</template>

<style scoped>
.site-footer {
  background-color: #170c24;
  color: #c4b5fd;
  padding: 4rem 0 2.5rem 0;
  border-top: 1px solid #2e1065;
}

.footer-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 2.5rem;
  padding-bottom: 2.5rem;
  border-bottom: 1px solid #2e1065;
}

@media (min-width: 768px) {
  .footer-grid {
    grid-template-columns: 1.5fr 1fr 1.5fr;
    gap: 3.5rem;
  }
}

.footer-brand-lockup {
  margin-bottom: 1rem;
}

.footer-logos {
  display: flex;
  align-items: center;
  gap: 0.65rem;
  margin-bottom: 0.25rem;
}

.brand-logo-mini {
  width: 28px;
  height: 28px;
  border-radius: var(--radius-sm);
  background-color: var(--color-brand-light);
  color: #ffffff;
  display: flex;
  align-items: center;
  justify-content: center;
}

.brand-name {
  font-size: 1.35rem;
  font-weight: 800;
  color: #ffffff;
  letter-spacing: -0.015em;
}

.lockup-sep {
  color: #a78bfa;
  font-size: 1.1rem;
  font-weight: 700;
}

.gjs-badge-mini {
  width: 28px;
  height: 28px;
  border-radius: var(--radius-sm);
  background-color: #ffffff;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
}

.gjs-footer-img {
  width: 100%;
  height: 100%;
  object-fit: contain;
}

.gjs-label {
  font-size: 0.8125rem;
  color: #d8b4fe;
  font-weight: 600;
  margin: 0;
}

.brand-desc {
  font-size: 0.885rem;
  color: #c4b5fd;
  line-height: 1.6;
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

/* Links */
.footer-title {
  font-size: 0.95rem;
  font-weight: 700;
  color: #ffffff;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  margin-bottom: 1rem;
}

.footer-list {
  list-style: none;
  padding: 0;
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: 0.55rem;
}

.footer-link {
  color: #c4b5fd;
  font-size: 0.9rem;
  text-decoration: none;
  transition: color 0.15s ease;
}

.footer-link:hover {
  color: #ffffff;
}

.footer-link.demo-highlight {
  color: #e879f9;
  font-weight: 600;
}

/* Aviso e Emergência */
.footer-note {
  font-size: 0.885rem;
  color: #c4b5fd;
  line-height: 1.6;
  margin-bottom: 1.25rem;
}

.footer-note em {
  color: #fef08a;
}

.emergency-box {
  background-color: #24143a;
  border-radius: var(--radius-sm);
  padding: 0.85rem 1rem;
  border: 1px solid #4c1d95;
}

.emergency-head {
  display: flex;
  align-items: center;
  gap: 0.45rem;
  font-size: 0.8125rem;
  color: #f5f3ff;
  margin-bottom: 0.35rem;
}

.emergency-icon {
  color: #fbbf24;
}

.emergency-numbers {
  font-size: 0.8125rem;
  color: #ddd6fe;
  margin: 0;
  line-height: 1.4;
}

.emergency-numbers strong {
  color: #ffffff;
}

/* Rodapé Inferior */
.footer-bottom {
  padding-top: 1.5rem;
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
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
}

.disclaimer-text {
  font-size: 0.75rem;
  color: #8b5cf6;
  margin: 0;
  max-width: 600px;
}
</style>
