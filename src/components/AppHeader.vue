<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted, watch } from 'vue'
import { RouterLink, useRoute } from 'vue-router'
import {
  Menu,
  X,
  HeartHandshake,
  ArrowRight,
  Home,
  BookOpen,
  Users,
  ShieldCheck,
  Church,
  PhoneCall,
  LayoutDashboard,
  FileText
} from 'lucide-vue-next'
import logoGjs from '@/assets/grupodejovens.png'

const route = useRoute()
const isMobileMenuOpen = ref(false)
const isScrolled = ref(false)

const navLinks = [
  { label: 'Início', to: '/', icon: Home },
  { label: 'Como Funciona', to: '/como-funciona', icon: BookOpen },
  { label: 'Voluntariado', to: '/participar', icon: Users },
  { label: 'Segurança', to: '/seguranca', icon: ShieldCheck },
  { label: 'Sobre Nós', to: '/sobre', icon: Church },
  { label: 'Pedir Apoio', to: '/pedir-apoio', icon: PhoneCall }
]

// O modo transparente flutuante é estritamente aplicado APENAS na Home ('/') quando ainda não houve scroll
const isFloatingTransparent = computed(() => {
  return route.path === '/' && !isScrolled.value
})

const handleScroll = () => {
  isScrolled.value = window.scrollY > 40
}

const toggleMobileMenu = () => {
  isMobileMenuOpen.value = !isMobileMenuOpen.value
}

const closeMobileMenu = () => {
  isMobileMenuOpen.value = false
}

// Fechar com a tecla Escape
const onKeyDown = (e: KeyboardEvent) => {
  if (e.key === 'Escape' && isMobileMenuOpen.value) {
    closeMobileMenu()
  }
}

// Bloquear scroll do body quando o aside está aberto
watch(isMobileMenuOpen, (isOpen) => {
  if (isOpen) {
    document.body.style.overflow = 'hidden'
  } else {
    document.body.style.overflow = ''
  }
})

// Fechar automaticamente ao mudar de rota
watch(
  () => route.path,
  () => {
    closeMobileMenu()
  }
)

onMounted(() => {
  window.addEventListener('scroll', handleScroll, { passive: true })
  window.addEventListener('keydown', onKeyDown)
  handleScroll()
})

onUnmounted(() => {
  window.removeEventListener('scroll', handleScroll)
  window.removeEventListener('keydown', onKeyDown)
  document.body.style.overflow = ''
})
</script>

<template>
  <header
    class="site-header"
    :class="{
      'is-floating': isFloatingTransparent,
      'is-scrolled': isScrolled
    }"
  >
    <!-- Top Bar Institucional (Sempre Sólida e Legível nas Páginas Internas) -->
    <div class="top-bar">
      <div class="container top-bar-inner">
        <p class="top-bar-text">
          <span class="desktop-text">
            Projeto Intergeracional Paroquial · Candidatura «Atreve-te a Sonhar!» · Diocese do Porto
          </span>
          <span class="mobile-text">
            Paróquia de Sermonde · Atreve-te a Sonhar!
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
        <!-- Junção dos dois Logótipos Perfeitamente Harmonizados -->
        <RouterLink
          to="/"
          class="logos-lockup"
          @click="closeMobileMenu"
          title="Página Inicial — EntreNós e Grupo de Jovens de Sermonde"
        >
          <!-- Logo 1: EntreNós (36px ótico) -->
          <div class="brand-item brand-entrenos">
            <div class="logo-box-entrenos" aria-hidden="true">
              <HeartHandshake :size="19" />
            </div>
            <div class="brand-titles">
              <span class="brand-name">EntreNós</span>
              <span class="brand-subtitle">Proximidade Intergeracional</span>
            </div>
          </div>

          <!-- Separador Visual Sutil -->
          <div class="logos-divider" aria-hidden="true">
            <span class="divider-plus">+</span>
          </div>

          <!-- Logo 2: Grupo de Jovens de Sermonde (36px ótico) -->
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

        <!-- Navegação Desktop com Respiração Aumentada -->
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

        <!-- Ações do Cabeçalho e Botão Hamburger -->
        <div class="header-actions">
          <RouterLink to="/participar" class="header-pill-cta">
            <HeartHandshake :size="16" aria-hidden="true" />
            <span>Quero ser Voluntário</span>
          </RouterLink>

          <!-- Botão Hamburger Minimalista -->
          <button
            type="button"
            class="hamburger-btn"
            :class="{ 'is-active': isMobileMenuOpen }"
            :aria-expanded="isMobileMenuOpen"
            aria-label="Abrir menu de navegação"
            @click="toggleMobileMenu"
          >
            <Menu v-if="!isMobileMenuOpen" :size="22" aria-hidden="true" />
            <X v-else :size="22" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>

    <!-- Backdrop Escuro Suave para Foco no Aside -->
    <Transition name="fade-backdrop">
      <div
        v-if="isMobileMenuOpen"
        class="aside-backdrop"
        aria-hidden="true"
        @click="closeMobileMenu"
      ></div>
    </Transition>

    <!-- ASIDE MODERNO ESTILO SLIDE-OVER (Abre da Direita para a Esquerda) -->
    <aside
      class="aside-drawer"
      :class="{ 'is-open': isMobileMenuOpen }"
      role="dialog"
      aria-label="Menu de Navegação Lateral"
      aria-modal="true"
    >
      <!-- Cabeçalho do Aside: Card com Logótipo Institucional -->
      <div class="aside-top-card">
        <div class="aside-brand-lockup">
          <div class="aside-logo-box" aria-hidden="true">
            <HeartHandshake :size="18" />
          </div>
          <div class="aside-brand-text">
            <span class="aside-brand-name">EntreNós</span>
            <span class="aside-brand-sub">Sermonde · Intergeracional</span>
          </div>
        </div>

        <button
          type="button"
          class="aside-close-btn"
          aria-label="Fechar menu"
          @click="closeMobileMenu"
        >
          <X :size="18" aria-hidden="true" />
        </button>
      </div>

      <!-- Corpo da Navegação com Secções Estilizadas -->
      <nav class="aside-nav-body">
        <div class="aside-section-tag">
          Navegação Principal
        </div>

        <div class="aside-links-group">
          <RouterLink
            v-for="link in navLinks"
            :key="link.to"
            :to="link.to"
            class="aside-nav-item"
            :class="{ active: route.path === link.to }"
            @click="closeMobileMenu"
          >
            <component :is="link.icon" :size="17" class="aside-nav-icon" aria-hidden="true" />
            <span class="aside-nav-label">{{ link.label }}</span>
            <span v-if="route.path === link.to" class="aside-active-dot" aria-hidden="true"></span>
          </RouterLink>
        </div>

        <div class="aside-section-tag mt-section">
          Validação & Concurso
        </div>

        <div class="aside-links-group">
          <RouterLink
            to="/demo"
            class="aside-nav-item aside-nav-demo"
            :class="{ active: route.path === '/demo' }"
            @click="closeMobileMenu"
          >
            <LayoutDashboard :size="17" class="aside-nav-icon" aria-hidden="true" />
            <span class="aside-nav-label">Área de Demonstração</span>
            <span class="aside-demo-badge">Piloto</span>
          </RouterLink>

          <a
            href="/Projeto_EntreNos_Grupo_Jovens_Sermonde.pdf"
            target="_blank"
            rel="noopener noreferrer"
            class="aside-nav-item aside-nav-pdf"
            @click="closeMobileMenu"
          >
            <FileText :size="17" class="aside-nav-icon" aria-hidden="true" />
            <span class="aside-nav-label">Dossiê do Projeto</span>
            <span class="aside-pdf-badge">PDF</span>
          </a>
        </div>
      </nav>

      <!-- Rodapé do Aside: Card Oficial do Grupo de Jovens de Sermonde -->
      <div class="aside-footer-card">
        <div class="aside-footer-profile">
          <div class="aside-avatar-circle">
            <img
              :src="logoGjs"
              alt="Logótipo do Grupo de Jovens de Sermonde"
              class="aside-avatar-img"
              width="28"
              height="28"
            />
          </div>
          <div class="aside-profile-info">
            <div class="aside-profile-name">Grupo de Jovens de Sermonde</div>
            <div class="aside-profile-sub">Paróquia de Sermonde · Diocese do Porto</div>
          </div>
        </div>

        <RouterLink
          to="/participar"
          class="aside-cta-btn"
          @click="closeMobileMenu"
        >
          <HeartHandshake :size="15" aria-hidden="true" />
          <span>Quero Ser Voluntário</span>
        </RouterLink>
      </div>
    </aside>
  </header>
</template>

<style scoped>
/* ==========================================================================
   Header Base — Sólido e Oculto de Inconsistências Visuais
   ========================================================================== */
.site-header {
  position: sticky;
  top: 0;
  z-index: 100;
  background-color: #ffffff;
  border-bottom: 1px solid var(--color-border);
  box-shadow: 0 1px 3px rgba(15, 23, 42, 0.05);
  transition: all 0.25s cubic-bezier(0.16, 1, 0.3, 1);
}

/* ==========================================================================
   Top Bar Institucional (Sempre Sólida por defeito)
   ========================================================================== */
.top-bar {
  background-color: var(--color-brand-dark, #3b0764);
  color: #f5f3ff;
  font-size: 0.8125rem;
  padding: 0.38rem 0;
  transition: background-color 0.3s ease, border-color 0.3s ease;
}

.top-bar-inner {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 0.75rem;
}

.top-bar-text {
  color: rgba(255, 255, 255, 0.92);
  font-size: 0.8125rem;
  margin: 0;
  white-space: nowrap;
}

.desktop-text {
  display: none;
}

.mobile-text {
  display: inline;
}

@media (min-width: 768px) {
  .desktop-text {
    display: inline;
  }
  .mobile-text {
    display: none;
  }
}

.top-bar-demo-link {
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  font-size: 0.75rem;
  font-weight: 700;
  color: #ffffff;
  background-color: rgba(255, 255, 255, 0.15);
  border: 1px solid rgba(255, 255, 255, 0.25);
  padding: 0.2rem 0.65rem;
  border-radius: 9999px;
  text-decoration: none;
  white-space: nowrap;
  transition: all 0.15s ease;
}

.top-bar-demo-link:hover {
  background-color: rgba(255, 255, 255, 0.25);
}

/* ==========================================================================
   Main Navigation Bar
   ========================================================================== */
.main-bar {
  padding: 0.65rem 0;
  background-color: #ffffff;
  transition: padding 0.2s ease, background-color 0.2s ease;
}

.main-bar-inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1.5rem;
}

.container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 1.25rem;
}

/* ==========================================================================
   Dois Logótipos em Co-Branding Harmonioso
   ========================================================================== */
.logos-lockup {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  text-decoration: none;
  color: inherit;
  flex-shrink: 0;
  padding: 0.2rem 0;
}

.brand-item {
  display: flex;
  align-items: center;
  gap: 0.55rem;
}

.logo-box-entrenos {
  width: 36px;
  height: 36px;
  border-radius: 10px;
  background-color: var(--color-brand-subtle);
  border: 1px solid var(--color-brand-border);
  color: var(--color-brand);
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  transition: transform 0.2s cubic-bezier(0.16, 1, 0.3, 1);
}

.logos-lockup:hover .logo-box-entrenos {
  transform: scale(1.05);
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
  letter-spacing: -0.02em;
  line-height: 1.15;
}

.brand-subtitle {
  font-size: 0.6875rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.04em;
  color: var(--color-text-muted);
  line-height: 1.15;
}

/* Separador Sutil Entre os Logos */
.logos-divider {
  color: #cbd5e1;
  font-size: 0.85rem;
  font-weight: 300;
  user-select: none;
  display: flex;
  align-items: center;
  justify-content: center;
}

.divider-plus {
  opacity: 0.6;
}

.logo-box-gjs {
  width: 36px;
  height: 36px;
  border-radius: 10px;
  background-color: #ffffff;
  border: 1px solid var(--color-border);
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
  box-shadow: 0 1px 3px rgba(15, 23, 42, 0.05);
  flex-shrink: 0;
  transition: transform 0.2s cubic-bezier(0.16, 1, 0.3, 1);
}

.logos-lockup:hover .logo-box-gjs {
  transform: scale(1.05);
}

.gjs-logo-img {
  width: 28px;
  height: 28px;
  object-fit: contain;
}

.gjs-name {
  font-family: var(--font-sans);
  font-size: 0.875rem;
  font-weight: 700;
  color: var(--color-text);
  line-height: 1.15;
  white-space: nowrap;
}

.gjs-sub {
  font-size: 0.6875rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.04em;
  color: var(--color-brand);
  line-height: 1.15;
}

@media (max-width: 639px) {
  .brand-subtitle {
    display: none;
  }
  .gjs-sub {
    display: none;
  }
}

/* ==========================================================================
   Desktop Navigation — Links com Alta Legibilidade
   ========================================================================== */
.desktop-nav {
  display: none;
}

@media (min-width: 1024px) {
  .desktop-nav {
    display: block;
  }
}

.nav-menu {
  list-style: none;
  padding: 0;
  margin: 0;
  display: flex;
  align-items: center;
  gap: 1.75rem;
}

.nav-item {
  display: inline-flex;
  align-items: center;
  padding: 0.5rem 0.25rem;
  font-size: 0.925rem;
  font-weight: 600;
  color: #334155;
  text-decoration: none;
  transition: all 0.2s cubic-bezier(0.16, 1, 0.3, 1);
  white-space: nowrap;
}

.nav-item:hover {
  color: var(--color-brand);
}

.nav-item.active {
  color: var(--color-brand);
  font-weight: 700;
  position: relative;
}

.nav-item.active::after {
  content: '';
  position: absolute;
  bottom: -4px;
  left: 0.25rem;
  right: 0.25rem;
  height: 2px;
  background-color: var(--color-brand);
  border-radius: 2px;
}

/* Ações e Botão Pílula */
.header-actions {
  display: flex;
  align-items: center;
  gap: 0.85rem;
}

.header-pill-cta {
  display: none;
  align-items: center;
  gap: 0.5rem;
  font-size: 0.9rem;
  font-weight: 700;
  padding: 0.55rem 1.15rem;
  border-radius: 9999px;
  background-color: var(--color-brand);
  color: #ffffff;
  text-decoration: none;
  white-space: nowrap;
  box-shadow: 0 4px 12px rgba(76, 29, 149, 0.2);
  transition: all 0.2s cubic-bezier(0.16, 1, 0.3, 1);
}

.header-pill-cta:hover {
  background-color: var(--color-brand-dark);
  transform: translateY(-1px);
}

@media (min-width: 768px) {
  .header-pill-cta {
    display: inline-flex;
  }
}

/* Botão Hamburger */
.hamburger-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 40px;
  height: 40px;
  border-radius: 10px;
  border: 1px solid var(--color-border);
  background-color: var(--color-surface);
  color: var(--color-text);
  cursor: pointer;
  padding: 0;
  transition: all 0.15s ease;
}

.hamburger-btn:hover {
  background-color: var(--color-brand-subtle);
  color: var(--color-brand);
  border-color: var(--color-brand-border);
}

@media (min-width: 1024px) {
  .hamburger-btn {
    display: none;
  }
}

/* ==========================================================================
   Modo Flutuante e Transparente — APENAS na Home antes do Scroll
   ========================================================================== */
.site-header.is-floating {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  background-color: transparent !important;
  border-bottom: 1px solid rgba(255, 255, 255, 0.12) !important;
  box-shadow: none !important;
  backdrop-filter: none !important;
  -webkit-backdrop-filter: none !important;
}

.site-header.is-floating .top-bar {
  background-color: transparent !important;
  border-bottom: 1px solid rgba(255, 255, 255, 0.08) !important;
}

.site-header.is-floating .top-bar-text {
  color: rgba(255, 255, 255, 0.88);
}

.site-header.is-floating .top-bar-demo-link {
  color: #ffffff;
  background-color: rgba(255, 255, 255, 0.12);
  border: 1px solid rgba(255, 255, 255, 0.2);
}

.site-header.is-floating .top-bar-demo-link:hover {
  background-color: rgba(255, 255, 255, 0.22);
}

.site-header.is-floating .main-bar {
  background-color: transparent !important;
}

.site-header.is-floating .brand-name {
  color: #ffffff !important;
}

.site-header.is-floating .brand-subtitle {
  color: rgba(255, 255, 255, 0.75) !important;
}

.site-header.is-floating .logo-box-entrenos {
  background-color: rgba(255, 255, 255, 0.15) !important;
  border-color: rgba(255, 255, 255, 0.25) !important;
  color: #ffffff !important;
}

.site-header.is-floating .logos-divider {
  color: rgba(255, 255, 255, 0.35) !important;
}

.site-header.is-floating .gjs-name {
  color: #ffffff !important;
}

.site-header.is-floating .gjs-sub {
  color: rgba(255, 255, 255, 0.75) !important;
}

.site-header.is-floating .nav-item {
  color: rgba(255, 255, 255, 0.85) !important;
  border-radius: 9999px;
  background-color: transparent !important;
}

.site-header.is-floating .nav-item:hover {
  color: #ffffff !important;
  background-color: rgba(255, 255, 255, 0.15) !important;
}

.site-header.is-floating .nav-item.active {
  color: #ffffff !important;
  font-weight: 700 !important;
  background-color: transparent !important;
  position: relative;
}

.site-header.is-floating .nav-item.active::after {
  content: '';
  position: absolute;
  bottom: -4px;
  left: 0.25rem;
  right: 0.25rem;
  height: 2px;
  background-color: #ffffff;
  border-radius: 2px;
}

.site-header.is-floating .header-pill-cta {
  background-color: #ffffff !important;
  color: var(--color-brand) !important;
  border: 1px solid rgba(255, 255, 255, 0.8) !important;
  box-shadow: 0 4px 14px rgba(0, 0, 0, 0.2) !important;
}

.site-header.is-floating .header-pill-cta:hover {
  background-color: #f8fafc !important;
  color: var(--color-brand-dark) !important;
  transform: translateY(-1px);
}

.site-header.is-floating .hamburger-btn {
  color: #ffffff !important;
  border-color: rgba(255, 255, 255, 0.25) !important;
  background-color: rgba(0, 0, 0, 0.2) !important;
}

/* ==========================================================================
   Modo com Scroll (Scrolled State)
   ========================================================================== */
.site-header.is-scrolled {
  background-color: rgba(255, 255, 255, 0.98);
  backdrop-filter: blur(14px);
  -webkit-backdrop-filter: blur(14px);
  border-bottom: 1px solid var(--color-border);
  box-shadow: 0 4px 20px -2px rgba(15, 23, 42, 0.08);
}

/* ==========================================================================
   Backdrop para Slide-Over
   ========================================================================== */
.aside-backdrop {
  position: fixed;
  inset: 0;
  background-color: rgba(15, 23, 42, 0.5);
  backdrop-filter: blur(4px);
  -webkit-backdrop-filter: blur(4px);
  z-index: 150;
}

.fade-backdrop-enter-active,
.fade-backdrop-leave-active {
  transition: opacity 0.25s ease;
}

.fade-backdrop-enter-from,
.fade-backdrop-leave-to {
  opacity: 0;
}

/* ==========================================================================
   Aside Slide-Over Drawer Moderno (Direita para a Esquerda)
   ========================================================================== */
.aside-drawer {
  position: fixed;
  top: 0;
  right: 0;
  bottom: 0;
  height: 100vh;
  height: 100dvh;
  width: 320px;
  max-width: 86vw;
  background-color: #ffffff;
  box-shadow: -10px 0 35px -5px rgba(15, 23, 42, 0.2);
  z-index: 200;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  padding: 1rem;
  overflow-y: auto;
  transform: translateX(100%);
  transition: transform 0.3s cubic-bezier(0.16, 1, 0.3, 1);
  will-change: transform;
}

.aside-drawer.is-open {
  transform: translateX(0);
}

/* Topo do Aside */
.aside-top-card {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0.75rem 0.85rem;
  border-radius: 1rem;
  background-color: var(--color-brand-subtle);
  border: 1px solid var(--color-brand-border);
}

.aside-brand-lockup {
  display: flex;
  align-items: center;
  gap: 0.65rem;
}

.aside-logo-box {
  width: 34px;
  height: 34px;
  border-radius: 8px;
  background-color: var(--color-brand);
  color: #ffffff;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.aside-brand-text {
  display: flex;
  flex-direction: column;
}

.aside-brand-name {
  font-size: 1rem;
  font-weight: 800;
  color: var(--color-brand);
  line-height: 1.15;
}

.aside-brand-sub {
  font-size: 0.65rem;
  font-weight: 600;
  text-transform: uppercase;
  color: var(--color-text-muted);
}

.aside-close-btn {
  width: 32px;
  height: 32px;
  border-radius: 8px;
  background-color: #ffffff;
  border: 1px solid var(--color-brand-border);
  color: var(--color-text);
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all 0.15s ease;
}

.aside-close-btn:hover {
  background-color: #fee2e2;
  color: #dc2626;
  border-color: #fecaca;
}

/* Corpo da Navegação */
.aside-nav-body {
  margin-top: 1.25rem;
  display: flex;
  flex-direction: column;
  flex-grow: 1;
}

.aside-section-tag {
  font-size: 0.6875rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: #94a3b8;
  padding: 0.5rem 0.75rem 0.25rem 0.75rem;
}

.aside-section-tag.mt-section {
  margin-top: 1rem;
}

.aside-links-group {
  display: flex;
  flex-direction: column;
  gap: 0.3rem;
}

.aside-nav-item {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  padding: 0.65rem 0.85rem;
  border-radius: 0.75rem;
  color: #334155;
  font-size: 0.875rem;
  font-weight: 600;
  text-decoration: none;
  transition: all 0.15s ease;
}

.aside-nav-icon {
  color: #64748b;
  flex-shrink: 0;
  transition: color 0.15s ease;
}

.aside-nav-label {
  flex-grow: 1;
}

.aside-nav-item:hover {
  background-color: #f8fafc;
  color: var(--color-brand);
}

.aside-nav-item:hover .aside-nav-icon {
  color: var(--color-brand);
}

.aside-nav-item.active {
  background-color: var(--color-brand-subtle);
  color: var(--color-brand);
  font-weight: 700;
}

.aside-nav-item.active .aside-nav-icon {
  color: var(--color-brand);
}

.aside-active-dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background-color: var(--color-brand);
  flex-shrink: 0;
}

.aside-demo-badge {
  font-size: 0.6875rem;
  font-weight: 700;
  text-transform: uppercase;
  background-color: rgba(14, 165, 233, 0.12);
  color: #0284c7;
  padding: 0.15rem 0.5rem;
  border-radius: 9999px;
}

.aside-pdf-badge {
  font-size: 0.6875rem;
  font-weight: 700;
  text-transform: uppercase;
  background-color: rgba(245, 158, 11, 0.15);
  color: #d97706;
  padding: 0.15rem 0.5rem;
  border-radius: 9999px;
}

/* Rodapé do Aside */
.aside-footer-card {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
  padding: 0.85rem;
  border-radius: 1rem;
  background-color: #f8fafc;
  border: 1px solid #e2e8f0;
  margin-top: 1rem;
}

.aside-footer-profile {
  display: flex;
  align-items: center;
  gap: 0.65rem;
}

.aside-avatar-circle {
  width: 32px;
  height: 32px;
  border-radius: 8px;
  background-color: #ffffff;
  border: 1px solid #cbd5e1;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
  flex-shrink: 0;
}

.aside-avatar-img {
  width: 24px;
  height: 24px;
  object-fit: contain;
}

.aside-profile-info {
  display: flex;
  flex-direction: column;
}

.aside-profile-name {
  font-size: 0.8125rem;
  font-weight: 700;
  color: #0f172a;
  line-height: 1.2;
}

.aside-profile-sub {
  font-size: 0.6875rem;
  color: #64748b;
}

.aside-cta-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  padding: 0.65rem 1rem;
  border-radius: 9999px;
  background-color: var(--color-brand);
  color: #ffffff;
  font-size: 0.8125rem;
  font-weight: 700;
  text-decoration: none;
  box-shadow: 0 4px 12px rgba(76, 29, 149, 0.2);
  transition: all 0.15s ease;
}

.aside-cta-btn:hover {
  background-color: var(--color-brand-dark);
}
</style>
