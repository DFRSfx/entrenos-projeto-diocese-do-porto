<script setup lang="ts">
import { ref, onMounted, onUnmounted, watch } from 'vue'
import { RouterLink, useRoute } from 'vue-router'
import { Menu, X, HeartHandshake, ArrowRight } from '@lucide/vue'
import logoGjs from '@/assets/grupodejovens.png'

const route = useRoute()
const isMobileMenuOpen = ref(false)

const navLinks = [
  { label: 'Início', to: '/' },
  { label: 'Como Funciona', to: '/como-funciona' },
  { label: 'Voluntariado', to: '/participar' },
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

watch(isMobileMenuOpen, (isOpen) => {
  if (typeof document !== 'undefined') {
    document.body.style.overflow = isOpen ? 'hidden' : ''
  }
})

const handleKeydown = (e: KeyboardEvent) => {
  if (e.key === 'Escape' && isMobileMenuOpen.value) {
    closeMobileMenu()
  }
}

onMounted(() => {
  window.addEventListener('keydown', handleKeydown)
})

onUnmounted(() => {
  window.removeEventListener('keydown', handleKeydown)
  document.body.style.overflow = ''
})
</script>

<template>
  <header class="site-header">
    <!-- Barra Superior Institucional -->
    <div class="top-bar">
      <div class="container top-bar-inner">
        <!-- Texto Mobile vs Desktop -->
        <p class="top-bar-text">
          <span class="desktop-text">
            Diocese do Porto · Paróquia de São Pedro de Sermonde · Concurso <em>"Atreve-te a Sonhar!"</em>
          </span>
          <span class="mobile-text">
            Diocese do Porto · Paróquia de Sermonde
          </span>
        </p>
        <RouterLink to="/demo" class="top-bar-demo-link">
          <span>Área de Demonstração</span>
          <ArrowRight :size="13" aria-hidden="true" />
        </RouterLink>
      </div>
    </div>

    <!-- Barra de Navegação Principal -->
    <div class="main-bar">
      <div class="container main-bar-inner">
        <!-- Junção dos dois Logótipos: SEMPRE juntos em mobile e desktop -->
        <RouterLink
          to="/"
          class="logos-lockup"
          @click="closeMobileMenu"
          title="Página Inicial — EntreNós e Grupo de Jovens de Sermonde"
        >
          <!-- Logo 1: EntreNós -->
          <div class="brand-item brand-entrenos">
            <div class="logo-box-entrenos" aria-hidden="true">
              <HeartHandshake :size="20" />
            </div>
            <div class="brand-titles">
              <span class="brand-name">EntreNós</span>
              <span class="brand-subtitle">Proximidade Intergeracional</span>
            </div>
          </div>

          <!-- Separador Visual / Junção -->
          <div class="logos-divider" aria-hidden="true">
            <span class="divider-plus">+</span>
          </div>

          <!-- Logo 2: Grupo de Jovens de Sermonde -->
          <div class="brand-item brand-gjs">
            <div class="logo-box-gjs">
              <img
                :src="logoGjs"
                alt="Logótipo Oficial do Grupo de Jovens de Sermonde"
                class="gjs-logo-img"
                width="34"
                height="34"
              />
            </div>
            <div class="brand-titles gjs-titles">
              <span class="gjs-name">Grupo de Jovens</span>
              <span class="gjs-sub">Sermonde</span>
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

        <!-- Ações do Cabeçalho -->
        <div class="header-actions">
          <RouterLink to="/participar" class="btn btn-primary cta-btn">
            Quero ser Voluntário
          </RouterLink>

          <!-- Botão Menu Móvel -->
          <button
            type="button"
            class="mobile-toggle"
            :aria-expanded="isMobileMenuOpen"
            aria-label="Menu de navegação"
            @click="toggleMobileMenu"
          >
            <Menu v-if="!isMobileMenuOpen" :size="22" />
            <X v-else :size="22" />
          </button>
        </div>
      </div>
    </div>

    <!-- Menu Móvel — Fundo Sólido Puro e Estruturado -->
    <div
      v-if="isMobileMenuOpen"
      class="mobile-menu"
      role="dialog"
      aria-label="Menu de Navegação Móvel"
    >
      <div class="container mobile-menu-inner">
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
          </ul>
        </nav>

        <div class="mobile-cta-group">
          <RouterLink
            to="/participar"
            class="btn btn-primary mobile-btn"
            @click="closeMobileMenu"
          >
            Quero ser Voluntário
          </RouterLink>

          <RouterLink
            to="/demo"
            class="btn btn-secondary mobile-btn"
            @click="closeMobileMenu"
          >
            Área de Demonstração do Piloto
          </RouterLink>
        </div>
      </div>
    </div>
  </header>
</template>

<style scoped>
.site-header {
  position: sticky;
  top: 0;
  z-index: 1000;
  background-color: #ffffff;
  border-bottom: 1px solid var(--color-border);
}

.site-header :deep(.container),
.top-bar-inner,
.main-bar-inner {
  max-width: 1260px;
}

/* Barra Superior Institucional */
.top-bar {
  background-color: var(--color-brand-dark);
  color: #f5f3ff;
  font-size: 0.8125rem;
  padding: 0.4rem 0;
}

.top-bar-inner {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 0.75rem;
}

.top-bar-text {
  color: #e9d5ff;
  font-size: 0.8125rem;
  margin: 0;
  white-space: nowrap;
}

.desktop-text {
  display: none;
}

.mobile-text {
  display: inline;
  font-weight: 500;
  font-size: 0.775rem;
}

@media (min-width: 680px) {
  .desktop-text {
    display: inline;
  }
  .mobile-text {
    display: none;
  }
}

.top-bar-text em {
  font-style: italic;
  color: #fef08a;
}

.top-bar-demo-link {
  color: #d8b4fe;
  text-decoration: none;
  font-weight: 600;
  font-size: 0.75rem;
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  flex-shrink: 0;
  white-space: nowrap;
}

.top-bar-demo-link:hover {
  color: #ffffff;
}

/* Barra Principal */
.main-bar {
  background-color: #ffffff;
}

.main-bar-inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  min-height: 4.25rem;
  gap: 0.75rem;
}

@media (min-width: 768px) {
  .main-bar-inner {
    min-height: 4.65rem;
    gap: 1rem;
  }
}

/* Junção dos dois Logótipos: SEMPRE visíveis e harmoniosos */
.logos-lockup {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  text-decoration: none;
  color: inherit;
  flex-shrink: 0;
  white-space: nowrap;
}

@media (min-width: 640px) {
  .logos-lockup {
    gap: 0.75rem;
  }
}

.brand-item {
  display: flex;
  align-items: center;
  gap: 0.45rem;
}

@media (min-width: 640px) {
  .brand-item {
    gap: 0.6rem;
  }
}

/* Logo 1: EntreNós */
.logo-box-entrenos {
  width: 34px;
  height: 34px;
  border-radius: var(--radius-md);
  background-color: var(--color-brand);
  color: #ffffff;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

@media (min-width: 640px) {
  .logo-box-entrenos {
    width: 38px;
    height: 38px;
  }
}

.brand-titles {
  display: flex;
  flex-direction: column;
}

.brand-name {
  font-family: var(--font-sans);
  font-size: 1.15rem;
  font-weight: 800;
  color: var(--color-brand);
  line-height: 1.05;
  letter-spacing: -0.03em;
  white-space: nowrap;
}

@media (min-width: 640px) {
  .brand-name {
    font-size: 1.35rem;
  }
}

.brand-subtitle {
  display: none;
  font-size: 0.6875rem;
  color: var(--color-text-muted);
  font-weight: 600;
  margin-top: 0.15rem;
  white-space: nowrap;
}

@media (min-width: 768px) {
  .brand-subtitle {
    display: block;
  }
}

/* Separador da Junção */
.logos-divider {
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 0 0.1rem;
}

.divider-plus {
  font-size: 0.85rem;
  font-weight: 700;
  color: var(--color-brand-border);
  line-height: 1;
}

@media (min-width: 640px) {
  .divider-plus {
    font-size: 1rem;
  }
}

/* Logo 2: Grupo de Jovens de Sermonde (visível em todos os ecrãs) */
.brand-gjs {
  display: flex;
}

.logo-box-gjs {
  width: 34px;
  height: 34px;
  border-radius: var(--radius-md);
  background-color: #ffffff;
  border: 1px solid var(--color-border);
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
  flex-shrink: 0;
}

@media (min-width: 640px) {
  .logo-box-gjs {
    width: 38px;
    height: 38px;
  }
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
  font-size: 0.775rem;
  font-weight: 700;
  color: var(--color-text);
  line-height: 1.15;
  white-space: nowrap;
}

@media (min-width: 640px) {
  .gjs-name {
    font-size: 0.85rem;
  }
}

.gjs-sub {
  display: none;
  font-size: 0.6875rem;
  color: var(--color-text-muted);
  font-weight: 500;
  white-space: nowrap;
}

@media (min-width: 768px) {
  .gjs-sub {
    display: block;
  }
}

/* Navegação Desktop */
.desktop-nav {
  display: none;
}

@media (min-width: 1140px) {
  .desktop-nav {
    display: block;
  }
}

.nav-menu {
  display: flex;
  align-items: center;
  gap: 0.15rem;
  list-style: none;
  margin: 0;
  padding: 0;
}

.nav-item {
  color: var(--color-text-muted);
  font-size: 0.875rem;
  font-weight: 600;
  text-decoration: none;
  padding: 0.45rem 0.65rem;
  border-radius: var(--radius-sm);
  white-space: nowrap;
  transition: color 0.15s ease, background-color 0.15s ease;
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
  flex-shrink: 0;
}

.cta-btn {
  font-size: 0.875rem;
  padding: 0.55rem 1.1rem;
  white-space: nowrap;
  flex-shrink: 0;
}

@media (max-width: 1139px) {
  .cta-btn {
    display: none;
  }
}

.mobile-toggle {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 42px;
  height: 42px;
  background-color: #ffffff;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-sm);
  color: var(--color-text);
  cursor: pointer;
  transition: background-color 0.15s ease, border-color 0.15s ease;
}

.mobile-toggle:hover {
  background-color: var(--color-bg-alt);
  border-color: var(--color-border-hover);
}

@media (min-width: 1140px) {
  .mobile-toggle {
    display: none;
  }
}

/* Menu Móvel com Fundo Sólido */
.mobile-menu {
  background-color: #ffffff;
  border-top: 1px solid var(--color-border);
  border-bottom: 2px solid var(--color-brand);
  padding: 1rem 0 1.5rem 0;
  box-shadow: var(--shadow-card);
}

@media (min-width: 1140px) {
  .mobile-menu {
    display: none !important;
  }
}

.mobile-menu-inner {
  display: flex;
  flex-direction: column;
  gap: 1.25rem;
}

.mobile-menu-list {
  list-style: none;
  padding: 0;
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
}

.mobile-menu-item {
  display: block;
  padding: 0.75rem 1rem;
  color: var(--color-text);
  font-weight: 600;
  font-size: 0.95rem;
  text-decoration: none;
  border-radius: var(--radius-sm);
  transition: background-color 0.15s ease, color 0.15s ease;
}

.mobile-menu-item:hover,
.mobile-menu-item.active {
  background-color: var(--color-brand-subtle);
  color: var(--color-brand);
}

.mobile-cta-group {
  display: flex;
  flex-direction: column;
  gap: 0.65rem;
  padding-top: 0.75rem;
  border-top: 1px solid var(--color-border);
}

.mobile-btn {
  width: 100%;
}
</style>
