<script setup lang="ts">
import { ref, watch, onMounted, onUnmounted } from 'vue'
import { RouterLink, useRoute } from 'vue-router'
import {
  Menu,
  X,
  Home,
  BookOpen,
  Users,
  ShieldCheck,
  Church,
  PhoneCall,
  LayoutDashboard,
  FileText,
  ExternalLink,
  ArrowRight,
  TrendingUp
} from 'lucide-vue-next'
import logoGjs from '@/assets/grupodejovens.png'
import { SITE_INFO } from '@/data/siteContent'

const route = useRoute()
const isMobileMenuOpen = ref(false)

const navLinks = [
  { label: 'Início', to: '/', icon: Home },
  { label: 'Como Funciona', to: '/como-funciona', icon: BookOpen },
  { label: 'Impacto', to: '/impacto', icon: TrendingUp },
  { label: 'Segurança', to: '/seguranca', icon: ShieldCheck },
  { label: 'Participar', to: '/participar', icon: Users },
  { label: 'Inscrições', to: '/pedir-apoio', icon: PhoneCall },
  { label: 'Sobre', to: '/sobre', icon: Church }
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

onMounted(() => window.addEventListener('keydown', onKeyDown))
onUnmounted(() => {
  window.removeEventListener('keydown', onKeyDown)
  if (typeof document !== 'undefined') document.body.style.overflow = ''
})
</script>

<template>
  <header role="banner" class="site-header">
    <!-- Top Bar Institucional (Roxo Diocesano) -->
    <div class="top-bar">
      <div class="container top-bar-inner">
        <p class="top-bar-text">
          <span class="desktop-text">
            Diocese do Porto · Paróquia de São Pedro de Sermonde · Concurso <em>«Atreve-te a Sonhar!»</em>
          </span>
          <span class="mobile-text">Sermonde · Atreve-te a Sonhar!</span>
        </p>
        <RouterLink to="/demo" class="top-bar-demo-link" aria-label="Ir para área de demonstração do piloto">
          <span class="demo-full">Área de Demonstração</span>
          <span class="demo-short">Demo</span>
          <ArrowRight :size="12" class="demo-arrow" aria-hidden="true" />
        </RouterLink>
      </div>
    </div>

    <!-- Barra de Navegação Principal -->
    <div class="main-bar">
      <div class="container main-bar-inner">
        <!-- Logótipos Co-Branded: EntreNós + Grupo de Jovens -->
        <div class="logos-lockup">
          <RouterLink
            to="/"
            class="custom-brand-link"
            @click="closeMobileMenu"
            aria-label="EntreNós — Voltar à página inicial"
            title="Página Inicial — EntreNós"
          >
            <img
              src="/logo1-rect.png"
              alt="Logótipo EntreNós"
              class="custom-header-logo-img"
            />
          </RouterLink>

          <div class="logos-divider" aria-hidden="true">
            <span>+</span>
          </div>

          <a
            :href="SITE_INFO.gjsUrl"
            target="_blank"
            rel="noopener noreferrer"
            class="brand-item brand-gjs"
            aria-label="Grupo de Jovens de Sermonde (abre num novo separador)"
            title="Visitar página do Grupo de Jovens de Sermonde (abre num novo separador)"
          >
            <div class="gjs-logo-wrapper">
              <img
                :src="logoGjs"
                alt="Grupo de Jovens de Sermonde"
                class="gjs-logo-img"
              />
            </div>
            <div class="brand-titles gjs-titles">
              <span class="gjs-name">Grupo de Jovens</span>
              <span class="gjs-sub">DE SERMONDE</span>
            </div>
          </a>
        </div>

        <!-- Links de Navegação Desktop -->
        <nav class="desktop-nav" aria-label="Navegação Principal">
          <ul class="nav-menu">
            <li v-for="link in navLinks" :key="link.to">
              <RouterLink
                :to="link.to"
                class="nav-item"
                :class="{ active: route.path === link.to }"
                :aria-current="route.path === link.to ? 'page' : undefined"
              >
                <span>{{ link.label }}</span>
              </RouterLink>
            </li>
          </ul>
        </nav>

        <!-- Ações do Cabeçalho -->
        <div class="header-actions">
          <RouterLink
            to="/como-funciona"
            class="header-pill-cta"
            aria-label="Conhecer o modelo e como participar nos workshops"
          >
            <span class="cta-text">Como Participar</span>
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
        <span class="aside-section-title">Páginas do Projeto</span>
        <RouterLink
          v-for="link in navLinks"
          :key="link.to"
          :to="link.to"
          class="aside-item"
          :class="{ active: route.path === link.to }"
          @click="closeMobileMenu"
        >
          <component :is="link.icon" :size="18" class="aside-item-icon" aria-hidden="true" />
          <span>{{ link.label }}</span>
        </RouterLink>

        <span class="aside-section-title aside-section-demo">Área de Demonstração & Dossiê</span>
        <RouterLink
          to="/demo"
          class="aside-item"
          :class="{ active: route.path === '/demo' }"
          @click="closeMobileMenu"
        >
          <LayoutDashboard :size="18" class="aside-item-icon" aria-hidden="true" />
          <span>Área de Demonstração</span>
        </RouterLink>

        <a
          :href="SITE_INFO.pdfPath"
          target="_blank"
          rel="noopener noreferrer"
          class="aside-item aside-item-pdf"
          @click="closeMobileMenu"
        >
          <FileText :size="18" class="aside-item-icon" aria-hidden="true" />
          <span>Dossiê da Proposta (PDF)</span>
          <ExternalLink :size="13" class="aside-ext-icon" aria-hidden="true" />
        </a>
      </nav>

      <div class="aside-footer">
        <RouterLink
          to="/como-funciona"
          class="aside-cta-btn"
          @click="closeMobileMenu"
        >
          <span>Como Participar</span>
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
  width: 100%;
  background: #ffffff;
  border-bottom: 1px solid var(--color-border);
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.04);
}

.top-bar {
  background-color: var(--color-brand-dark);
  color: #ffffff;
  font-size: 0.75rem;
  padding: 0.4rem 0;
  border-bottom: 1px solid rgba(255, 255, 255, 0.1);
}

.top-bar-inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
}

.top-bar-text {
  margin: 0;
  color: #e2e8f0;
  font-weight: 500;
  letter-spacing: 0.01em;
}

.top-bar-text em {
  font-style: italic;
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
  gap: 0.35rem;
  color: #ffffff;
  background: rgba(255, 255, 255, 0.15);
  padding: 0.15rem 0.55rem;
  border-radius: 9999px;
  font-size: 0.7rem;
  font-weight: 600;
  text-decoration: none;
  transition: background-color 0.2s ease, transform 0.2s ease;
  white-space: nowrap;
}

.top-bar-demo-link:hover {
  background: rgba(255, 255, 255, 0.25);
  transform: translateX(1px);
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

.demo-arrow {
  opacity: 0.8;
}

.main-bar {
  padding: 0.75rem 0;
  background: #ffffff;
}

.main-bar-inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
}

.logos-lockup {
  display: flex;
  align-items: center;
  gap: 0.65rem;
}

.custom-brand-link {
  display: flex;
  align-items: center;
  text-decoration: none;
}

.custom-header-logo-img {
  height: 2.25rem;
  width: auto;
  object-fit: contain;
  display: block;
}

@media (min-width: 640px) {
  .custom-header-logo-img {
    height: 2.5rem;
  }
}

.logos-divider {
  color: #94a3b8;
  font-weight: 500;
  font-size: 0.95rem;
  line-height: 1;
  user-select: none;
  padding: 0 0.1rem;
}

.brand-gjs {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  text-decoration: none;
  color: inherit;
  transition: opacity 0.2s ease;
}

.brand-gjs:hover {
  opacity: 0.85;
}

.gjs-logo-wrapper {
  width: 2.15rem;
  height: 2.15rem;
  border-radius: 9999px;
  overflow: hidden;
  display: flex;
  align-items: center;
  justify-content: center;
  background: #f8fafc;
  border: 1px solid #cbd5e1;
  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.05);
}

.gjs-logo-img {
  width: 100%;
  height: 100%;
  object-fit: contain;
}

.gjs-titles {
  display: flex;
  flex-direction: column;
  line-height: 1.15;
}

.gjs-name {
  font-size: 0.72rem;
  font-weight: 700;
  line-height: 1.15;
  color: var(--color-ink);
  white-space: nowrap;
}

.gjs-sub {
  font-size: 0.58rem;
  font-weight: 800;
  letter-spacing: 0.06em;
  color: var(--color-brand);
  white-space: nowrap;
}

@media (max-width: 380px) {
  .custom-header-logo-img {
    height: 1.85rem;
  }
  .gjs-logo-wrapper {
    width: 1.85rem;
    height: 1.85rem;
  }
  .gjs-name {
    font-size: 0.65rem;
  }
  .gjs-sub {
    font-size: 0.52rem;
  }
  .logos-lockup {
    gap: 0.45rem;
  }
}

.desktop-nav {
  display: none;
}

@media (min-width: 1024px) {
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
  position: relative;
  display: inline-flex;
  align-items: center;
  padding: 0.5rem 0.75rem;
  font-size: 0.875rem;
  font-weight: 600;
  color: var(--color-ink-muted);
  text-decoration: none;
  border-radius: 0.375rem;
  transition: color 0.2s ease;
}

.nav-item::after {
  content: '';
  position: absolute;
  bottom: 0.15rem;
  left: 0.75rem;
  right: 0.75rem;
  height: 2px;
  background-color: var(--color-brand);
  border-radius: 9999px;
  transform: scaleX(0);
  transform-origin: center;
  transition: transform 0.25s cubic-bezier(0.16, 1, 0.3, 1);
}

.nav-item:hover {
  color: var(--color-brand-dark);
}

.nav-item:hover::after {
  transform: scaleX(1);
}

.nav-item.active {
  color: var(--color-brand-dark);
}

.nav-item.active::after {
  transform: scaleX(1);
}

.header-actions {
  display: flex;
  align-items: center;
  gap: 0.75rem;
}

.header-pill-cta {
  display: none;
  align-items: center;
  gap: 0.45rem;
  padding: 0.55rem 1.15rem;
  border-radius: 9999px;
  background: var(--color-brand-dark);
  color: #ffffff;
  font-size: 0.875rem;
  font-weight: 700;
  text-decoration: none;
  transition: background-color 0.2s ease, transform 0.2s ease;
  box-shadow: 0 2px 6px rgba(46, 16, 101, 0.2);
}

@media (min-width: 640px) {
  .header-pill-cta {
    display: inline-flex;
  }
}

.header-pill-cta:hover {
  background: var(--color-brand);
  transform: translateY(-1px);
}

.hamburger-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 2.35rem;
  height: 2.35rem;
  border-radius: 0.5rem;
  border: 1px solid #e2e8f0;
  background: #ffffff;
  color: var(--color-ink);
  cursor: pointer;
  transition: all 0.2s ease;
  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.04);
}

@media (min-width: 1024px) {
  .hamburger-btn {
    display: none;
  }
}

.hamburger-btn:hover {
  background-color: var(--color-bg-subtle);
  border-color: #cbd5e1;
}

.aside-backdrop {
  position: fixed;
  inset: 0;
  background: rgba(15, 23, 42, 0.6);
  z-index: 90;
}

.fade-backdrop-enter-active,
.fade-backdrop-leave-active {
  transition: opacity 0.25s ease;
}

.fade-backdrop-enter-from,
.fade-backdrop-leave-to {
  opacity: 0;
}

.aside-drawer {
  position: fixed;
  top: 0;
  right: 0;
  bottom: 0;
  width: 82%;
  max-width: 320px;
  background: #ffffff;
  z-index: 100;
  box-shadow: -4px 0 24px rgba(0, 0, 0, 0.15);
  display: flex;
  flex-direction: column;
  transform: translateX(100%);
  transition: transform 0.3s cubic-bezier(0.16, 1, 0.3, 1);
}

.aside-drawer.is-open {
  transform: translateX(0);
}

.aside-top {
  padding: 1.25rem 1.5rem;
  display: flex;
  align-items: center;
  justify-content: space-between;
  border-bottom: 1px solid var(--color-border);
}

.aside-logo {
  height: 2.25rem;
  width: auto;
  object-fit: contain;
  display: block;
}

.aside-close {
  width: 2rem;
  height: 2rem;
  border-radius: 0.375rem;
  border: 1px solid var(--color-border);
  background: #ffffff;
  color: var(--color-ink);
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
}

.aside-nav {
  flex: 1;
  overflow-y: auto;
  padding: 1rem 1.25rem;
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
}

.aside-section-title {
  font-family: var(--font-mono);
  font-size: 0.6875rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  color: var(--color-ink-muted);
  padding: 0.75rem 0.5rem 0.35rem;
}

.aside-section-demo {
  margin-top: 1rem;
  border-top: 1px solid var(--color-border);
  padding-top: 1rem;
}

.aside-item {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  padding: 0.65rem 0.75rem;
  border-radius: 0.5rem;
  color: var(--color-ink);
  font-size: 0.9375rem;
  font-weight: 600;
  text-decoration: none;
  transition: background-color 0.2s ease, color 0.2s ease;
}

.aside-item:hover,
.aside-item.active {
  background-color: var(--color-brand-subtle);
  color: var(--color-brand-dark);
}

.aside-item-icon {
  color: var(--color-brand);
  flex-shrink: 0;
}

.aside-item-pdf {
  color: var(--color-brand-dark);
}

.aside-ext-icon {
  margin-left: auto;
  opacity: 0.6;
}

.aside-footer {
  padding: 1.25rem;
  border-top: 1px solid var(--color-border);
}

.aside-cta-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  width: 100%;
  padding: 0.75rem 1rem;
  border-radius: 9999px;
  background: var(--color-brand-dark);
  color: #ffffff;
  font-size: 0.9375rem;
  font-weight: 700;
  text-decoration: none;
}
</style>
