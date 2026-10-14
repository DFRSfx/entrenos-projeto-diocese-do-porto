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
  LayoutDashboard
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

// Modo transparente flutuante apenas no topo da página inicial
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

const onKeyDown = (e: KeyboardEvent) => {
  if (e.key === 'Escape' && isMobileMenuOpen.value) {
    closeMobileMenu()
  }
}

watch(isMobileMenuOpen, (isOpen) => {
  if (typeof document !== 'undefined') {
    document.body.style.overflow = isOpen ? 'hidden' : ''
  }
})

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
  if (typeof document !== 'undefined') {
    document.body.style.overflow = ''
  }
})
</script>

<template>
  <header
    class="site-header"
    :class="{
      'is-transparent': isFloatingTransparent,
      'is-scrolled': isScrolled || route.path !== '/'
    }"
  >
    <!-- Top Bar Institucional -->
    <div class="top-bar">
      <div class="top-bar-inner">
        <p class="top-bar-text">
          <span class="desktop-text">
            Diocese do Porto · Paróquia de São Pedro de Sermonde · Concurso <em>«Atreve-te a Sonhar!»</em>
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
      <div class="main-bar-inner">
        <!-- Logótipos Harmonizados -->
        <RouterLink
          to="/"
          class="logos-lockup"
          @click="closeMobileMenu"
          title="Página Inicial — EntreNós e Grupo de Jovens de Sermonde"
        >
          <!-- Logo 1: EntreNós -->
          <div class="brand-item brand-entrenos">
            <div class="logo-box-entrenos" aria-hidden="true">
              <HeartHandshake :size="18" />
            </div>
            <div class="brand-titles">
              <span class="brand-name">EntreNós</span>
              <span class="brand-subtitle">Proximidade Intergeracional</span>
            </div>
          </div>

          <!-- Separador -->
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
                width="30"
                height="30"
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
                <span>{{ link.label }}</span>
              </RouterLink>
            </li>
          </ul>
        </nav>

        <!-- Ações do Cabeçalho -->
        <div class="header-actions">
          <RouterLink to="/participar" class="header-pill-cta">
            <HeartHandshake :size="16" aria-hidden="true" />
            <span>Quero ser Voluntário</span>
          </RouterLink>

          <!-- Botão Hamburger -->
          <button
            type="button"
            class="hamburger-btn"
            :class="{ 'is-active': isMobileMenuOpen }"
            :aria-expanded="isMobileMenuOpen"
            aria-label="Menu de navegação"
            @click="toggleMobileMenu"
          >
            <Menu v-if="!isMobileMenuOpen" :size="20" aria-hidden="true" />
            <X v-else :size="20" aria-hidden="true" />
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
      ></div>
    </Transition>

    <!-- Slide-Over Drawer Móvel -->
    <aside
      class="aside-drawer"
      :class="{ 'is-open': isMobileMenuOpen }"
      aria-label="Menu de Navegação Lateral"
      :aria-hidden="!isMobileMenuOpen"
    >
      <!-- Topo do Aside -->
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

      <!-- Links do Aside -->
      <nav class="aside-nav-body">
        <div class="aside-section-tag">Navegação Principal</div>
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

        <div class="aside-section-tag mt-section">Concurso & Demonstração</div>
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
        </div>
      </nav>

      <!-- Rodapé do Aside -->
      <div class="aside-footer-card">
        <div class="aside-footer-profile">
          <div class="aside-avatar-circle">
            <img
              :src="logoGjs"
              alt="Logótipo do Grupo de Jovens de Sermonde"
              class="aside-avatar-img"
              width="26"
              height="26"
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
          <span>Quero ser Voluntário</span>
          <ArrowRight :size="15" aria-hidden="true" />
        </RouterLink>
      </div>
    </aside>
  </header>
</template>

<style scoped>
/* ==========================================================================\
   Header Base — Fixo e Centralizado em Qualquer Resolução
   ========================================================================== */
.site-header {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  width: 100%;
  z-index: 1000;
  transition: background-color 0.3s cubic-bezier(0.16, 1, 0.3, 1),
              border-color 0.3s cubic-bezier(0.16, 1, 0.3, 1),
              box-shadow 0.3s cubic-bezier(0.16, 1, 0.3, 1);
}

.top-bar-inner,
.main-bar-inner {
  width: 100%;
  max-width: 1240px;
  margin-left: auto;
  margin-right: auto;
  padding-left: 1.5rem;
  padding-right: 1.5rem;
}

@media (min-width: 1024px) {
  .top-bar-inner,
  .main-bar-inner {
    padding-left: 2rem;
    padding-right: 2rem;
  }
}

/* ==========================================================================\
   Modo 1: Header Flutuante Transparente com Vidro Fosco Escuro (Home topo)
   Garante 100% de contraste sobre qualquer foto de fundo
   ========================================================================== */
.site-header.is-transparent {
  background-color: rgba(15, 23, 42, 0.42);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  border-bottom: 1px solid rgba(255, 255, 255, 0.12);
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.15);
}

.site-header.is-transparent .top-bar {
  background-color: rgba(0, 0, 0, 0.25);
  border-bottom: 1px solid rgba(255, 255, 255, 0.08);
}

.site-header.is-transparent .top-bar-text {
  color: rgba(255, 255, 255, 0.9);
}

.site-header.is-transparent .top-bar-text em {
  color: #fde047;
  font-style: italic;
}

.site-header.is-transparent .top-bar-demo-link {
  color: #ffffff;
  background-color: rgba(255, 255, 255, 0.14);
  border: 1px solid rgba(255, 255, 255, 0.25);
}

.site-header.is-transparent .top-bar-demo-link:hover {
  background-color: rgba(255, 255, 255, 0.25);
  border-color: #ffffff;
}

.site-header.is-transparent .brand-name {
  color: #ffffff;
  text-shadow: 0 1px 3px rgba(0, 0, 0, 0.5);
}

.site-header.is-transparent .brand-subtitle {
  color: rgba(255, 255, 255, 0.8);
}

.site-header.is-transparent .logo-box-entrenos {
  background-color: rgba(255, 255, 255, 0.18);
  border-color: rgba(255, 255, 255, 0.35);
  color: #ffffff;
}

.site-header.is-transparent .divider-plus {
  color: rgba(255, 255, 255, 0.45);
}

.site-header.is-transparent .gjs-name {
  color: #ffffff;
  text-shadow: 0 1px 3px rgba(0, 0, 0, 0.5);
}

.site-header.is-transparent .gjs-sub {
  color: #d8b4fe;
}

.site-header.is-transparent .nav-item {
  color: rgba(255, 255, 255, 0.9);
}

.site-header.is-transparent .nav-item:hover,
.site-header.is-transparent .nav-item.active {
  color: #ffffff;
}

.site-header.is-transparent .nav-item::after {
  background-color: #ffffff;
}

.site-header.is-transparent .header-pill-cta {
  background-color: #ffffff;
  color: #4c1d95;
  border-color: rgba(255, 255, 255, 0.8);
  box-shadow: 0 4px 14px rgba(0, 0, 0, 0.25);
}

.site-header.is-transparent .header-pill-cta:hover {
  background-color: #f8fafc;
  color: #3b0764;
}

.site-header.is-transparent .hamburger-btn {
  color: #ffffff;
  border-color: rgba(255, 255, 255, 0.3);
  background-color: rgba(255, 255, 255, 0.12);
}

/* ==========================================================================\
   Modo 2: Header Sólido Branco (Ao fazer scroll OU em páginas secundárias)
   ========================================================================== */
.site-header.is-scrolled {
  background-color: rgba(255, 255, 255, 0.98);
  backdrop-filter: blur(14px);
  -webkit-backdrop-filter: blur(14px);
  border-bottom: 1px solid #e2e8f0;
  box-shadow: 0 4px 20px -2px rgba(15, 23, 42, 0.08);
}

.site-header.is-scrolled .top-bar {
  background-color: #3b0764;
  border-bottom: 1px solid rgba(255, 255, 255, 0.08);
}

.site-header.is-scrolled .top-bar-text {
  color: #e9d5ff;
}

.site-header.is-scrolled .top-bar-demo-link {
  color: #e9d5ff;
  background-color: rgba(255, 255, 255, 0.1);
  border: 1px solid rgba(255, 255, 255, 0.2);
}

.site-header.is-scrolled .top-bar-demo-link:hover {
  color: #ffffff;
  background-color: rgba(255, 255, 255, 0.2);
}

.site-header.is-scrolled .brand-name {
  color: #4c1d95;
}

.site-header.is-scrolled .brand-subtitle {
  color: #64748b;
}

.site-header.is-scrolled .logo-box-entrenos {
  background-color: #4c1d95;
  border-color: #4c1d95;
  color: #ffffff;
}

.site-header.is-scrolled .divider-plus {
  color: #cbd5e1;
}

.site-header.is-scrolled .gjs-name {
  color: #0f172a;
}

.site-header.is-scrolled .gjs-sub {
  color: #4c1d95;
}

.site-header.is-scrolled .nav-item {
  color: #334155;
}

.site-header.is-scrolled .nav-item:hover,
.site-header.is-scrolled .nav-item.active {
  color: #4c1d95;
}

.site-header.is-scrolled .nav-item::after {
  background-color: #4c1d95;
}

.site-header.is-scrolled .header-pill-cta {
  background-color: #4c1d95;
  color: #ffffff;
  border-color: #4c1d95;
  box-shadow: 0 4px 12px rgba(76, 29, 149, 0.2);
}

.site-header.is-scrolled .header-pill-cta:hover {
  background-color: #3b0764;
  color: #ffffff;
}

.site-header.is-scrolled .hamburger-btn {
  color: #0f172a;
  border-color: #e2e8f0;
  background-color: #ffffff;
}

/* ==========================================================================\
   Top Bar
   ========================================================================== */
.top-bar {
  font-size: 0.8125rem;
  padding: 0.35rem 0;
  transition: background-color 0.3s ease;
}

.top-bar-inner {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 0.75rem;
}

.top-bar-text {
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
  padding: 0.2rem 0.65rem;
  border-radius: 9999px;
  font-size: 0.75rem;
  font-weight: 600;
  text-decoration: none;
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  transition: all 0.2s ease;
  white-space: nowrap;
}

/* ==========================================================================\
   Main Bar
   ========================================================================== */
.main-bar {
  padding: 0.65rem 0;
  transition: padding 0.2s ease;
}

.main-bar-inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1.5rem;
}

/* Logos Lockup */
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
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  border: 1px solid transparent;
  transition: all 0.2s ease;
}

.brand-titles {
  display: flex;
  flex-direction: column;
}

.brand-name {
  font-family: var(--font-sans);
  font-size: 1.15rem;
  font-weight: 800;
  letter-spacing: -0.02em;
  line-height: 1.15;
  transition: color 0.2s ease;
}

.brand-subtitle {
  font-size: 0.6875rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.04em;
  line-height: 1.15;
  transition: color 0.2s ease;
}

.logos-divider {
  display: flex;
  align-items: center;
  justify-content: center;
}

.divider-plus {
  font-size: 0.85rem;
  font-weight: 300;
  user-select: none;
  transition: color 0.2s ease;
}

.logo-box-gjs {
  width: 36px;
  height: 36px;
  border-radius: 10px;
  background-color: #ffffff;
  border: 1px solid rgba(255, 255, 255, 0.4);
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
  box-shadow: 0 1px 3px rgba(15, 23, 42, 0.08);
  flex-shrink: 0;
}

.gjs-logo-img {
  width: 28px;
  height: 28px;
  object-fit: contain;
}

.gjs-titles {
  display: flex;
  flex-direction: column;
}

.gjs-name {
  font-family: var(--font-sans);
  font-size: 0.875rem;
  font-weight: 700;
  line-height: 1.15;
  white-space: nowrap;
  transition: color 0.2s ease;
}

.gjs-sub {
  font-size: 0.6875rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.04em;
  line-height: 1.15;
  transition: color 0.2s ease;
}

@media (max-width: 639px) {
  .brand-subtitle,
  .gjs-sub {
    display: none;
  }
}

/* Desktop Nav — Links Sem Pílula, com Linha Animada da Esquerda para a Direita */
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
  gap: 0.25rem;
}

.nav-item {
  display: inline-flex;
  align-items: center;
  padding: 0.5rem 0.65rem;
  font-size: 0.875rem;
  font-weight: 600;
  text-decoration: none;
  background: transparent !important;
  box-shadow: none !important;
  border-radius: 0 !important;
  position: relative;
  transition: color 0.2s cubic-bezier(0.16, 1, 0.3, 1);
  white-space: nowrap;
}

/* Linha inferior animada da esquerda para a direita (zero pill / zero bubble) */
.nav-item::after {
  content: '';
  position: absolute;
  bottom: 0px;
  left: 0.65rem;
  right: 0.65rem;
  height: 2.5px;
  border-radius: 9999px;
  transform: scaleX(0);
  transform-origin: left;
  transition: transform 0.25s cubic-bezier(0.16, 1, 0.3, 1);
}

.nav-item:hover::after {
  transform: scaleX(1);
}

.nav-item.active {
  font-weight: 700;
}

.nav-item.active::after {
  transform: scaleX(1);
}

/* Header Actions */
.header-actions {
  display: flex;
  align-items: center;
  gap: 0.75rem;
}

.header-pill-cta {
  display: none;
  align-items: center;
  gap: 0.5rem;
  font-size: 0.875rem;
  font-weight: 700;
  padding: 0.55rem 1.15rem;
  border-radius: 9999px;
  text-decoration: none;
  border: 1px solid transparent;
  transition: all 0.2s cubic-bezier(0.16, 1, 0.3, 1);
  white-space: nowrap;
}

@media (min-width: 1024px) {
  .header-pill-cta {
    display: inline-flex;
  }
}

.hamburger-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 40px;
  height: 40px;
  border-radius: 10px;
  border: 1px solid transparent;
  background: transparent;
  cursor: pointer;
  transition: all 0.2s ease;
}

@media (min-width: 1024px) {
  .hamburger-btn {
    display: none;
  }
}

/* ==========================================================================\
   Slide-Over Drawer Móvel & Backdrop
   ========================================================================== */
.aside-backdrop {
  position: fixed;
  inset: 0;
  background-color: rgba(15, 23, 42, 0.6);
  backdrop-filter: blur(4px);
  -webkit-backdrop-filter: blur(4px);
  z-index: 1099;
}

.aside-drawer {
  position: fixed;
  top: 0;
  bottom: 0;
  right: 0;
  width: 100%;
  max-width: 340px;
  background-color: #ffffff;
  z-index: 1100;
  box-shadow: -4px 0 25px rgba(0, 0, 0, 0.15);
  display: flex;
  flex-direction: column;
  transform: translateX(100%);
  transition: transform 0.3s cubic-bezier(0.16, 1, 0.3, 1);
  will-change: transform;
}

.aside-drawer.is-open {
  transform: translateX(0);
}

.aside-top-card {
  padding: 1.25rem 1.5rem;
  display: flex;
  align-items: center;
  justify-content: space-between;
  border-bottom: 1px solid #f1f5f9;
}

.aside-brand-lockup {
  display: flex;
  align-items: center;
  gap: 0.6rem;
}

.aside-logo-box {
  width: 34px;
  height: 34px;
  border-radius: 8px;
  background-color: #4c1d95;
  color: #ffffff;
  display: flex;
  align-items: center;
  justify-content: center;
}

.aside-brand-name {
  font-family: var(--font-sans);
  font-size: 1.05rem;
  font-weight: 800;
  color: #4c1d95;
  display: block;
  line-height: 1.1;
}

.aside-brand-sub {
  font-size: 0.6875rem;
  color: #64748b;
  display: block;
}

.aside-close-btn {
  width: 32px;
  height: 32px;
  border-radius: 8px;
  border: 1px solid #e2e8f0;
  background-color: #f8fafc;
  color: #64748b;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all 0.15s ease;
}

.aside-close-btn:hover {
  background-color: #e2e8f0;
  color: #0f172a;
}

.aside-nav-body {
  flex: 1;
  padding: 1.5rem;
  overflow-y: auto;
}

.aside-section-tag {
  font-size: 0.6875rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  color: #94a3b8;
  margin-bottom: 0.75rem;
}

.aside-section-tag.mt-section {
  margin-top: 1.5rem;
}

.aside-links-group {
  display: flex;
  flex-direction: column;
  gap: 0.35rem;
}

.aside-nav-item {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  padding: 0.65rem 0.85rem;
  border-radius: 8px;
  color: #334155;
  text-decoration: none;
  font-size: 0.875rem;
  font-weight: 600;
  transition: all 0.15s ease;
}

.aside-nav-item:hover {
  background-color: #f5f3ff;
  color: #4c1d95;
}

.aside-nav-item.active {
  background-color: #f5f3ff;
  color: #4c1d95;
  font-weight: 700;
}

.aside-active-dot {
  width: 6px;
  height: 6px;
  border-radius: 9999px;
  background-color: #4c1d95;
  margin-left: auto;
}

.aside-nav-demo {
  color: #0f172a;
}

.aside-demo-badge {
  font-size: 0.625rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  background-color: #4c1d95;
  color: #ffffff;
  padding: 0.15rem 0.45rem;
  border-radius: 4px;
  margin-left: auto;
}

.aside-footer-card {
  padding: 1.25rem 1.5rem;
  border-top: 1px solid #f1f5f9;
  background-color: #fafafa;
  display: flex;
  flex-direction: column;
  gap: 1rem;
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
  border: 1px solid #e2e8f0;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
}

.aside-profile-name {
  font-size: 0.8125rem;
  font-weight: 700;
  color: #0f172a;
  line-height: 1.1;
}

.aside-profile-sub {
  font-size: 0.6875rem;
  color: #64748b;
  line-height: 1.1;
}

.aside-cta-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  background-color: #4c1d95;
  color: #ffffff;
  font-size: 0.875rem;
  font-weight: 700;
  padding: 0.65rem 1rem;
  border-radius: 8px;
  text-decoration: none;
  transition: background-color 0.2s ease;
}

.aside-cta-btn:hover {
  background-color: #3b0764;
}

/* Animação Fade Backdrop */
.fade-backdrop-enter-active,
.fade-backdrop-leave-active {
  transition: opacity 0.25s ease;
}

.fade-backdrop-enter-from,
.fade-backdrop-leave-to {
  opacity: 0;
}
</style>
