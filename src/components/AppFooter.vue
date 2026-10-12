<script setup lang="ts">
import { RouterLink } from 'vue-router'
import { NAVIGATION_ITEMS, INSTITUTIONAL_INFO } from '@/data/siteContent'
import { ShieldAlert, MapPin, Church, PhoneCall } from '@lucide/vue'

const currentYear = new Date().getFullYear()
</script>

<template>
  <footer class="app-footer">
    <div class="container footer-container">
      <!-- Cabeçalho do Rodapé Institucional -->
      <div class="footer-institutional-header">
        <div class="footer-diocese-badge">
          <Church :size="20" class="diocese-icon" aria-hidden="true" />
          <span class="diocese-title">Diocese do Porto · Secretariado Diocesano da Pastoral da Juventude</span>
        </div>
        <div class="contest-ref">
          4.ª Edição do Concurso de Ideias "Atreve-te a Sonhar!" (2024–2025)
        </div>
      </div>

      <div class="footer-grid">
        <!-- Coluna: Identidade e Promotores -->
        <div class="footer-col brand-col">
          <div class="footer-brand">
            <span class="brand-name">EntreNós</span>
            <p class="brand-subname">
              Iniciativa de Proximidade Intergeracional e Combate à Solidão
            </p>
          </div>

          <div class="entity-info-block">
            <p class="entity-lead">
              <strong>{{ INSTITUTIONAL_INFO.group }}</strong>
            </p>
            <p class="entity-sub">
              {{ INSTITUTIONAL_INFO.parish }}
            </p>
            <div class="location-row">
              <MapPin :size="15" aria-hidden="true" />
              <span>{{ INSTITUTIONAL_INFO.community }} · {{ INSTITUTIONAL_INFO.municipality }}</span>
            </div>
          </div>
        </div>

        <!-- Coluna: Índice Institucional -->
        <div class="footer-col">
          <h2 class="footer-heading">Índice do Portal</h2>
          <ul class="footer-links">
            <li v-for="item in NAVIGATION_ITEMS" :key="item.to">
              <RouterLink :to="item.to" class="footer-link">
                {{ item.label }}
              </RouterLink>
            </li>
            <li>
              <RouterLink to="/pedir-apoio" class="footer-link">
                Canais de Apoio
              </RouterLink>
            </li>
            <li>
              <RouterLink to="/demo" class="footer-link highlight">
                Grelha de Demonstração (Piloto)
              </RouterLink>
            </li>
          </ul>
        </div>

        <!-- Coluna: Salvaguarda e Contactos Oficiais -->
        <div class="footer-col disclaimer-col">
          <h2 class="footer-heading">Salvaguarda e Emergência</h2>
          <div class="disclaimer-card">
            <div class="disclaimer-header">
              <ShieldAlert :size="16" class="disclaimer-icon" aria-hidden="true" />
              <strong class="disclaimer-title">Estatuto de Demonstração</strong>
            </div>
            <p class="disclaimer-text">
              Portal documental e protótipo submetido ao júri do concurso diocesano. Não realiza registos nem armazena dados de pessoas reais.
            </p>
            <div class="emergency-contacts-subblock">
              <div class="emergency-sub-title">
                <PhoneCall :size="14" aria-hidden="true" />
                <span>Linhas Nacionais de Socorro</span>
              </div>
              <p class="contacts-line">
                Emergência: <strong>112</strong> · SNS 24: <strong>808 24 24 24</strong> · Emergência Social: <strong>144</strong>
              </p>
            </div>
          </div>
        </div>
      </div>

      <div class="footer-bottom">
        <p class="copyright">
          © {{ currentYear }} EntreNós · Paróquia de São Pedro de Sermonde · Diocese do Porto.
        </p>
        <p class="footer-motto">
          "A tecnologia apoia e organiza; a presença humana acolhe e cuida."
        </p>
      </div>
    </div>
  </footer>
</template>

<style scoped>
.app-footer {
  background-color: #241430;
  color: #ede5f0;
  border-top: 2px solid #3d2252;
  padding-top: 3.5rem;
  padding-bottom: 2.5rem;
  margin-top: 5rem;
}

.footer-container {
  display: flex;
  flex-direction: column;
  gap: 2.25rem;
}

.footer-institutional-header {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  padding-bottom: 1.5rem;
  border-bottom: 1px solid rgba(255, 255, 255, 0.12);
}

.footer-diocese-badge {
  display: flex;
  align-items: center;
  gap: 0.65rem;
  color: #f7e6a1;
  font-family: var(--font-sans);
  font-size: 0.85rem;
  font-weight: 700;
  letter-spacing: 0.02em;
}

.diocese-icon {
  color: #f7e6a1;
}

.contest-ref {
  font-size: 0.8rem;
  color: #d8cde0;
  text-transform: uppercase;
  letter-spacing: 0.05em;
}

.footer-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 2.5rem;
}

@media (min-width: 768px) {
  .footer-grid {
    grid-template-columns: 1.4fr 0.9fr 1.7fr;
  }
}

.brand-name {
  font-family: var(--font-serif);
  font-size: 1.6rem;
  font-weight: 700;
  color: #ffffff;
  display: block;
  letter-spacing: -0.015em;
  margin-bottom: 0.35rem;
}

.brand-subname {
  font-size: 0.875rem;
  color: #c9bace;
  line-height: 1.5;
  margin-bottom: 1.25rem;
}

.entity-info-block {
  background-color: rgba(255, 255, 255, 0.04);
  border: 1px solid rgba(255, 255, 255, 0.08);
  border-radius: var(--radius-xs);
  padding: 1rem 1.25rem;
}

.entity-lead {
  color: #ffffff;
  font-size: 0.95rem;
  margin-bottom: 0.2rem;
}

.entity-sub {
  color: #d1c5d6;
  font-size: 0.875rem;
  margin-bottom: 0.5rem;
}

.location-row {
  display: flex;
  align-items: center;
  gap: 0.4rem;
  color: #f7e6a1;
  font-size: 0.8125rem;
  font-weight: 600;
}

.footer-heading {
  font-family: var(--font-sans);
  font-size: 0.85rem;
  font-weight: 700;
  color: #ffffff;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  margin-bottom: 1.15rem;
}

.footer-links {
  list-style: none;
  padding: 0;
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: 0.65rem;
}

.footer-link {
  color: #c9bace;
  text-decoration: none;
  font-size: 0.9rem;
  transition: color 0.15s ease;
}

.footer-link:hover {
  color: #ffffff;
  text-decoration: underline;
}

.footer-link.highlight {
  color: #f7e6a1;
  font-weight: 600;
}

.disclaimer-card {
  background-color: rgba(255, 255, 255, 0.05);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: var(--radius-xs);
  padding: 1.25rem;
}

.disclaimer-header {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  margin-bottom: 0.5rem;
}

.disclaimer-icon {
  color: #f7e6a1;
}

.disclaimer-title {
  color: #ffffff;
  font-size: 0.875rem;
  font-weight: 700;
}

.disclaimer-text {
  font-size: 0.85rem;
  color: #c9bace;
  line-height: 1.55;
  margin-bottom: 1rem;
}

.emergency-contacts-subblock {
  border-top: 1px solid rgba(255, 255, 255, 0.1);
  padding-top: 0.75rem;
}

.emergency-sub-title {
  display: flex;
  align-items: center;
  gap: 0.4rem;
  font-size: 0.75rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  color: #f7e6a1;
  margin-bottom: 0.25rem;
}

.contacts-line {
  font-size: 0.825rem;
  color: #ffffff;
  margin: 0;
}

.footer-bottom {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  padding-top: 1.5rem;
  border-top: 1px solid rgba(255, 255, 255, 0.08);
  font-size: 0.8125rem;
  color: #a89aa9;
}

.copyright {
  margin: 0;
}

.footer-motto {
  font-style: italic;
  color: #d1c5d6;
  margin: 0;
}
</style>
