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
  window.addEventListener('scroll', handleScroll, { passive: true })
  window.addEventListener('keydown', handleKeydown)
  handleScroll()
})

onUnmounted(() => {
  window.removeEventListener('scroll', handleScroll)
  window.removeEventListener('keydown', handleKeydown)
  document.body.style.overflow = ''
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
    <!-- Barra Superior Institucional -->
    <div class="top-bar">
      <div class="container top-bar-inner">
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
                <span>{{ link.label }}</span>
              </RouterLink>
            </li>
          </ul>
        </nav>

        <!-- Ações do Cabeçalho: Botão Pílula Quero ser Voluntário -->
        <div class="header-actions">
          <RouterLink to="/participar" class="header-pill-cta">
            <span>Quero ser Voluntário</span>
            <ArrowRight :size="15" aria-hidden="true" />
          </RouterLink>

          <!-- Botão Menu Móvel (Hamburger) -->
          <button
            type="button"
            class="mobile-toggle"
            :aria-expanded="isMobileMenuOpen"
            aria-label="Menu de navegação lateral"
            @click="toggleMobileMenu"
          >
            <Menu :size="22" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>

    <!-- Backdrop do Menu Lateral com Blur Suave -->
    <Transition name="fade-backdrop">
      <div
        v-if="isMobileMenuOpen"
        class="aside-backdrop"
        @click="closeMobileMenu"
        aria-hidden="true"
      ></div>
    </Transition>

    <!-- ASIDE DRAWER: Desliza da direita para a esquerda -->
    <aside
      class="aside-drawer"
      :class="{ 'is-open': isMobileMenuOpen }"
      aria-label="Menu de Navegação Lateral"
      :aria-hidden="!isMobileMenuOpen"
    >
      <!-- Topo do Aside: Logos & Botão Fechar -->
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
          <span>Quero ser Voluntário</span>
          <ArrowRight :size="15" aria-hidden="true" />
        </RouterLink>
      </div>
    </aside>
  </header>
</template>

<style scoped>
.site-header {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  width: 100%;
  z-index: 1000;
  transition: background-color 0.35s cubic-bezier(0.16, 1, 0.3, 1),
              box-shadow 0.35s cubic-bezier(0.16, 1, 0.3, 1),
              border-color 0.35s cubic-bezier(0.16, 1, 0.3, 1);
}

.site-header :deep(.container),
.top-bar-inner,
.main-bar-inner {
  max-width: 1260px;
}

/* ==========================================================================
   Modo 1: Header Flutuante Transparente (Clean & Sem ruído visual)
   ========================================================================== */
.site-header.is-transparent {
  background-color: transparent;
  border-bottom: 1px solid rgba(255, 255, 255, 0.12);
  box-shadow: none;
}

.site-header.is-transparent .top-bar {
  background-color: transparent;
  border-bottom: 1px solid rgba(255, 255, 255, 0.1);
}

.site-header.is-transparent .top-bar-text {
  color: rgba(255, 255, 255, 0.85);
  text-shadow: 0 1px 3px rgba(0, 0, 0, 0.6);
}

.site-header.is-transparent .top-bar-text em {
  color: #fde047;
  font-weight: 600;
}

.site-header.is-transparent .top-bar-demo-link {
  color: #ffffff;
  background-color: rgba(255, 255, 255, 0.12);
  padding: 0.22rem 0.75rem;
  border-radius: 9999px;
  border: 1px solid rgba(255, 255, 255, 0.25);
  backdrop-filter: blur(6px);
  -webkit-backdrop-filter: blur(6px);
}

.site-header.is-transparent .top-bar-demo-link:hover {
  background-color: rgba(255, 255, 255, 0.25);
  border-color: #ffffff;
}

.site-header.is-transparent .main-bar {
  background-color: transparent;
}

.site-header.is-transparent .brand-name {
  color: #ffffff;
  text-shadow: 0 2px 10px rgba(0, 0, 0, 0.65);
}

.site-header.is-transparent .brand-subtitle {
  color: rgba(255, 255, 255, 0.85);
  text-shadow: 0 1px 4px rgba(0, 0, 0, 0.5);
}

.site-header.is-transparent .gjs-name {
  color: #ffffff;
  text-shadow: 0 2px 10px rgba(0, 0, 0, 0.65);
}

.site-header.is-transparent .gjs-sub {
  color: rgba(255, 255, 255, 0.88);
  text-shadow: 0 1px 4px rgba(0, 0, 0, 0.5);
}

.site-header.is-transparent .divider-plus {
  color: rgba(255, 255, 255, 0.45);
}

.site-header.is-transparent .logo-box-entrenos {
  background-color: rgba(255, 255, 255, 0.18);
  backdrop-filter: blur(8px);
  -webkit-backdrop-filter: blur(8px);
  border: 1px solid rgba(255, 255, 255, 0.35);
  color: #ffffff;
}

.site-header.is-transparent .logo-box-gjs {
  background-color: rgba(255, 255, 255, 0.95);
  border-color: rgba(255, 255, 255, 0.4);
}

.site-header.is-transparent .nav-item {
  color: rgba(255, 255, 255, 0.92) !important;
  background-color: transparent !important;
  font-weight: 600;
  text-shadow: 0 1px 4px rgba(0, 0, 0, 0.65);
  position: relative;
  padding: 0.5rem 0.25rem;
}

.site-header.is-transparent .nav-item:hover {
  color: #ffffff !important;
}

.site-header.is-transparent .nav-item.active {
  color: #ffffff !important;
  font-weight: 700;
}

.site-header.is-transparent .nav-item.active::after {
  content: '';
  position: absolute;
  bottom: -4px;
  left: 0.25rem;
  right: 0.25rem;
  height: 2px;
  background-color: #ffffff;
  border-radius: 2px;
  box-shadow: 0 1px 4px rgba(0, 0, 0, 0.4);
}

.site-header.is-transparent .header-pill-cta {
  background-color: #ffffff;
  color: #0f172a;
  border: 1px solid rgba(255, 255, 255, 0.6);
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.3);
}

.site-header.is-transparent .header-pill-cta:hover {
  background-color: #f8fafc;
  color: #4c1d95;
  transform: translateY(-2px);
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.4);
}

.site-header.is-transparent .mobile-toggle {
  background-color: rgba(255, 255, 255, 0.15);
  color: #ffffff;
  border-color: rgba(255, 255, 255, 0.35);
}

/* ==========================================================================
   Modo 2: Header com Background (Ao fazer scrolldown ou páginas internas)
   ========================================================================== */
.site-header.is-scrolled {
  background-color: rgba(255, 255, 255, 0.96);
  backdrop-filter: blur(14px);
  -webkit-backdrop-filter: blur(14px);
  border-bottom: 1px solid var(--color-border);
  box-shadow: 0 4px 20px -2px rgba(15, 23, 42, 0.08);
}

.site-header.is-scrolled .top-bar {
  background-color: var(--color-brand-dark);
}

.site-header.is-scrolled .main-bar {
  background-color: transparent;
}

.site-header.is-scrolled .header-pill-cta {
  background-color: var(--color-brand);
  color: #ffffff;
}

.site-header.is-scrolled .header-pill-cta:hover {
  background-color: var(--color-brand-dark);
}

/* ==========================================================================
   Top Bar Institucional
   ========================================================================== */
.top-bar {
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
  transition: all 0.2s ease;
}

.top-bar-demo-link:hover {
  color: #ffffff;
}

/* ==========================================================================
   Main Bar
   ========================================================================== */
.main-bar {
  transition: background-color 0.3s ease;
}

.main-bar-inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  min-height: 4.25rem;
  gap: 1rem;
}

@media (min-width: 768px) {
  .main-bar-inner {
    min-height: 4.65rem;
    gap: 1.5rem;
  }
}

/* Junção dos dois Logótipos */
.logos-lockup {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  text-decoration: none;
  color: inherit;
  flex-shrink: 0;
  white-space: nowrap;
}

.brand-item {
  display: flex;
  align-items: center;
  gap: 0.55rem;
}

.logo-box-entrenos {
  width: 36px;
  height: 36px;
  border-radius: var(--radius-md);
  background-color: var(--color-brand);
  color: #ffffff;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  transition: all 0.3s ease;
}

.brand-titles {
  display: flex;
  flex-direction: column;
}

.brand-name {
  font-family: var(--font-sans);
  font-size: 1.25rem;
  font-weight: 800;
  color: var(--color-brand);
  line-height: 1.05;
  letter-spacing: -0.03em;
  white-space: nowrap;
  transition: color 0.3s ease;
}

.brand-subtitle {
  display: none;
  font-size: 0.6875rem;
  color: var(--color-text-muted);
  font-weight: 600;
  margin-top: 0.15rem;
  white-space: nowrap;
  transition: color 0.3s ease;
}

@media (min-width: 768px) {
  .brand-subtitle {
    display: block;
  }
}

.logos-divider {
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 0 0.1rem;
}

.divider-plus {
  font-size: 0.95rem;
  font-weight: 600;
  color: var(--color-brand-border);
  line-height: 1;
  transition: color 0.3s ease;
}

.brand-gjs {
  display: flex;
}

.logo-box-gjs {
  width: 36px;
  height: 36px;
  border-radius: var(--radius-md);
  background-color: #ffffff;
  border: 1px solid var(--color-border);
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
  flex-shrink: 0;
  transition: all 0.3s ease;
}

.gjs-logo-img {
  width: 30px;
  height: 30px;
  object-fit: contain;
}

.gjs-titles {
  display: flex;
  flex-direction: column;
}

.gjs-name {
  font-family: var(--font-sans);
  font-size: 0.8125rem;
  font-weight: 700;
  color: var(--color-text);
  line-height: 1.05;
  white-space: nowrap;
  transition: color 0.3s ease;
}

@media (min-width: 640px) {
  .gjs-name {
    font-size: 0.875rem;
  }
}

.gjs-sub {
  font-size: 0.6875rem;
  color: var(--color-brand);
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  margin-top: 0.15rem;
  white-space: nowrap;
  transition: color 0.3s ease;
}

/* Navegação Desktop */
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
  color: var(--color-text-muted);
  text-decoration: none;
  transition: all 0.2s cubic-bezier(0.16, 1, 0.3, 1);
  white-space: nowrap;
}

.site-header.is-scrolled .nav-item:hover {
  color: var(--color-brand);
}

.site-header.is-scrolled .nav-item.active {
  color: var(--color-brand);
  font-weight: 700;
  position: relative;
}

.site-header.is-scrolled .nav-item.active::after {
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
  padding: 0.65rem 1.45rem;
  border-radius: 9999px;
  text-decoration: none;
  white-space: nowrap;
  transition: all 0.25s cubic-bezier(0.16, 1, 0.3, 1);
}

@media (min-width: 640px) {
  .header-pill-cta {
    display: inline-flex;
  }
}

/* Botão Menu Móvel */
.mobile-toggle {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 42px;
  height: 42px;
  background-color: rgba(255, 255, 255, 0.9);
  color: var(--color-text);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  cursor: pointer;
  padding: 0;
  transition: all 0.2s cubic-bezier(0.16, 1, 0.3, 1);
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.05);
}

.mobile-toggle:hover {
  transform: scale(1.04);
  color: var(--color-brand);
  border-color: var(--color-brand-border);
}

@media (min-width: 1024px) {
  .mobile-toggle {
    display: none;
  }
}

/* ==========================================================================
   ASIDE DRAWER: Animação fluida da Direita para a Esquerda
   ========================================================================== */
.aside-backdrop {
  position: fixed;
  inset: 0;
  width: 100vw;
  height: 100vh;
  background-color: rgba(15, 23, 42, 0.55);
  backdrop-filter: blur(8px);
  -webkit-backdrop-filter: blur(8px);
  z-index: 10000;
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
  height: 100vh;
  height: 100dvh;
  width: 295px;
  max-width: 88vw;
  background-color: #ffffff;
  z-index: 10001;
  display: flex;
  flex-direction: column;
  padding: 0.85rem;
  gap: 0.75rem;
  box-shadow: -10px 0 35px -5px rgba(15, 23, 42, 0.2);
  transform: translateX(100%);
  visibility: hidden;
  pointer-events: none;
  transition: transform 0.28s cubic-bezier(0.16, 1, 0.3, 1),
              visibility 0.28s ease;
  overflow-y: auto;
  border-left: 1px solid var(--color-border);
}

.aside-drawer.is-open {
  transform: translateX(0);
  visibility: visible;
  pointer-events: auto;
}

/* Topo do Aside */
.aside-top-card {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0.75rem 0.85rem;
  background-color: var(--color-bg);
  border: 1px solid var(--color-border);
  border-radius: 1rem;
}

.aside-brand-lockup {
  display: flex;
  align-items: center;
  gap: 0.65rem;
}

.aside-logo-box {
  width: 32px;
  height: 32px;
  border-radius: var(--radius-sm);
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
  font-family: var(--font-sans);
  font-size: 1.05rem;
  font-weight: 800;
  color: var(--color-brand);
  line-height: 1.1;
  letter-spacing: -0.02em;
}

.aside-brand-sub {
  font-size: 0.65rem;
  color: var(--color-text-muted);
  font-weight: 600;
}

.aside-close-btn {
  width: 32px;
  height: 32px;
  border-radius: 50%;
  border: 1px solid var(--color-border);
  background-color: #ffffff;
  color: var(--color-text-muted);
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all 0.15s ease;
}

.aside-close-btn:hover {
  background-color: #f1f5f9;
  color: #0f172a;
  transform: scale(1.05);
}

/* Navegação do Aside */
.aside-nav-body {
  flex: 1;
  display: flex;
  flex-direction: column;
  padding: 0.25rem 0.15rem;
}

.aside-section-tag {
  font-size: 0.6875rem;
  text-transform: uppercase;
  letter-spacing: 0.12em;
  font-weight: 700;
  color: var(--color-text-muted);
  padding: 0.5rem 0.65rem 0.35rem 0.65rem;
}

.mt-section {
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
  font-size: 0.875rem;
  font-weight: 600;
  color: #334155;
  text-decoration: none;
  transition: all 0.15s ease;
  position: relative;
}

.aside-nav-icon {
  color: #64748b;
  flex-shrink: 0;
  transition: color 0.15s ease;
}

.aside-nav-label {
  flex: 1;
}

.aside-nav-item:hover {
  background-color: var(--color-bg);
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

/* Rodapé do Aside */
.aside-footer-card {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
  padding: 0.85rem;
  background-color: var(--color-bg);
  border: 1px solid var(--color-border);
  border-radius: 1rem;
}

.aside-footer-profile {
  display: flex;
  align-items: center;
  gap: 0.65rem;
}

.aside-avatar-circle {
  width: 34px;
  height: 34px;
  border-radius: 50%;
  background-color: #ffffff;
  border: 1px solid var(--color-border);
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
  flex-shrink: 0;
}

.aside-avatar-img {
  width: 26px;
  height: 26px;
  object-fit: contain;
}

.aside-profile-info {
  display: flex;
  flex-direction: column;
  min-width: 0;
}

.aside-profile-name {
  font-size: 0.8125rem;
  font-weight: 700;
  color: var(--color-text);
  line-height: 1.2;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.aside-profile-sub {
  font-size: 0.6875rem;
  color: var(--color-text-muted);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.aside-cta-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  width: 100%;
  padding: 0.65rem 1rem;
  border-radius: 9999px;
  background-color: var(--color-brand);
  color: #ffffff;
  font-size: 0.875rem;
  font-weight: 700;
  text-decoration: none;
  box-shadow: 0 4px 12px rgba(76, 29, 149, 0.25);
  transition: all 0.2s cubic-bezier(0.16, 1, 0.3, 1);
}

.aside-cta-btn:hover {
  background-color: var(--color-brand-dark);
  transform: translateY(-1px);
}
</style>
