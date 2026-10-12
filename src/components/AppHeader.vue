<script setup lang="ts">
import { ref } from 'vue'
import { RouterLink, useRoute } from 'vue-router'
import { NAVIGATION_ITEMS } from '@/data/siteContent'
import { Eye, Menu, X, Church } from '@lucide/vue'

const route = useRoute()
const isMobileMenuOpen = ref(false)

const toggleMobileMenu = () => {
  isMobileMenuOpen.value = !isMobileMenuOpen.value
}

const closeMobileMenu = () => {
  isMobileMenuOpen.value = false
}
</script>

<template>
  <header class="app-header">
    <!-- Barra Superior de Chancelas Institucionais -->
    <div class="top-institutional-bar">
      <div class="container top-bar-content">
        <div class="top-bar-left">
          <Church :size="14" class="top-bar-icon" aria-hidden="true" />
          <span class="top-bar-text">
            <strong>Diocese do Porto</strong> · Paróquia de São Pedro de Sermonde · Concurso <em>"Atreve-te a Sonhar!"</em>
          </span>
        </div>
        <div class="top-bar-right">
          <span class="top-bar-notice">Candidatura Pastoral & Social 2024–2025</span>
        </div>
      </div>
    </div>

    <!-- Navegação Principal -->
    <div class="container header-container">
      <div class="header-main">
        <!-- Logótipo Institucional EntreNós -->
        <div class="brand-wrapper">
          <RouterLink to="/" class="brand-link" @click="closeMobileMenu">
            <div class="brand-insignia" aria-hidden="true">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <!-- Cruz eclesial e elo comunitário entrelaçado -->
                <path d="M12 2V22M7 8H17" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
                <circle cx="8" cy="16" r="3" stroke="currentColor" stroke-width="1.8"/>
                <circle cx="16" cy="16" r="3" stroke="currentColor" stroke-width="1.8"/>
              </svg>
            </div>
            <div class="brand-text">
              <span class="brand-title">EntreNós</span>
              <span class="brand-subtitle">Iniciativa Intergeracional · Sermonde</span>
            </div>
          </RouterLink>
        </div>

        <nav class="desktop-nav" aria-label="Navegação institucional principal">
          <ul class="nav-list">
            <li v-for="item in NAVIGATION_ITEMS" :key="item.to">
              <RouterLink
                :to="item.to"
                class="nav-link"
                :class="{ active: route.path === item.to }"
              >
                {{ item.label }}
              </RouterLink>
            </li>
          </ul>
        </nav>

        <div class="header-actions">
          <RouterLink to="/demo" class="btn btn-secondary demo-button">
            <Eye :size="16" aria-hidden="true" />
            <span>Área Demo</span>
          </RouterLink>

          <!-- Botão Menu Mobile -->
          <button
            type="button"
            class="mobile-toggle-btn"
            :aria-expanded="isMobileMenuOpen"
            aria-label="Abrir menu de navegação"
            @click="toggleMobileMenu"
          >
            <Menu v-if="!isMobileMenuOpen" :size="24" />
            <X v-else :size="24" />
          </button>
        </div>
      </div>
    </div>

    <!-- Menu Mobile Dropdown -->
    <div v-show="isMobileMenuOpen" class="mobile-drawer">
      <div class="container mobile-drawer-inner">
        <nav aria-label="Navegação móvel">
          <ul class="mobile-nav-list">
            <li v-for="item in NAVIGATION_ITEMS" :key="item.to">
              <RouterLink
                :to="item.to"
                class="mobile-nav-link"
                :class="{ active: route.path === item.to }"
                @click="closeMobileMenu"
              >
                {{ item.label }}
              </RouterLink>
            </li>
            <li>
              <RouterLink
                to="/demo"
                class="mobile-nav-link highlight"
                :class="{ active: route.path === '/demo' }"
                @click="closeMobileMenu"
              >
                Área de Demonstração (Piloto)
              </RouterLink>
            </li>
          </ul>
        </nav>
      </div>
    </div>
  </header>
</template>

<style scoped>
.app-header {
  position: sticky;
  top: 0;
  z-index: 100;
  background-color: #ffffff;
  border-bottom: 1px solid var(--color-border);
}

/* Barra Superior Oficial */
.top-institutional-bar {
  background-color: #241430;
  color: #ede5f0;
  font-size: 0.75rem;
  padding: 0.35rem 0;
  border-bottom: 1px solid #3d2252;
}

.top-bar-content {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 1rem;
}

.top-bar-left {
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.top-bar-icon {
  color: #f7e6a1;
  flex-shrink: 0;
}

.top-bar-text {
  letter-spacing: 0.01em;
}

.top-bar-text strong {
  color: #ffffff;
  font-weight: 700;
}

.top-bar-text em {
  font-style: italic;
  color: #f7e6a1;
}

.top-bar-notice {
  color: #c9bace;
  font-size: 0.72rem;
  letter-spacing: 0.02em;
}

@media (max-width: 768px) {
  .top-bar-right {
    display: none;
  }
}

/* Cabeçalho Principal */
.header-main {
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 4.75rem;
}

.brand-wrapper {
  display: flex;
  align-items: center;
}

.brand-link {
  display: flex;
  align-items: center;
  gap: 0.85rem;
  text-decoration: none;
  color: inherit;
}

.brand-insignia {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 44px;
  height: 44px;
  border-radius: var(--radius-xs);
  background-color: var(--color-primary-dark);
  color: #f7e6a1;
  border: 1px solid #3d2252;
  flex-shrink: 0;
}

.brand-text {
  display: flex;
  flex-direction: column;
}

.brand-title {
  font-family: var(--font-serif);
  font-size: 1.55rem;
  font-weight: 700;
  color: var(--color-primary-dark);
  line-height: 1.05;
  letter-spacing: -0.015em;
}

.brand-subtitle {
  font-family: var(--font-sans);
  font-size: 0.72rem;
  font-weight: 700;
  color: var(--color-text-light);
  text-transform: uppercase;
  letter-spacing: 0.05em;
  margin-top: 0.2rem;
}

/* Desktop Navigation */
.desktop-nav {
  display: none;
}

@media (min-width: 992px) {
  .desktop-nav {
    display: block;
  }
}

.nav-list {
  display: flex;
  align-items: center;
  gap: 0.25rem;
  list-style: none;
  margin: 0;
  padding: 0;
}

.nav-link {
  font-family: var(--font-sans);
  font-size: 0.885rem;
  font-weight: 600;
  color: var(--color-text-muted);
  text-decoration: none;
  padding: 0.5rem 0.85rem;
  border-radius: var(--radius-xs);
  transition: all 0.15s ease;
  position: relative;
}

.nav-link:hover {
  color: var(--color-primary-dark);
  background-color: var(--color-bg);
}

.nav-link.active {
  color: var(--color-primary-dark);
  font-weight: 700;
}

.nav-link.active::after {
  content: '';
  position: absolute;
  bottom: -4px;
  left: 0.85rem;
  right: 0.85rem;
  height: 2px;
  background-color: var(--color-primary);
  border-radius: 1px;
}

.header-actions {
  display: flex;
  align-items: center;
  gap: 0.75rem;
}

.demo-button {
  font-size: 0.85rem;
  padding: 0.45rem 0.95rem;
}

.mobile-toggle-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 0.5rem;
  background: none;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-xs);
  color: var(--color-primary-dark);
  cursor: pointer;
}

@media (min-width: 992px) {
  .mobile-toggle-btn {
    display: none;
  }
}

/* Mobile Drawer */
.mobile-drawer {
  background-color: #ffffff;
  border-top: 1px solid var(--color-border);
  border-bottom: 2px solid var(--color-primary);
  padding: 1.25rem 0;
}

@media (min-width: 992px) {
  .mobile-drawer {
    display: none !important;
  }
}

.mobile-nav-list {
  list-style: none;
  padding: 0;
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: 0.35rem;
}

.mobile-nav-link {
  display: block;
  padding: 0.75rem 1rem;
  font-size: 0.95rem;
  font-weight: 600;
  color: var(--color-text);
  text-decoration: none;
  border-radius: var(--radius-xs);
}

.mobile-nav-link:hover,
.mobile-nav-link.active {
  background-color: var(--color-bg);
  color: var(--color-primary-dark);
  font-weight: 700;
}

.mobile-nav-link.highlight {
  color: var(--color-accent);
}
</style>
