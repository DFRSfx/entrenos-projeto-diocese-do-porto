<script setup lang="ts">
import { ref } from 'vue'
import { RouterLink, useRoute } from 'vue-router'
import { Menu, X, HeartHandshake } from '@lucide/vue'
import logoGjs from '@/assets/grupodejovens.png'

const route = useRoute()
const isMobileMenuOpen = ref(false)

const navLinks = [
  { label: 'Início', to: '/' },
  { label: 'Como Funciona', to: '/como-funciona' },
  { label: 'Ser Voluntário', to: '/participar' },
  { label: 'Segurança', to: '/seguranca' },
  { label: 'Sobre Nós', to: '/sobre' },
  { label: 'Pedir Apoio', to: '/pedir-apoio' }
]

const toggleMobileMenu = () => {
  isMobileMenuOpen.value = !isMobileMenuOpen.value
}

const closeMobileMenu = () => {
  isMobileMenuOpen.value = false
}
</script>

<template>
  <header class="site-header">
    <!-- Barra Superior Institucional -->
    <div class="top-bar">
      <div class="container top-bar-inner">
        <p class="top-bar-text">
          Diocese do Porto · Paróquia de São Pedro de Sermonde · Concurso de Ideias <em>"Atreve-te a Sonhar!"</em>
        </p>
        <RouterLink to="/demo" class="top-bar-demo-link">
          Ver Demonstração do Piloto →
        </RouterLink>
      </div>
    </div>

    <!-- Barra Principal com a Junção dos Dois Logótipos -->
    <div class="main-bar">
      <div class="container main-bar-inner">
        <!-- Espaço de Junção: Logo EntreNós + Logo Grupo de Jovens de Sermonde -->
        <RouterLink to="/" class="logos-lockup" @click="closeMobileMenu" title="Página Inicial - EntreNós e Grupo de Jovens de Sermonde">
          <!-- Logo 1: EntreNós -->
          <div class="brand-item brand-entrenos">
            <div class="logo-box-entrenos" aria-hidden="true">
              <HeartHandshake :size="24" />
            </div>
            <div class="brand-titles">
              <span class="brand-name">EntreNós</span>
              <span class="brand-subtitle">Proximidade Intergeracional</span>
            </div>
          </div>

          <!-- Separador / Junção Visual -->
          <div class="logos-divider" aria-hidden="true">
            <span class="divider-plus">+</span>
          </div>

          <!-- Logo 2: Grupo de Jovens de Sermonde -->
          <div class="brand-item brand-gjs">
            <div class="logo-box-gjs">
              <img
                :src="logoGjs"
                alt="Logótipo do Grupo de Jovens de Sermonde"
                class="gjs-logo-img"
              />
            </div>
            <div class="brand-titles gjs-titles">
              <span class="gjs-name">Grupo de Jovens</span>
              <span class="gjs-sub">Paróquia de Sermonde</span>
            </div>
          </div>
        </RouterLink>

        <!-- Navegação Desktop -->
        <nav class="desktop-nav" aria-label="Navegação principal">
          <ul class="nav-menu">
            <li v-for="link in navLinks" :key="link.to">
              <RouterLink
                :to="link.to"
                class="nav-item"
                :class="{ active: route.path === link.to }"
              >
                {{ link.label }}
              </RouterLink>
            </li>
          </ul>
        </nav>

        <!-- Chamada de Ação Principal (Top Right CTA) -->
        <div class="header-actions">
          <RouterLink to="/participar" class="btn btn-primary cta-btn">
            Quero ser Voluntário
          </RouterLink>

          <!-- Botão Menu Móvel -->
          <button
            type="button"
            class="mobile-toggle"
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

    <!-- Menu Dropdown para Dispositivos Móveis -->
    <div v-show="isMobileMenuOpen" class="mobile-menu" role="dialog" aria-label="Menu móvel">
      <div class="container">
        <nav class="mobile-nav">
          <ul class="mobile-menu-list">
            <li v-for="link in navLinks" :key="link.to">
              <RouterLink
                :to="link.to"
                class="mobile-menu-item"
                :class="{ active: route.path === link.to }"
                @click="closeMobileMenu"
              >
                {{ link.label }}
              </RouterLink>
            </li>
            <li class="mobile-cta-item">
              <RouterLink
                to="/participar"
                class="btn btn-primary mobile-btn"
                @click="closeMobileMenu"
              >
                Quero ser Voluntário
              </RouterLink>
            </li>
            <li class="mobile-demo-item">
              <RouterLink
                to="/demo"
                class="btn btn-secondary mobile-btn"
                @click="closeMobileMenu"
              >
                Ver Demonstração do Piloto
              </RouterLink>
            </li>
          </ul>
        </nav>
      </div>
    </div>
  </header>
</template>

<style scoped>
.site-header {
  position: sticky;
  top: 0;
  z-index: 100;
  background-color: #ffffff;
  border-bottom: 1px solid var(--color-border);
}

/* Barra Superior */
.top-bar {
  background-color: var(--color-brand-dark);
  color: #f5f3ff;
  font-size: 0.8125rem;
  padding: 0.35rem 0;
}

.top-bar-inner {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 1rem;
}

.top-bar-text {
  color: #e9d5ff;
  font-size: 0.8125rem;
  margin: 0;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.top-bar-text em {
  font-style: italic;
  color: #fef08a;
}

.top-bar-demo-link {
  color: #d8b4fe;
  text-decoration: none;
  font-weight: 600;
  font-size: 0.775rem;
  flex-shrink: 0;
}

.top-bar-demo-link:hover {
  color: #ffffff;
  text-decoration: underline;
}

@media (max-width: 640px) {
  .top-bar-demo-link {
    display: none;
  }
}

/* Barra Principal */
.main-bar {
  background-color: #ffffff;
}

.main-bar-inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  min-height: 4.75rem;
  gap: 1.5rem;
}

/* Junção dos dois Logótipos: EntreNós + Grupo de Jovens de Sermonde */
.logos-lockup {
  display: flex;
  align-items: center;
  gap: 0.85rem;
  text-decoration: none;
  color: inherit;
  flex-shrink: 0;
}

.brand-item {
  display: flex;
  align-items: center;
  gap: 0.65rem;
}

/* Logo EntreNós */
.logo-box-entrenos {
  width: 42px;
  height: 42px;
  border-radius: var(--radius-md);
  background: linear-gradient(135deg, var(--color-brand) 0%, var(--color-brand-light) 100%);
  color: #ffffff;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.brand-titles {
  display: flex;
  flex-direction: column;
}

.brand-name {
  font-size: 1.35rem;
  font-weight: 800;
  color: var(--color-brand);
  line-height: 1.1;
  letter-spacing: -0.02em;
}

.brand-subtitle {
  font-size: 0.725rem;
  color: var(--color-text-muted);
  font-weight: 600;
  margin-top: 0.15rem;
}

/* Separador da Junção */
.logos-divider {
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 0 0.2rem;
}

.divider-plus {
  font-size: 1.15rem;
  font-weight: 700;
  color: var(--color-brand-border);
  line-height: 1;
}

/* Logo Grupo de Jovens de Sermonde */
.brand-gjs {
  display: none;
}

@media (min-width: 520px) {
  .brand-gjs {
    display: flex;
  }
}

.logo-box-gjs {
  width: 42px;
  height: 42px;
  border-radius: var(--radius-md);
  background-color: #ffffff;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
  flex-shrink: 0;
}

.gjs-logo-img {
  width: 100%;
  height: 100%;
  object-fit: contain;
  display: block;
}

.gjs-titles {
  display: flex;
  flex-direction: column;
}

.gjs-name {
  font-size: 0.875rem;
  font-weight: 700;
  color: var(--color-text);
  line-height: 1.15;
}

.gjs-sub {
  font-size: 0.725rem;
  color: var(--color-text-muted);
  font-weight: 500;
}

/* Navegação Desktop */
.desktop-nav {
  display: none;
}

@media (min-width: 1040px) {
  .desktop-nav {
    display: block;
  }
}

.nav-menu {
  display: flex;
  align-items: center;
  gap: 0.25rem;
  list-style: none;
  margin: 0;
  padding: 0;
}

.nav-item {
  color: var(--color-text-muted);
  font-size: 0.925rem;
  font-weight: 600;
  text-decoration: none;
  padding: 0.5rem 0.75rem;
  border-radius: var(--radius-sm);
  transition: all 0.15s ease;
}

.nav-item:hover {
  color: var(--color-brand);
  background-color: var(--color-bg-alt);
}

.nav-item.active {
  color: var(--color-brand);
  font-weight: 700;
  background-color: var(--color-brand-subtle);
}

/* Ações e Botão CTA */
.header-actions {
  display: flex;
  align-items: center;
  gap: 0.75rem;
}

.cta-btn {
  font-size: 0.885rem;
  padding: 0.6rem 1.15rem;
}

@media (max-width: 600px) {
  .cta-btn {
    display: none;
  }
}

.mobile-toggle {
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 0.5rem;
  background: none;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-sm);
  color: var(--color-text);
  cursor: pointer;
}

@media (min-width: 1040px) {
  .mobile-toggle {
    display: none;
  }
}

/* Menu Móvel */
.mobile-menu {
  background-color: #ffffff;
  border-top: 1px solid var(--color-border);
  border-bottom: 2px solid var(--color-brand);
  padding: 1rem 0 1.5rem 0;
}

@media (min-width: 1040px) {
  .mobile-menu {
    display: none !important;
  }
}

.mobile-menu-list {
  list-style: none;
  padding: 0;
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: 0.35rem;
}

.mobile-menu-item {
  display: block;
  padding: 0.75rem 1rem;
  color: var(--color-text);
  font-weight: 600;
  text-decoration: none;
  border-radius: var(--radius-sm);
}

.mobile-menu-item:hover,
.mobile-menu-item.active {
  background-color: var(--color-bg-alt);
  color: var(--color-brand);
}

.mobile-cta-item {
  margin-top: 0.75rem;
  padding: 0 0.5rem;
}

.mobile-demo-item {
  margin-top: 0.35rem;
  padding: 0 0.5rem;
}

.mobile-btn {
  width: 100%;
}
</style>
