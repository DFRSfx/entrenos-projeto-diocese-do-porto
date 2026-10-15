<script setup lang="ts">
import { ref, onMounted, onUnmounted, computed, watch } from 'vue'
import { RouterLink, useRoute } from 'vue-router'
import {
  HeartHandshake,
  Menu,
  X,
  ArrowRight,
  ShieldCheck,
  Target,
  Users,
  Compass,
  LayoutDashboard
} from 'lucide-vue-next'
import logoGjs from '@/assets/grupodejovens.png'

const route = useRoute()
const isScrolled = ref(false)
const isMobileMenuOpen = ref(false)

const navLinks = [
  { label: 'Como Funciona', to: '/como-funciona', icon: Compass },
  { label: 'Segurança', to: '/seguranca', icon: ShieldCheck },
  { label: 'Metas & Impacto', to: '/impacto', icon: Target },
  { label: 'Voluntariado', to: '/participar', icon: Users },
  { label: 'Sobre o Projeto', to: '/sobre', icon: HeartHandshake }
]

const isFloatingTransparent = computed(() => {
  return route.path === '/' && !isScrolled.value
})

const handleScroll = () => {
  isScrolled.value = window.scrollY > 20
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
    role="banner"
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
        <RouterLink
          to="/demo"
          class="top-bar-demo-link"
          aria-label="Ir para a área de demonstração do projeto-piloto"
        >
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
          aria-label="EntreNós — Voltar à página inicial"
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
                :aria-current="route.path === link.to ? 'page' : undefined"
              >
                <span>{{ link.label }}</span>
              </RouterLink>
            </li>
          </ul>
        </nav>

        <!-- Ações do Cabeçalho -->
        <div class="header-actions">
          <RouterLink to="/participar#inscricao" class="header-pill-cta">
            <HeartHandshake :size="16" aria-hidden="true" />
            <span>Quero ser Voluntário</span>
          </RouterLink>

          <!-- Botão Hamburger -->
          <button
            type="button"
            class="hamburger-btn"
            :class="{ 'is-active': isMobileMenuOpen }"
            :aria-expanded="isMobileMenuOpen"
            :aria-label="isMobileMenuOpen ? 'Fechar menu de navegação' : 'Abrir menu de navegação'"
            aria-controls="mobile-nav-drawer"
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
      id="mobile-nav-drawer"
      role="dialog"
      aria-modal="true"
      class="aside-drawer"
      :class="{ 'is-open': isMobileMenuOpen }"
      aria-label="Menu de Navegação Móvel"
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
      <nav class="aside-nav-body" aria-label="Navegação móvel principal">
        <div class="aside-section-tag">Navegação Principal</div>
        <div class="aside-links-group">
          <RouterLink
            v-for="link in navLinks"
            :key="link.to"
            :to="link.to"
            class="aside-nav-item"
            :class="{ active: route.path === link.to }"
            :aria-current="route.path === link.to ? 'page' : undefined"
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
            :aria-current="route.path === '/demo' ? 'page' : undefined"
            @click="closeMobileMenu"
          >
            <LayoutDashboard :size="17" class="aside-nav-icon" aria-hidden="true" />
            <span class="aside-nav-label">Área de Demonstração</span>
            <span class="aside-demo-badge">Piloto</span>
          </RouterLink>
        </div>
      </nav>

      <!-- Rodapé do Aside com Identificação Institucional -->
      <div class="aside-footer-card">
        <div class="aside-meta-identity">
          <div class="aside-avatar-wrap">
            <img
              :src="logoGjs"
              alt="Logótipo Grupo de Jovens de Sermonde"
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
          to="/participar#inscricao"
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
              box-shadow 0.3s cubic-bezier(0.16, 1, 0.3, 1),
              border-color 0.3s cubic-bezier(0.16, 1, 0.3, 1);
}

.site-header.is-transparent {
  background-color: rgba(11, 7, 19, 0.75);
  backdrop-filter: blur(14px);
  -webkit-backdrop-filter: blur(14px);
  border-bottom: 1px solid rgba(255, 255, 255, 0.08);
}

.site-header.is-scrolled {
  background-color: rgba(255, 255, 255, 0.94);
  backdrop-filter: blur(16px);
  -webkit-backdrop-filter: blur(16px);
  border-bottom: 1px solid rgba(0, 0, 0, 0.08);
  box-shadow: 0 4px 20px -2px rgba(0, 0, 0, 0.05);
}

/* ==========================================================================\
   1. Top Bar Institucional
   ========================================================================== */
.top-bar {
  width: 100%;
  font-size: 0.75rem;
  letter-spacing: 0.02em;
  border-bottom: 1px solid rgba(255, 255, 255, 0.08);
  transition: all 0.3s ease;
}

.is-transparent .top-bar {
  background-color: rgba(0, 0, 0, 0.35);
  color: rgba(255, 255, 255, 0.85);
}

.is-scrolled .top-bar {
  background-color: #4c1d95;
  color: #ffffff;
  border-bottom-color: rgba(255, 255, 255, 0.12);
}

.top-bar-inner {
  max-width: 1240px;
  margin: 0 auto;
  padding: 0.4rem 1.5rem;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
}

@media (min-width: 1024px) {
  .top-bar-inner {
    padding-left: 2rem;
    padding-right: 2rem;
  }
}

.top-bar-text {
  margin: 0;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  font-weight: 500;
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
  font-weight: 700;
  text-decoration: none;
  color: inherit;
  opacity: 0.9;
  transition: opacity 0.2s ease, transform 0.2s ease;
  white-space: nowrap;
}

.top-bar-demo-link:hover {
  opacity: 1;
  transform: translateX(2px);
}

/* ==========================================================================\
   2. Main Bar
   ========================================================================== */
.main-bar {
  width: 100%;
}

.main-bar-inner {
  max-width: 1240px;
  margin: 0 auto;
  padding: 0.75rem 1.5rem;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1.5rem;
}

@media (min-width: 1024px) {
  .main-bar-inner {
    padding-left: 2rem;
    padding-right: 2rem;
  }
}

/* Logótipos Lockup */
.logos-lockup {
  display: flex;
  align-items: center;
  gap: 0.85rem;
  text-decoration: none;
  color: inherit;
  outline: none;
}

.brand-item {
  display: flex;
  align-items: center;
  gap: 0.65rem;
}

.logo-box-entrenos {
  width: 34px;
  height: 34px;
  border-radius: 9px;
  background: linear-gradient(135deg, #6d28d9 0%, #4c1d95 100%);
  color: #ffffff;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 4px 10px rgba(109, 40, 217, 0.3);
}

.brand-titles {
  display: flex;
  flex-direction: column;
}

.brand-name {
  font-family: var(--font-sans);
  font-size: 1.05rem;
  font-weight: 800;
  letter-spacing: -0.025em;
  line-height: 1.1;
  transition: color 0.3s ease;
}

.is-transparent .brand-name {
  color: #ffffff;
}

.is-scrolled .brand-name {
  color: #0f172a;
}

.brand-subtitle {
  font-size: 0.65rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  line-height: 1.2;
  transition: color 0.3s ease;
}

.is-transparent .brand-subtitle {
  color: rgba(255, 255, 255, 0.7);
}

.is-scrolled .brand-subtitle {
  color: #64748b;
}

/* Divisor Visual Suave entre Logos */
.logos-divider {
  display: flex;
  align-items: center;
  justify-content: center;
  transition: color 0.3s ease;
}

.divider-plus {
  font-size: 0.85rem;
  font-weight: 400;
  opacity: 0.45;
}

.is-transparent .divider-plus {
  color: #ffffff;
}

.is-scrolled .divider-plus {
  color: #94a3b8;
}

/* Logo GJS */
.logo-box-gjs {
  width: 32px;
  height: 32px;
  border-radius: 50%;
  background-color: #ffffff;
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.1);
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
  padding: 2px;
}

.gjs-logo-img {
  width: 100%;
  height: 100%;
  object-fit: contain;
}

.gjs-titles {
  display: none;
}

@media (min-width: 640px) {
  .gjs-titles {
    display: flex;
  }
}

.gjs-name {
  font-family: var(--font-sans);
  font-size: 0.825rem;
  font-weight: 700;
  line-height: 1.15;
  transition: color 0.3s ease;
}

.is-transparent .gjs-name {
  color: #ffffff;
}

.is-scrolled .gjs-name {
  color: #1e293b;
}

.gjs-sub {
  font-size: 0.65rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  transition: color 0.3s ease;
}

.is-transparent .gjs-sub {
  color: rgba(255, 255, 255, 0.65);
}

.is-scrolled .gjs-sub {
  color: #64748b;
}

/* ==========================================================================\
   3. Desktop Nav
   ========================================================================== */
.desktop-nav {
  display: none;
}

@media (min-width: 960px) {
  .desktop-nav {
    display: block;
  }
}

.nav-menu {
  display: flex;
  align-items: center;
  gap: 0.35rem;
  list-style: none;
  margin: 0;
  padding: 0;
}

.nav-item {
  position: relative;
  display: inline-flex;
  align-items: center;
  padding: 0.5rem 0.85rem;
  border-radius: 9999px;
  font-family: var(--font-sans);
  font-size: 0.875rem;
  font-weight: 600;
  text-decoration: none;
  transition: all 0.2s cubic-bezier(0.16, 1, 0.3, 1);
}

.is-transparent .nav-item {
  color: rgba(255, 255, 255, 0.85);
}

.is-transparent .nav-item:hover {
  color: #ffffff;
  background-color: rgba(255, 255, 255, 0.12);
}

.is-transparent .nav-item.active {
  color: #ffffff;
  background-color: rgba(255, 255, 255, 0.18);
}

.is-scrolled .nav-item {
  color: #334155;
}

.is-scrolled .nav-item:hover {
  color: #4c1d95;
  background-color: #f5f3ff;
}

.is-scrolled .nav-item.active {
  color: #4c1d95;
  background-color: #ede9fe;
  font-weight: 700;
}

/* ==========================================================================\
   4. Header Actions
   ========================================================================== */
.header-actions {
  display: flex;
  align-items: center;
  gap: 0.75rem;
}

.header-pill-cta {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.55rem 1.15rem;
  border-radius: 9999px;
  font-family: var(--font-sans);
  font-size: 0.85rem;
  font-weight: 700;
  text-decoration: none;
  transition: all 0.25s cubic-bezier(0.16, 1, 0.3, 1);
  box-shadow: 0 4px 12px rgba(76, 29, 149, 0.2);
}

.is-transparent .header-pill-cta {
  background-color: #ffffff;
  color: #4c1d95;
}

.is-transparent .header-pill-cta:hover {
  background-color: #f5f3ff;
  transform: translateY(-1px);
}

.is-scrolled .header-pill-cta {
  background: linear-gradient(135deg, #6d28d9 0%, #4c1d95 100%);
  color: #ffffff;
}

.is-scrolled .header-pill-cta:hover {
  background: linear-gradient(135deg, #5b21b6 0%, #3b0764 100%);
  transform: translateY(-1px);
  box-shadow: 0 6px 16px rgba(76, 29, 149, 0.35);
}

/* Botão Hamburger */
.hamburger-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 40px;
  height: 40px;
  border-radius: 10px;
  border: none;
  background: transparent;
  cursor: pointer;
  padding: 0;
  transition: all 0.2s ease;
}

@media (min-width: 960px) {
  .hamburger-btn {
    display: none;
  }
}

.is-transparent .hamburger-btn {
  color: #ffffff;
  background-color: rgba(255, 255, 255, 0.1);
}

.is-scrolled .hamburger-btn {
  color: #0f172a;
  background-color: #f1f5f9;
}

/* ==========================================================================\
   5. Mobile Drawer
   ========================================================================== */
.aside-backdrop {
  position: fixed;
  inset: 0;
  background-color: rgba(15, 23, 42, 0.6);
  backdrop-filter: blur(4px);
  z-index: 1040;
}

.aside-drawer {
  position: fixed;
  top: 0;
  right: 0;
  bottom: 0;
  width: 100%;
  max-width: 340px;
  background-color: #ffffff;
  z-index: 1050;
  display: flex;
  flex-direction: column;
  box-shadow: -8px 0 30px rgba(0, 0, 0, 0.2);
  transform: translateX(100%);
  transition: transform 0.35s cubic-bezier(0.16, 1, 0.3, 1);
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
  gap: 0.75rem;
}

.aside-logo-box {
  width: 34px;
  height: 34px;
  border-radius: 8px;
  background: #4c1d95;
  color: #ffffff;
  display: flex;
  align-items: center;
  justify-content: center;
}

.aside-brand-text {
  display: flex;
  flex-direction: column;
}

.aside-brand-name {
  font-size: 1rem;
  font-weight: 800;
  color: #0f172a;
  line-height: 1.15;
}

.aside-brand-sub {
  font-size: 0.675rem;
  color: #64748b;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  font-weight: 600;
}

.aside-close-btn {
  width: 36px;
  height: 36px;
  border-radius: 8px;
  border: 1px solid #e2e8f0;
  background-color: #f8fafc;
  color: #475569;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
}

.aside-nav-body {
  flex: 1;
  padding: 1.5rem;
  overflow-y: auto;
  display: flex;
  flex-direction: column;
  gap: 0.4rem;
}

.aside-section-tag {
  font-family: var(--font-mono, monospace);
  font-size: 0.675rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: #94a3b8;
  margin-bottom: 0.5rem;
}

.mt-section {
  margin-top: 1.5rem;
}

.aside-links-group {
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
}

.aside-nav-item {
  display: flex;
  align-items: center;
  gap: 0.85rem;
  padding: 0.75rem 0.95rem;
  border-radius: 10px;
  font-size: 0.925rem;
  font-weight: 600;
  color: #334155;
  text-decoration: none;
  transition: all 0.2s ease;
}

.aside-nav-item:hover {
  background-color: #f8fafc;
  color: #4c1d95;
}

.aside-nav-item.active {
  background-color: #f5f3ff;
  color: #4c1d95;
  font-weight: 700;
}

.aside-nav-icon {
  color: #64748b;
}

.aside-nav-item.active .aside-nav-icon {
  color: #6d28d9;
}

.aside-active-dot {
  margin-left: auto;
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background-color: #6d28d9;
}

.aside-demo-badge {
  margin-left: auto;
  font-size: 0.65rem;
  font-weight: 700;
  font-family: var(--font-mono, monospace);
  text-transform: uppercase;
  background-color: #ede9fe;
  color: #5b21b6;
  padding: 0.15rem 0.45rem;
  border-radius: 4px;
}

.aside-footer-card {
  padding: 1.25rem 1.5rem;
  border-top: 1px solid #f1f5f9;
  background-color: #fafafa;
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.aside-meta-identity {
  display: flex;
  align-items: center;
  gap: 0.75rem;
}

.aside-avatar-wrap {
  width: 32px;
  height: 32px;
  border-radius: 50%;
  background-color: #ffffff;
  border: 1px solid #e2e8f0;
  display: flex;
  align-items: center;
  justify-content: center;
}

.aside-profile-info {
  display: flex;
  flex-direction: column;
}

.aside-profile-name {
  font-size: 0.8125rem;
  font-weight: 700;
  color: #0f172a;
}

.aside-profile-sub {
  font-size: 0.675rem;
  color: #64748b;
}

.aside-cta-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  padding: 0.75rem 1rem;
  border-radius: 10px;
  background-color: #4c1d95;
  color: #ffffff;
  font-size: 0.875rem;
  font-weight: 700;
  text-decoration: none;
  box-shadow: 0 4px 12px rgba(76, 29, 149, 0.25);
}

.fade-backdrop-enter-active,
.fade-backdrop-leave-active {
  transition: opacity 0.3s ease;
}

.fade-backdrop-enter-from,
.fade-backdrop-leave-to {
  opacity: 0;
}
</style>
