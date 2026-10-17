<script setup lang="ts">
import { ref, watch, onMounted, onUnmounted } from 'vue'
import { RouterLink, useRoute } from 'vue-router'
import {
  HeartHandshake,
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
  ArrowRight
} from 'lucide-vue-next'
import logoGjs from '@/assets/grupodejovens.png'
import { SITE_INFO } from '@/data/siteContent'

const route = useRoute()
const isMobileMenuOpen = ref(false)

const navLinks = [
  { label: 'Início', to: '/', icon: Home },
  { label: 'Como Funciona', to: '/como-funciona', icon: BookOpen },
  { label: 'Voluntariado', to: '/participar', icon: Users },
  { label: 'Segurança', to: '/seguranca', icon: ShieldCheck },
  { label: 'Sobre Nós', to: '/sobre', icon: Church },
  { label: 'Pedir Apoio', to: '/pedir-apoio', icon: PhoneCall }
]

const toggleMobileMenu = () => {
  isMobileMenuOpen.value = !isMobileMenuOpen.value
}
const closeMobileMenu = () => {
  isMobileMenuOpen.value = false
}

const onKeyDown = (e: KeyboardEvent) => {
  if (e.key === 'Escape' && isMobileMenuOpen.value) closeMobileMenu()
}

watch(() => route.fullPath, () => closeMobileMenu())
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

        <!-- Navegação Desktop -->
        <nav class="desktop-nav" aria-label="Navegação principal">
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
            to="/participar#inscricao"
            class="header-pill-cta"
            aria-label="Quero ser voluntário — formulário de inscrição"
          >
            <HeartHandshake :size="16" class="cta-icon" aria-hidden="true" />
            <span class="cta-text">Quero ser Voluntário</span>
          </RouterLink>

          <button
            type="button"
            class="hamburger-btn"
            :class="{ 'is-active': isMobileMenuOpen }"
            :aria-expanded="isMobileMenuOpen"
            aria-label="Menu de navegação"
            @click="toggleMobileMenu"
          >
            <Menu v-if="!isMobileMenuOpen" :size="22" aria-hidden="true" />
            <X v-else :size="22" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>

    <!-- Backdrop do Menu Móvel -->
    <Transition name="fade-backdrop">
      <div
        v-if="isMobileMenuOpen"
        class="aside-backdrop"
        @click="closeMobileMenu"
        aria-hidden="true"
      />
    </Transition>

    <!-- Slide-Over Drawer Móvel Acessível -->
    <aside
      id="mobile-nav-drawer"
      class="aside-drawer"
      :class="{ 'is-open': isMobileMenuOpen }"
      role="dialog"
      aria-modal="true"
      aria-label="Menu de navegação"
    >
      <div class="aside-top">
        <RouterLink to="/" class="aside-brand" @click="closeMobileMenu" title="EntreNós — Início">
          <img src="/logo1-rect.png" alt="EntreNós" class="aside-logo" />
        </RouterLink>
        <button
          type="button"
          class="aside-close"
          aria-label="Fechar menu"
          @click="closeMobileMenu"
        >
          <X :size="18" aria-hidden="true" />
        </button>
      </div>

      <nav class="aside-nav" aria-label="Links do menu móvel">
        <div class="aside-section-title">Navegação</div>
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

        <div class="aside-section-title aside-section-demo">Projeto & Dossiê</div>
        <RouterLink
          to="/demo"
          class="aside-item aside-item-demo"
          :class="{ active: route.path === '/demo' }"
          @click="closeMobileMenu"
        >
          <LayoutDashboard :size="18" class="aside-item-icon" aria-hidden="true" />
          <span>Área de Demonstração</span>
          <span class="aside-badge-demo">Piloto</span>
        </RouterLink>
        <a
          href="/Projeto_EntreNos_Grupo_Jovens_Sermonde.pdf"
          target="_blank"
          rel="noopener noreferrer"
          class="aside-item aside-item-pdf"
          @click="closeMobileMenu"
        >
          <FileText :size="18" class="aside-item-icon" aria-hidden="true" />
          <span>Dossiê do Projeto (PDF)</span>
          <span class="aside-badge-pdf">Oficial</span>
        </a>
      </nav>

      <div class="aside-footer">
        <a
          :href="SITE_INFO.gjsUrl"
          target="_blank"
          rel="noopener noreferrer"
          class="aside-gjs"
          title="Grupo de Jovens de Sermonde (abre num novo separador)"
        >
          <img :src="logoGjs" alt="Logótipo Grupo de Jovens" class="aside-gjs-img" />
          <div class="aside-gjs-info">
            <div class="aside-gjs-name">
              <span>Grupo de Jovens de Sermonde</span>
              <ExternalLink :size="11" class="aside-ext" aria-hidden="true" />
            </div>
            <div class="aside-gjs-sub">Paróquia de Sermonde · Diocese do Porto</div>
          </div>
        </a>
        <RouterLink
          to="/participar#inscricao"
          class="aside-cta"
          @click="closeMobileMenu"
        >
          <span>Quero ser Voluntário</span>
          <ArrowRight :size="15" aria-hidden="true" />
        </RouterLink>
      </div>
    </aside>
  </header>
</template>

<style scoped>
/* ==========================================================================
   Header Base — Sticky, Sólido e Elevado
   ========================================================================== */
.site-header {
  position: sticky;
  top: 0;
  left: 0;
  right: 0;
  width: 100%;
  max-width: 100vw;
  z-index: 1000;
  background-color: #ffffff;
  border-bottom: 1px solid #e2e8f0;
  box-shadow: 0 1px 3px rgba(15, 23, 42, 0.05);
  transition: box-shadow 0.25s cubic-bezier(0.16, 1, 0.3, 1);
}

/* ==========================================================================
   Top Bar Institucional (Roxo Diocesano Rico)
   ========================================================================== */
.top-bar {
  background-color: #3b0764;
  color: #f5f3ff;
  font-size: 0.75rem;
  padding: 0.35rem 0;
  border-bottom: 1px solid rgba(255, 255, 255, 0.08);
  width: 100%;
}

.top-bar-inner {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 0.5rem;
  width: 100%;
  margin-left: auto;
  margin-right: auto;
}

.top-bar-text {
  margin: 0;
  color: #e9d5ff;
  font-size: 0.75rem;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  min-width: 0;
  flex: 1;
}

.top-bar-text em {
  color: #ffffff;
  font-style: italic;
  font-weight: 600;
}

.desktop-text {
  display: none;
}

.mobile-text {
  display: inline;
}

.top-bar-demo-link {
  display: inline-flex;
  align-items: center;
  gap: 0.3rem;
  color: #ffffff;
  background: rgba(255, 255, 255, 0.14);
  padding: 0.22rem 0.65rem;
  border-radius: 9999px;
  text-decoration: none;
  font-weight: 600;
  font-size: 0.75rem;
  white-space: nowrap;
  flex-shrink: 0;
  transition: background-color 0.2s cubic-bezier(0.16, 1, 0.3, 1),
              transform 0.2s cubic-bezier(0.16, 1, 0.3, 1);
}

.top-bar-demo-link:hover {
  background: rgba(255, 255, 255, 0.25);
  transform: translateX(1px);
}

.demo-arrow {
  transition: transform 0.2s cubic-bezier(0.16, 1, 0.3, 1);
}

.top-bar-demo-link:hover .demo-arrow {
  transform: translateX(2px);
}

.demo-full {
  display: none;
}

.demo-short {
  display: inline;
}

@media (min-width: 640px) {
  .desktop-text {
    display: inline;
  }
  .mobile-text {
    display: none;
  }
  .demo-full {
    display: inline;
  }
  .demo-short {
    display: none;
  }
}

/* ==========================================================================
   Barra de Navegação Principal
   ========================================================================== */
.main-bar {
  padding: 0.45rem 0;
  background-color: #ffffff;
  width: 100%;
}

.main-bar-inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.75rem;
  width: 100%;
  margin-left: auto;
  margin-right: auto;
  min-height: 58px;
}

@media (min-width: 768px) {
  .main-bar-inner {
    min-height: 64px;
  }
}

/* ==========================================================================
   Logótipos Co-Branded com Micro-Interações e Hover Silky
   ========================================================================== */
.logos-lockup {
  display: flex;
  align-items: center;
  gap: 0.4rem;
  min-width: 0;
  flex-shrink: 0;
}

.custom-brand-link {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  text-decoration: none;
  cursor: pointer;
  padding: 0.15rem 0.25rem;
  border-radius: 8px;
  flex-shrink: 0;
  transition: transform 0.22s cubic-bezier(0.16, 1, 0.3, 1),
              opacity 0.2s ease;
  will-change: transform;
}

.custom-brand-link:hover {
  transform: translateY(-1px) scale(1.03);
  opacity: 0.95;
}

.custom-brand-link:active {
  transform: translateY(0) scale(0.98);
}

.custom-header-logo-img {
  height: 44px;
  width: auto;
  max-width: 95px;
  object-fit: contain;
  display: block;
  image-rendering: auto;
  -webkit-backface-visibility: hidden;
  backface-visibility: hidden;
  transition: height 0.2s ease;
}

.logos-divider {
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  color: #cbd5e1;
  font-weight: 600;
  font-size: 0.95rem;
  user-select: none;
  padding: 0 0.1rem;
}

.brand-item.brand-gjs {
  display: flex;
  align-items: center;
  gap: 0.4rem;
  text-decoration: none;
  color: inherit;
  min-width: 0;
  cursor: pointer;
  padding: 0.15rem 0.25rem;
  border-radius: 8px;
  transition: transform 0.22s cubic-bezier(0.16, 1, 0.3, 1),
              opacity 0.2s ease;
  will-change: transform;
}

.brand-item.brand-gjs:hover {
  transform: translateY(-1px) scale(1.025);
}

.brand-item.brand-gjs:active {
  transform: translateY(0) scale(0.98);
}

.gjs-logo-wrapper {
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.gjs-logo-img {
  height: 36px;
  width: auto;
  flex-shrink: 0;
  object-fit: contain;
  display: block;
  transition: transform 0.25s cubic-bezier(0.16, 1, 0.3, 1);
}

.brand-item.brand-gjs:hover .gjs-logo-img {
  transform: scale(1.08) rotate(2deg);
}

.gjs-titles {
  display: flex;
  flex-direction: column;
  min-width: 0;
  line-height: 1.15;
}

.gjs-name {
  font-size: 0.78rem;
  font-weight: 700;
  color: #0f172a;
  white-space: nowrap;
  transition: color 0.18s cubic-bezier(0.16, 1, 0.3, 1);
}

.brand-item.brand-gjs:hover .gjs-name {
  color: #4c1d95;
}

.gjs-sub {
  font-size: 0.62rem;
  font-weight: 700;
  letter-spacing: 0.04em;
  color: #4c1d95;
  white-space: nowrap;
  text-transform: uppercase;
}

@media (min-width: 480px) {
  .logos-lockup {
    gap: 0.55rem;
  }
  .custom-header-logo-img {
    height: 50px;
    max-width: 115px;
  }
  .gjs-logo-img {
    height: 40px;
  }
  .gjs-name {
    font-size: 0.82rem;
  }
  .gjs-sub {
    font-size: 0.64rem;
  }
}

@media (min-width: 768px) {
  .logos-lockup {
    gap: 0.75rem;
  }
  .custom-header-logo-img {
    height: 56px;
    max-width: 160px;
  }
  .gjs-logo-img {
    height: 42px;
  }
  .gjs-name {
    font-size: 0.875rem;
  }
  .gjs-sub {
    font-size: 0.68rem;
  }
}

@media (min-width: 1024px) {
  .custom-header-logo-img {
    height: 60px;
    max-width: 200px;
  }
}

/* ==========================================================================
   Desktop Navigation — Hover Silky com Indicador Sublinhado Orgânico
   ========================================================================== */
.desktop-nav {
  display: none;
}

@media (min-width: 1024px) {
  .desktop-nav {
    display: flex;
    align-items: center;
    justify-content: center;
  }
}

.nav-menu {
  display: flex;
  align-items: center;
  list-style: none;
  margin: 0;
  padding: 0;
  gap: 0.35rem;
}

@media (min-width: 1200px) {
  .nav-menu {
    gap: 0.6rem;
  }
}

.nav-item {
  display: inline-flex;
  align-items: center;
  padding: 0.45rem 0.65rem;
  font-size: 0.915rem;
  font-weight: 600;
  color: #334155;
  text-decoration: none;
  border-radius: 8px;
  white-space: nowrap;
  position: relative;
  transition: color 0.18s cubic-bezier(0.16, 1, 0.3, 1),
              background-color 0.18s cubic-bezier(0.16, 1, 0.3, 1),
              transform 0.15s ease;
}

.nav-item::after {
  content: '';
  position: absolute;
  bottom: 2px;
  left: 50%;
  width: 0;
  height: 2px;
  background-color: #4c1d95;
  border-radius: 2px;
  transition: width 0.22s cubic-bezier(0.16, 1, 0.3, 1),
              left 0.22s cubic-bezier(0.16, 1, 0.3, 1);
}

.nav-item:hover {
  color: #4c1d95;
  background-color: #faf5ff;
}

.nav-item:hover::after {
  width: calc(100% - 1.3rem);
  left: 0.65rem;
}

.nav-item.active {
  color: #4c1d95;
  font-weight: 700;
  background-color: #f5f3ff;
}

.nav-item.active::after {
  width: calc(100% - 1.3rem);
  left: 0.65rem;
}

.nav-item:active {
  transform: scale(0.97);
}

/* ==========================================================================
   Header Actions & CTA Pílula Animado
   ========================================================================== */
.header-actions {
  display: flex;
  align-items: center;
  gap: 0.6rem;
  flex-shrink: 0;
}

.header-pill-cta {
  display: none;
  align-items: center;
  gap: 0.45rem;
  background-color: #4c1d95;
  color: #ffffff;
  padding: 0.52rem 1.15rem;
  border-radius: 9999px;
  border: 1px solid #4c1d95;
  text-decoration: none;
  font-weight: 700;
  font-size: 0.865rem;
  white-space: nowrap;
  box-shadow: 0 4px 12px rgba(76, 29, 149, 0.2);
  transition: transform 0.2s cubic-bezier(0.16, 1, 0.3, 1),
              background-color 0.2s cubic-bezier(0.16, 1, 0.3, 1),
              box-shadow 0.2s cubic-bezier(0.16, 1, 0.3, 1),
              border-color 0.2s ease;
  will-change: transform;
}

.cta-icon {
  transition: transform 0.25s cubic-bezier(0.34, 1.4, 0.64, 1);
}

.header-pill-cta:hover {
  background-color: #3b0764;
  border-color: #3b0764;
  color: #ffffff;
  transform: translateY(-1.5px) scale(1.02);
  box-shadow: 0 6px 18px rgba(76, 29, 149, 0.32);
}

.header-pill-cta:hover .cta-icon {
  transform: scale(1.15);
}

.header-pill-cta:active {
  transform: translateY(0) scale(0.97);
  box-shadow: 0 2px 6px rgba(76, 29, 149, 0.2);
}

@media (min-width: 768px) {
  .header-pill-cta {
    display: inline-flex;
  }
}

/* Botão Hamburger com Feedback Tátil */
.hamburger-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 42px;
  height: 42px;
  background: #ffffff;
  border: 1px solid #cbd5e1;
  border-radius: 10px;
  cursor: pointer;
  color: #0f172a;
  padding: 0;
  flex-shrink: 0;
  touch-action: manipulation;
  -webkit-tap-highlight-color: transparent;
  transition: background-color 0.18s ease,
              border-color 0.18s ease,
              color 0.18s ease,
              transform 0.18s cubic-bezier(0.16, 1, 0.3, 1);
}

.hamburger-btn:hover {
  background-color: #f5f3ff;
  color: #4c1d95;
  border-color: #c4b5fd;
  transform: scale(1.05);
}

.hamburger-btn:active {
  transform: scale(0.95);
}

.hamburger-btn.is-active {
  background-color: #4c1d95;
  color: #ffffff;
  border-color: #4c1d95;
}

@media (min-width: 1024px) {
  .hamburger-btn {
    display: none;
  }
}

/* ==========================================================================
   Slide-Over Drawer Móvel Acessível com Transições Orgânicas
   ========================================================================== */
.aside-backdrop {
  position: fixed;
  inset: 0;
  background-color: rgba(15, 23, 42, 0.5);
  backdrop-filter: blur(4px);
  -webkit-backdrop-filter: blur(4px);
  z-index: 10000;
}

.fade-backdrop-enter-active,
.fade-backdrop-leave-active {
  transition: opacity 0.25s cubic-bezier(0.16, 1, 0.3, 1);
}

.fade-backdrop-enter-from,
.fade-backdrop-leave-to {
  opacity: 0;
}

.aside-drawer {
  position: fixed;
  top: 0;
  right: 0;
  width: min(320px, 86vw);
  height: 100%;
  height: 100dvh;
  background: #ffffff;
  z-index: 10001;
  transform: translateX(100%);
  transition: transform 0.28s cubic-bezier(0.32, 0.72, 0, 1);
  display: flex;
  flex-direction: column;
  box-shadow: -8px 0 28px rgba(15, 23, 42, 0.15);
  border-left: 1px solid #e2e8f0;
}

.aside-drawer.is-open {
  transform: translateX(0);
}

.aside-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 1rem 1.15rem;
  border-bottom: 1px solid #f1f5f9;
}

.aside-brand {
  display: inline-flex;
  align-items: center;
  text-decoration: none;
  transition: transform 0.2s cubic-bezier(0.16, 1, 0.3, 1);
}

.aside-brand:hover {
  transform: scale(1.03);
}

.aside-logo {
  height: 42px;
  width: auto;
  max-width: 140px;
  object-fit: contain;
  display: block;
}

.aside-close {
  background: none;
  border: 1px solid #e2e8f0;
  border-radius: 8px;
  cursor: pointer;
  padding: 0.45rem;
  color: #64748b;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: color 0.18s ease,
              background-color 0.18s ease,
              transform 0.25s cubic-bezier(0.16, 1, 0.3, 1);
}

.aside-close:hover {
  background-color: #f1f5f9;
  color: #0f172a;
  transform: rotate(90deg);
}

.aside-nav {
  flex: 1;
  overflow-y: auto;
  padding: 0.85rem 0.75rem;
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
}

.aside-section-title {
  font-size: 0.6875rem;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  font-weight: 700;
  color: #94a3b8;
  padding: 0.35rem 0.65rem;
}

.aside-section-demo {
  margin-top: 1rem;
}

.aside-item {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  padding: 0.7rem 0.85rem;
  border-radius: 8px;
  text-decoration: none;
  color: #334155;
  font-weight: 600;
  font-size: 0.92rem;
  transition: background-color 0.18s cubic-bezier(0.16, 1, 0.3, 1),
              color 0.18s cubic-bezier(0.16, 1, 0.3, 1),
              transform 0.18s cubic-bezier(0.16, 1, 0.3, 1);
}

.aside-item-icon {
  color: #64748b;
  flex-shrink: 0;
  transition: color 0.18s ease;
}

.aside-item:hover {
  background: #faf5ff;
  color: #4c1d95;
  transform: translateX(4px);
}

.aside-item:hover .aside-item-icon {
  color: #4c1d95;
}

.aside-item.active {
  background: #f5f3ff;
  color: #4c1d95;
  font-weight: 700;
}

.aside-item.active .aside-item-icon {
  color: #4c1d95;
}

.aside-badge-demo {
  margin-left: auto;
  font-size: 0.65rem;
  font-weight: 700;
  text-transform: uppercase;
  background-color: #e0f2fe;
  color: #0369a1;
  padding: 0.1rem 0.45rem;
  border-radius: 9999px;
}

.aside-badge-pdf {
  margin-left: auto;
  font-size: 0.65rem;
  font-weight: 700;
  text-transform: uppercase;
  background-color: #fef3c7;
  color: #b45309;
  padding: 0.1rem 0.45rem;
  border-radius: 9999px;
}

.aside-footer {
  padding: 1rem 1.15rem;
  border-top: 1px solid #f1f5f9;
  background: #f8fafc;
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
}

.aside-gjs {
  display: flex;
  align-items: center;
  gap: 0.65rem;
  text-decoration: none;
  color: inherit;
  transition: transform 0.2s cubic-bezier(0.16, 1, 0.3, 1),
              opacity 0.2s ease;
}

.aside-gjs:hover {
  opacity: 0.9;
  transform: translateX(2px);
}

.aside-gjs-img {
  height: 38px;
  width: auto;
  object-fit: contain;
  flex-shrink: 0;
  display: block;
}

.aside-gjs-info {
  display: flex;
  flex-direction: column;
  min-width: 0;
}

.aside-gjs-name {
  font-weight: 700;
  font-size: 0.82rem;
  color: #0f172a;
  display: flex;
  align-items: center;
  gap: 0.25rem;
  line-height: 1.2;
}

.aside-ext {
  color: #64748b;
  flex-shrink: 0;
}

.aside-gjs-sub {
  font-size: 0.66rem;
  color: #64748b;
  margin-top: 0.1rem;
}

.aside-cta {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  background: #4c1d95;
  color: #ffffff;
  padding: 0.72rem 1.2rem;
  border-radius: 9999px;
  text-decoration: none;
  font-weight: 700;
  font-size: 0.88rem;
  box-shadow: 0 4px 12px rgba(76, 29, 149, 0.22);
  transition: background-color 0.2s cubic-bezier(0.16, 1, 0.3, 1),
              transform 0.2s cubic-bezier(0.16, 1, 0.3, 1),
              box-shadow 0.2s cubic-bezier(0.16, 1, 0.3, 1);
  will-change: transform;
}

.aside-cta:hover {
  background: #3b0764;
  transform: translateY(-1.5px);
  box-shadow: 0 6px 16px rgba(76, 29, 149, 0.32);
}

.aside-cta:active {
  transform: translateY(0) scale(0.97);
}

/* ==========================================================================
   Acessibilidade: Respeito por Reduced Motion
   ========================================================================== */
@media (prefers-reduced-motion: reduce) {
  .custom-brand-link,
  .brand-item.brand-gjs,
  .gjs-logo-img,
  .nav-item,
  .nav-item::after,
  .header-pill-cta,
  .hamburger-btn,
  .aside-item,
  .aside-cta,
  .aside-close,
  .top-bar-demo-link,
  .demo-arrow {
    transition: none !important;
    transform: none !important;
  }
}
</style>
