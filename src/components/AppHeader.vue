<script setup lang="ts">
import { ref, watch, onMounted, onUnmounted } from 'vue'
import { RouterLink, useRoute } from 'vue-router'
import {
  Menu,
  X,
  Home,
  BookOpen,
  Users,
  LayoutDashboard,
  ExternalLink,
  ArrowRight
} from 'lucide-vue-next'
import logoGjs from '@/assets/grupodejovens.png'
import { SITE_INFO } from '@/data/siteContent'

const route = useRoute()
const isMobileMenuOpen = ref(false)

// Links do menu no Desktop (exclui "Participar" porque já é o botão de ação em destaque ao lado)
const desktopNavLinks = [
  { label: 'Início', to: '/' },
  { label: 'O Projeto', to: '/como-funciona' },
  { label: 'Demo', to: '/demo' }
]

// Links do menu no Mobile (inclui todas as opções com ícones)
const mobileNavLinks = [
  { label: 'Início', to: '/', icon: Home },
  { label: 'O Projeto', to: '/como-funciona', icon: BookOpen },
  { label: 'Participar', to: '/participar', icon: Users },
  { label: 'Demo', to: '/demo', icon: LayoutDashboard }
]

const toggleMobileMenu = () => {
  isMobileMenuOpen.value = !isMobileMenuOpen.value
}

const closeMobileMenu = () => {
  isMobileMenuOpen.value = false
}

// Fechar com Escape para Acessibilidade WCAG
const onKeyDown = (e: KeyboardEvent) => {
  if (e.key === 'Escape' && isMobileMenuOpen.value) {
    closeMobileMenu()
  }
}

// Bloquear scroll do body quando o menu está aberto
watch(isMobileMenuOpen, (isOpen) => {
  if (typeof document !== 'undefined') {
    document.body.style.overflow = isOpen ? 'hidden' : ''
  }
})

// Fechar menu ao navegar
watch(
  () => route.fullPath,
  () => closeMobileMenu()
)

onMounted(() => {
  window.addEventListener('keydown', onKeyDown)
})

onUnmounted(() => {
  window.removeEventListener('keydown', onKeyDown)
  if (typeof document !== 'undefined') {
    document.body.style.overflow = ''
  }
})
</script>

<template>
  <header class="site-header">
    <!-- Top-Bar Institucional Roxo -->
    <div class="top-bar">
      <div class="container top-bar-inner">
        <p class="top-bar-text">
          <span class="desktop-text">
            Diocese do Porto &middot; Paróquia de São Pedro de Sermonde &middot; Concurso <em>«Atreve-te a Sonhar!»</em>
          </span>
          <span class="mobile-text">
            Sermonde &middot; Concurso <em>«Atreve-te a Sonhar!»</em>
          </span>
        </p>
        <RouterLink to="/demo" class="top-bar-demo-link" aria-label="Ir para área de demonstração do piloto">
          <span class="demo-full">Área de Demonstração</span>
          <span class="demo-short">Demo</span>
          <ArrowRight :size="12" class="demo-arrow" aria-hidden="true" />
        </RouterLink>
      </div>
    </div>

    <!-- Barra Principal de Navegação -->
    <div class="main-bar">
      <div class="container main-bar-inner">
        <!-- Logótipos Co-Branded -->
        <div class="logos-lockup">
          <RouterLink
            to="/"
            class="custom-brand-link"
            aria-label="EntreNós — Voltar à página inicial"
          >
            <img
              src="/logo1-rect.png"
              alt="Logótipo EntreNós"
              class="custom-header-logo-img"
            />
          </RouterLink>

          <span class="logos-divider" aria-hidden="true">+</span>

          <a
            :href="SITE_INFO.gjsUrl"
            target="_blank"
            rel="noopener noreferrer"
            class="brand-gjs"
            aria-label="Grupo de Jovens de Sermonde (abre num novo separador)"
          >
            <div class="gjs-logo-wrapper">
              <img
                :src="logoGjs"
                alt="Logótipo do Grupo de Jovens de Sermonde"
                class="brand-gjs-img"
              />
            </div>
            <div class="gjs-titles">
              <span class="gjs-title-top">GRUPO DE JOVENS</span>
              <span class="gjs-title-sub">DE SERMONDE</span>
            </div>
          </a>
        </div>

        <!-- Links de Navegação Desktop (3 links focados) -->
        <nav class="desktop-nav" aria-label="Navegação Principal Desktop">
          <ul class="nav-list">
            <li v-for="link in desktopNavLinks" :key="link.to">
              <RouterLink
                :to="link.to"
                class="nav-link"
                :class="{ active: route.path === link.to }"
                :aria-current="route.path === link.to ? 'page' : undefined"
              >
                <span>{{ link.label }}</span>
              </RouterLink>
            </li>
          </ul>
        </nav>

        <!-- Ações do Cabeçalho: CTA de Participar + Hamburger -->
        <div class="header-actions">
          <RouterLink
            to="/participar"
            class="header-pill-cta"
            aria-label="Participar nos workshops ou ser voluntário"
          >
            <span class="cta-text">Participar</span>
          </RouterLink>

          <button
            type="button"
            class="hamburger-btn"
            :class="{ 'is-active': isMobileMenuOpen }"
            :aria-expanded="isMobileMenuOpen"
            aria-controls="mobile-nav-drawer"
            aria-label="Alternar menu de navegação"
            @click="toggleMobileMenu"
          >
            <X v-if="isMobileMenuOpen" :size="22" aria-hidden="true" />
            <Menu v-else :size="22" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>

    <!-- Backdrop do Menu Mobile -->
    <Transition name="fade-backdrop">
      <div
        v-if="isMobileMenuOpen"
        class="aside-backdrop"
        aria-hidden="true"
        @click="closeMobileMenu"
      ></div>
    </Transition>

    <!-- Slide-Over Drawer Móvel Acessível -->
    <aside
      id="mobile-nav-drawer"
      class="aside-drawer"
      :class="{ 'is-open': isMobileMenuOpen }"
      role="dialog"
      aria-modal="true"
      aria-label="Menu principal de navegação móvel"
    >
      <div class="aside-top">
        <img
          src="/logo1-rect.png"
          alt="Logótipo EntreNós"
          class="aside-logo"
        />
        <button
          type="button"
          class="aside-close"
          aria-label="Fechar menu de navegação móvel"
          @click="closeMobileMenu"
        >
          <X :size="20" aria-hidden="true" />
        </button>
      </div>

      <nav class="aside-nav" aria-label="Navegação Móvel">
        <span class="aside-section-title">Navegação</span>
        <RouterLink
          v-for="link in mobileNavLinks"
          :key="link.to"
          :to="link.to"
          class="aside-item"
          :class="{ active: route.path === link.to }"
          @click="closeMobileMenu"
        >
          <component :is="link.icon" :size="18" class="aside-item-icon" aria-hidden="true" />
          <span>{{ link.label }}</span>
        </RouterLink>

        <span class="aside-section-title aside-section-demo">Dossiê Oficial</span>
        <a
          :href="SITE_INFO.pdfPath"
          target="_blank"
          rel="noopener noreferrer"
          class="aside-item aside-item-pdf"
        >
          <ExternalLink :size="18" class="aside-item-icon" aria-hidden="true" />
          <span>Dossiê da Proposta (PDF)</span>
          <ArrowRight :size="13" class="aside-ext-icon" aria-hidden="true" />
        </a>
      </nav>

      <div class="aside-footer">
        <RouterLink
          to="/participar"
          class="aside-cta-btn"
          @click="closeMobileMenu"
        >
          <span>Participar no Projeto</span>
        </RouterLink>
      </div>
    </aside>
  </header>
</template>

<style scoped>
.site-header {
  position: sticky;
  top: 0;
  z-index: 50;
  background-color: #ffffff;
  border-bottom: 1px solid #e2e8f0;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.04);
}

/* Top Bar Roxo */
.top-bar {
  background-color: #3b0764;
  color: #f3e8ff;
  font-size: 0.75rem;
  line-height: 1rem;
  padding: 0.35rem 0;
  border-bottom: 1px solid rgba(255, 255, 255, 0.08);
}

.top-bar-inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.75rem;
}

.top-bar-text {
  margin: 0;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  font-weight: 500;
  letter-spacing: 0.01em;
}

.top-bar-text em {
  font-style: normal;
  font-weight: 700;
  color: #ffffff;
}

.desktop-text {
  display: inline;
}

.mobile-text {
  display: none;
}

@media (max-width: 640px) {
  .desktop-text {
    display: none;
  }
  .mobile-text {
    display: inline;
  }
}

.top-bar-demo-link {
  display: inline-flex;
  align-items: center;
  gap: 0.3rem;
  padding: 0.15rem 0.55rem;
  border-radius: 9999px;
  background-color: rgba(255, 255, 255, 0.12);
  color: #ffffff;
  font-weight: 600;
  font-size: 0.7rem;
  text-decoration: none;
  white-space: nowrap;
  transition: background-color 0.15s ease;
}

.top-bar-demo-link:hover {
  background-color: rgba(255, 255, 255, 0.22);
}

.demo-full {
  display: inline;
}

.demo-short {
  display: none;
}

@media (max-width: 480px) {
  .demo-full {
    display: none;
  }
  .demo-short {
    display: inline;
  }
}

/* Barra Principal */
.main-bar {
  padding: 0.55rem 0;
}

.main-bar-inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
}

/* Logótipos Co-Branded */
.logos-lockup {
  display: flex;
  align-items: center;
  gap: 0.65rem;
  min-width: 0;
}

.custom-brand-link {
  display: inline-flex;
  align-items: center;
  text-decoration: none;
  border-radius: 0.375rem;
  transition: opacity 0.15s ease;
  flex-shrink: 0;
}

.custom-brand-link:hover {
  opacity: 0.88;
}

.custom-header-logo-img {
  height: 2.15rem;
  width: auto;
  object-fit: contain;
  display: block;
}

@media (min-width: 640px) {
  .custom-header-logo-img {
    height: 2.45rem;
  }
}

.logos-divider {
  display: flex;
  align-items: center;
  color: #94a3b8;
  font-weight: 500;
  font-size: 0.95rem;
  user-select: none;
  padding: 0 0.1rem;
}

.brand-gjs {
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
  text-decoration: none;
  color: inherit;
  border-radius: 0.375rem;
  transition: opacity 0.15s ease;
  min-width: 0;
}

.brand-gjs:hover {
  opacity: 0.88;
}

.gjs-logo-wrapper {
  width: 2.15rem;
  height: 2.15rem;
  border-radius: 9999px;
  overflow: hidden;
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: #ffffff;
  border: 1px solid #cbd5e1;
  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.05);
  flex-shrink: 0;
}

.brand-gjs-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.gjs-titles {
  display: flex;
  flex-direction: column;
  line-height: 1.15;
}

.gjs-title-top {
  font-size: 0.74rem;
  font-weight: 700;
  line-height: 1.15;
  color: #0f172a;
  white-space: nowrap;
}

.gjs-title-sub {
  font-size: 0.62rem;
  font-weight: 800;
  letter-spacing: 0.05em;
  color: #4c1d95;
  white-space: nowrap;
}

@media (min-width: 640px) {
  .gjs-logo-wrapper {
    width: 2.35rem;
    height: 2.35rem;
  }
  .gjs-title-top {
    font-size: 0.78rem;
  }
  .gjs-title-sub {
    font-size: 0.65rem;
  }
}

@media (max-width: 380px) {
  .gjs-titles {
    display: none;
  }
  .logos-lockup {
    gap: 0.4rem;
  }
}

/* Desktop Nav */
.desktop-nav {
  display: none;
}

@media (min-width: 860px) {
  .desktop-nav {
    display: block;
  }
}

.nav-list {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  list-style: none;
  margin: 0;
  padding: 0;
}

.nav-link {
  display: inline-flex;
  align-items: center;
  padding: 0.45rem 0.85rem;
  border-radius: 0.5rem;
  font-size: 0.875rem;
  font-weight: 600;
  color: #475569;
  text-decoration: none;
  transition: all 0.15s ease;
}

.nav-link:hover {
  color: #3b0764;
  background-color: #faf5ff;
}

.nav-link.active {
  color: #3b0764;
  background-color: #f3e8ff;
  font-weight: 700;
}

/* Ações e Hamburger */
.header-actions {
  display: flex;
  align-items: center;
  gap: 0.6rem;
}

.header-pill-cta {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 0.5rem 1.15rem;
  border-radius: 9999px;
  background-color: #3b0764;
  color: #ffffff;
  font-weight: 700;
  font-size: 0.85rem;
  text-decoration: none;
  transition: background-color 0.15s ease, transform 0.1s ease;
  white-space: nowrap;
}

.header-pill-cta:hover {
  background-color: #2e0854;
}

.header-pill-cta:active {
  transform: scale(0.98);
}

.hamburger-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 2.35rem;
  height: 2.35rem;
  padding: 0;
  border: 1px solid #e2e8f0;
  background-color: #f8fafc;
  color: #1e293b;
  border-radius: 0.5rem;
  cursor: pointer;
  transition: all 0.15s ease;
}

.hamburger-btn:hover {
  background-color: #f1f5f9;
  border-color: #cbd5e1;
}

.hamburger-btn.is-active {
  background-color: #ede9fe;
  color: #3b0764;
  border-color: #c4b5fd;
}

@media (min-width: 860px) {
  .hamburger-btn {
    display: none;
  }
}

/* Slide-Over Drawer Móvel */
.aside-backdrop {
  position: fixed;
  inset: 0;
  background-color: rgba(15, 23, 42, 0.45);
  backdrop-filter: blur(2px);
  z-index: 998;
}

.aside-drawer {
  position: fixed;
  top: 0;
  right: 0;
  bottom: 0;
  width: 82vw;
  max-width: 320px;
  background-color: #ffffff;
  z-index: 999;
  display: flex;
  flex-direction: column;
  padding: 1.25rem;
  box-shadow: -4px 0 20px rgba(0, 0, 0, 0.12);
  transform: translateX(100%);
  transition: transform 0.25s cubic-bezier(0.16, 1, 0.3, 1);
}

.aside-drawer.is-open {
  transform: translateX(0);
}

.aside-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding-bottom: 1rem;
  border-bottom: 1px solid #f1f5f9;
}

.aside-logo {
  height: 2rem;
  width: auto;
  object-fit: contain;
}

.aside-close {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 2rem;
  height: 2rem;
  border: 1px solid #e2e8f0;
  background: #f8fafc;
  border-radius: 0.375rem;
  color: #475569;
  cursor: pointer;
}

.aside-close:hover {
  background: #f1f5f9;
}

.aside-nav {
  display: flex;
  flex-direction: column;
  gap: 0.3rem;
  padding-top: 1.25rem;
  flex: 1;
  overflow-y: auto;
}

.aside-section-title {
  font-size: 0.68rem;
  font-weight: 800;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: #94a3b8;
  padding: 0.4rem 0.5rem 0.2rem 0.5rem;
}

.aside-section-demo {
  margin-top: 0.8rem;
}

.aside-item {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  padding: 0.65rem 0.75rem;
  border-radius: 0.5rem;
  font-size: 0.92rem;
  font-weight: 600;
  color: #334155;
  text-decoration: none;
  transition: all 0.15s ease;
}

.aside-item:hover {
  background-color: #faf5ff;
  color: #3b0764;
}

.aside-item.active {
  background-color: #f3e8ff;
  color: #3b0764;
  font-weight: 700;
}

.aside-item-icon {
  color: #64748b;
  flex-shrink: 0;
}

.aside-item.active .aside-item-icon {
  color: #3b0764;
}

.aside-item-pdf {
  color: #3b0764;
  background-color: #faf5ff;
  border: 1px dashed #d8b4fe;
}

.aside-ext-icon {
  margin-left: auto;
  opacity: 0.6;
}

.aside-footer {
  padding-top: 1rem;
  border-top: 1px solid #f1f5f9;
}

.aside-cta-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  padding: 0.75rem;
  border-radius: 0.5rem;
  background-color: #3b0764;
  color: #ffffff;
  font-weight: 700;
  font-size: 0.9rem;
  text-decoration: none;
  text-align: center;
}

/* Animações */
.fade-backdrop-enter-active,
.fade-backdrop-leave-active {
  transition: opacity 0.2s ease;
}

.fade-backdrop-enter-from,
.fade-backdrop-leave-to {
  opacity: 0;
}
</style>
