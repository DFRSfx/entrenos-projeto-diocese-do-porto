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

// Bloqueia scroll no mobile se menu aberto
watch(isMobileMenuOpen, (isOpen) => {
  if (typeof document !== 'undefined') {
    document.body.style.overflow = isOpen ? 'hidden' : ''
  }
})

// Fecha menu com tecla Escape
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
    <!-- Barra Superior Institucional (Fundo Sólido Nobre) -->
    <div class="top-bar">
      <div class="container top-bar-inner">
        <p class="top-bar-text">
          Diocese do Porto · Paróquia de São Pedro de Sermonde · Concurso <em>"Atreve-te a Sonhar!"</em>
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
        <!-- Junção dos dois Logótipos: EntreNós + Grupo de Jovens de Sermonde -->
        <RouterLink
          to="/"
          class="logos-lockup"
          @click="closeMobileMenu"
          title="Página Inicial — EntreNós e Grupo de Jovens de Sermonde"
        >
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
                width="42"
                height="42"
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

    <!-- Menu Móvel — Fundo Sólido Puro (Sem Blur nem Glassmorphism) -->
    <div
      v-if="isMobileMenuOpen"
      class="mobile-menu"
      role="dialog"
      aria-label="Menu de Navegação Móvel"
    >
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
                Área de Demonstração do Piloto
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
  z-index: 1000;
  background-color: #ffffff;
  border-bottom: 1px solid var(--color-border);
}

/* Barra Superior Institucional */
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
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  flex-shrink: 0;
}

.top-bar-demo-link:hover {
  color: #ffffff;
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
  min-height: 4.85rem;
  gap: 1.5rem;
}

/* Junção dos dois Logótipos */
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

/* Logo 1: EntreNós */
.logo-box-entrenos {
  width: 42px;
  height: 42px;
  border-radius: var(--radius-md);
  background-color: var(--color-brand);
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
  font-family: var(--font-serif);
  font-size: 1.45rem;
  font-weight: 700;
  color: var(--color-brand);
  line-height: 1.05;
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
  padding: 0 0.15rem;
}

.divider-plus {
  font-size: 1.15rem;
  font-weight: 700;
  color: var(--color-brand-border);
  line-height: 1;
}

/* Logo 2: Grupo de Jovens de Sermonde */
.brand-gjs {
  display: none;
}

@media (min-width: 540px) {
  .brand-gjs {
    display: flex;
  }
}

.logo-box-gjs {
  width: 42px;
  height: 42px;
  border-radius: var(--radius-md);
  background-color: #ffffff;
  border: 1px solid var(--color-border);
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
  padding: 0.5rem 0.8rem;
  border-radius: var(--radius-sm);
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
}

.cta-btn {
  font-size: 0.885rem;
  padding: 0.65rem 1.25rem;
}

@media (max-width: 620px) {
  .cta-btn {
    display: none;
  }
}

.mobile-toggle {
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 0.5rem;
  background-color: #ffffff;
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

/* Menu Móvel com Fundo Sólido */
.mobile-menu {
  background-color: #ffffff;
  border-top: 1px solid var(--color-border);
  border-bottom: 2px solid var(--color-brand);
  padding: 1.25rem 0 1.75rem 0;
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
  margin-top: 0.85rem;
  padding: 0 0.5rem;
}

.mobile-demo-item {
  margin-top: 0.4rem;
  padding: 0 0.5rem;
}

.mobile-btn {
  width: 100%;
}
</style>
