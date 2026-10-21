<script setup lang="ts">
import { ref, watch, onMounted, onUnmounted } from 'vue'
import { useRoute, RouterLink } from 'vue-router'
import {
  Menu,
  X,
  ArrowRight,
  ArrowUpRight,
  ChevronRight
} from 'lucide-vue-next'
import { SITE_INFO } from '@/data/siteContent'
import logoGjs from '@/assets/grupodejovens.png'

const route = useRoute()
const isMobileMenuOpen = ref(false)
const isScrolled = ref(false)

const desktopNavLinks = [
  { label: 'Início', to: '/' },
  { label: 'O Projeto', to: '/como-funciona' },
  { label: 'Demo', to: '/demo', badge: 'Piloto' }
]

const toggleMobileMenu = () => {
  isMobileMenuOpen.value = !isMobileMenuOpen.value
  if (typeof document !== 'undefined') {
    document.body.style.overflow = isMobileMenuOpen.value ? 'hidden' : ''
  }
}

const closeMobileMenu = () => {
  isMobileMenuOpen.value = false
  if (typeof document !== 'undefined') {
    document.body.style.overflow = ''
  }
}

const onKeyDown = (e: KeyboardEvent) => {
  if (e.key === 'Escape' && isMobileMenuOpen.value) {
    closeMobileMenu()
  }
}

const onScroll = () => {
  if (typeof window !== 'undefined') {
    isScrolled.value = window.scrollY > 12
  }
}

watch(
  () => route.fullPath,
  () => closeMobileMenu()
)

onMounted(() => {
  onScroll()
  window.addEventListener('keydown', onKeyDown)
  window.addEventListener('scroll', onScroll, { passive: true })
})

onUnmounted(() => {
  window.removeEventListener('keydown', onKeyDown)
  window.removeEventListener('scroll', onScroll)
  if (typeof document !== 'undefined') {
    document.body.style.overflow = ''
  }
})
</script>

<template>
  <header role="banner" class="site-header" :class="{ 'is-scrolled': isScrolled }">
    <div class="main-bar">
      <div class="container main-bar-inner">
        <!-- COLUNA 1 (Esquerda): Logótipos Co-Branded com Hierarquia Corrigida -->
        <div class="logos-lockup">
          <RouterLink
            to="/"
            class="custom-brand-link"
            aria-label="EntreNós — Voltar à página inicial"
            title="Página Inicial — EntreNós"
            @click="closeMobileMenu"
          >
            <img
              src="/logo1-rect-transparent.png"
              alt="Logótipo EntreNós"
              class="custom-header-logo-img"
            />
          </RouterLink>

          <!-- Divisória Vertical Institucional (substitui o '+' solto) -->
          <span class="logos-divider" aria-hidden="true"></span>

          <a
            :href="SITE_INFO.gjsUrl"
            target="_blank"
            rel="noopener noreferrer"
            class="brand-item brand-gjs"
            aria-label="Grupo de Jovens de Sermonde (abre num novo separador)"
            title="Visitar página do Grupo de Jovens de Sermonde"
          >
            <div class="gjs-logo-wrapper">
              <img
                :src="logoGjs"
                alt="Logótipo Grupo de Jovens de Sermonde"
                class="gjs-logo-img"
              />
            </div>
            <div class="brand-titles gjs-titles">
              <span class="gjs-label">Promotor</span>
              <span class="gjs-name">
                Grupo de Jovens
                <ArrowUpRight :size="11" class="gjs-ext-icon" aria-hidden="true" />
              </span>
              <span class="gjs-sub">DE SERMONDE</span>
            </div>
          </a>
        </div>

        <!-- COLUNA 2 (Centro Exato): Navegação Principal -->
        <nav class="desktop-nav" aria-label="Navegação Principal">
          <ul class="nav-menu">
            <li v-for="link in desktopNavLinks" :key="link.to">
              <RouterLink
                :to="link.to"
                class="nav-item"
                :class="{ active: route.path === link.to }"
                :aria-current="route.path === link.to ? 'page' : undefined"
              >
                <span>{{ link.label }}</span>
                <span v-if="link.badge" class="nav-item-badge">{{ link.badge }}</span>
              </RouterLink>
            </li>
          </ul>
        </nav>

        <!-- COLUNA 3 (Direita): CTA & Menu Mobile -->
        <div class="header-actions">
          <RouterLink
            to="/participar"
            class="header-pill-cta"
            :class="{ 'cta-active': route.path === '/participar' }"
            aria-label="Participar no projeto ou voluntariado"
          >
            <span class="cta-text">Participar</span>
            <ArrowRight :size="15" class="cta-icon" aria-hidden="true" />
          </RouterLink>

          <!-- Botão Hambúrguer Mobile -->
          <button
            type="button"
            class="mobile-menu-btn"
            :aria-expanded="isMobileMenuOpen"
            aria-controls="mobile-nav-drawer"
            :aria-label="isMobileMenuOpen ? 'Fechar menu de navegação' : 'Abrir menu de navegação'"
            @click="toggleMobileMenu"
          >
            <Menu v-if="!isMobileMenuOpen" :size="22" aria-hidden="true" />
            <X v-else :size="22" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>

  
  <Teleport to="body">
    <Transition name="fade">
      <div
        v-if="isMobileMenuOpen"
        class="mobile-backdrop"
        aria-hidden="true"
        @click="closeMobileMenu"
      ></div>
    </Transition>

    <Transition name="drawer">
      <div
        v-if="isMobileMenuOpen"
        id="mobile-nav-drawer"
        class="mobile-drawer"
        role="dialog"
        aria-modal="true"
        aria-label="Menu móvel"
      >
        <!-- Topo do Drawer com Co-Branding Completo -->
        <div class="mobile-drawer-header">
          <div class="mobile-drawer-logos">
            <RouterLink to="/" class="drawer-brand-link" @click="closeMobileMenu">
              <img src="/logo1-rect-transparent.png" alt="Logótipo EntreNós" class="drawer-logo-main" />
            </RouterLink>
            <span class="drawer-logos-divider" aria-hidden="true"></span>
            <a :href="SITE_INFO.gjsUrl" target="_blank" rel="noopener noreferrer" class="drawer-gjs-link">
              <img :src="logoGjs" alt="Grupo de Jovens de Sermonde" class="drawer-logo-gjs" />
              <div class="drawer-gjs-text">
                <span class="drawer-gjs-title">Grupo de Jovens</span>
                <span class="drawer-gjs-sub">DE SERMONDE</span>
              </div>
            </a>
          </div>
          <button
            type="button"
            class="drawer-close-btn"
            aria-label="Fechar menu móvel"
            @click="closeMobileMenu"
          >
            <X :size="20" aria-hidden="true" />
          </button>
        </div>

        <nav class="mobile-nav-content" aria-label="Navegação Móvel">
          <ul class="mobile-nav-list">
            <li>
              <RouterLink
                to="/"
                class="mobile-nav-link"
                :class="{ active: route.path === '/' }
                "
                @click="closeMobileMenu"
              >
                <div class="link-label-group">
                  <span class="link-main">Início</span>
                  <span class="link-desc">Página principal e proposta global</span>
                </div>
                <ChevronRight :size="18" class="link-chevron" aria-hidden="true" />
              </RouterLink>
            </li>

            <li>
              <RouterLink
                to="/como-funciona"
                class="mobile-nav-link"
                :class="{ active: route.path === '/como-funciona' }"
                @click="closeMobileMenu"
              >
                <div class="link-label-group">
                  <span class="link-main">O Projeto</span>
                  <span class="link-desc">Os 12 workshops e as entidades locais</span>
                </div>
                <ChevronRight :size="18" class="link-chevron" aria-hidden="true" />
              </RouterLink>
            </li>

            <li>
              <RouterLink
                to="/demo"
                class="mobile-nav-link"
                :class="{ active: route.path === '/demo' }"
                @click="closeMobileMenu"
              >
                <div class="link-label-group">
                  <span class="link-main">Área de Demonstração</span>
                  <span class="link-desc">Consola interativa do piloto em tablet</span>
                </div>
                <ChevronRight :size="18" class="link-chevron" aria-hidden="true" />
              </RouterLink>
            </li>
          </ul>

          <div class="mobile-drawer-cta">
            <RouterLink
              to="/participar"
              class="mobile-cta-btn"
              @click="closeMobileMenu"
            >
              <ArrowRight :size="16" aria-hidden="true" />
              <span>Participar / Voluntariado</span>
              <ArrowRight :size="18" aria-hidden="true" />
            </RouterLink>
          </div>

          <div class="mobile-drawer-footer">
            <p class="drawer-footer-title">Candidatura Oficial · 2026</p>
            <p class="drawer-footer-sub">
              Concurso «Atreve-te a Sonhar!» · Pastoral Social da Diocese do Porto
            </p>
          </div>
        </nav>
      </div>
    </Transition>
  </Teleport>
  </header>
</template>

<style scoped>
.site-header {
  position: sticky;
  top: 0;
  z-index: 50;
  width: 100%;
  background: rgba(255, 255, 255, 0.88);
  backdrop-filter: blur(14px);
  -webkit-backdrop-filter: blur(14px);
  border-bottom: 1px solid rgba(226, 232, 240, 0.75);
  transition: background-color 0.25s ease, box-shadow 0.25s ease, border-color 0.25s ease;
}

.site-header.is-scrolled {
  background: rgba(255, 255, 255, 0.96);
  border-bottom-color: rgba(226, 232, 240, 1);
  box-shadow: 0 4px 20px -4px rgba(15, 23, 42, 0.06);
}

.main-bar {
  padding: 0.5rem 0;
}

@media (min-width: 768px) {
  .main-bar {
    padding: 0.75rem 0;
  }
}

/* Grelha de 3 Colunas em Desktop para garantir que a navegação fica 100% centrada */
.main-bar-inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
}

@media (min-width: 768px) {
  .main-bar-inner {
    display: grid;
    grid-template-columns: 1fr auto 1fr;
    align-items: center;
  }
}

/* ==========================================================================
   Logótipos Co-Branded
   ========================================================================== */
.logos-lockup {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  justify-self: start;
}

@media (min-width: 640px) {
  .logos-lockup {
    gap: 1rem;
  }
}

.custom-brand-link {
  display: flex;
  align-items: center;
  text-decoration: none;
  transition: transform 0.2s ease, opacity 0.2s ease;
}

.custom-brand-link:hover {
  transform: translateY(-1px);
}

/* Aumentado e com multiply para fundir qualquer caixa branca do PNG com o header */
.custom-header-logo-img {
  height: 3.4rem;
  width: auto;
  object-fit: contain;
  display: block;
  mix-blend-mode: multiply;
}

@media (min-width: 640px) {
  .custom-header-logo-img {
    height: 5.2rem;
  }
}

/* Divisória Vertical Fina e Elegante */
.logos-divider {
  width: 1px;
  height: 2.1rem;
  background-color: #e2e8f0;
  flex-shrink: 0;
}

@media (min-width: 640px) {
  .logos-divider {
    height: 2.75rem;
  }
}

.brand-gjs {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  text-decoration: none;
  color: inherit;
  padding: 0.2rem 0.35rem 0.2rem 0.2rem;
  border-radius: 0.65rem;
  transition: background-color 0.2s ease;
}

@media (min-width: 640px) {
  .brand-gjs {
    gap: 0.6rem;
    padding: 0.25rem 0.45rem 0.25rem 0.25rem;
  }
}

.brand-gjs:hover {
  background-color: #f8fafc;
}

.gjs-logo-wrapper {
  width: 2.5rem;
  height: 2.5rem;
  border-radius: 9999px;
  overflow: hidden;
  display: flex;
  align-items: center;
  justify-content: center;
  background: #ffffff;
  border: 1px solid #e2e8f0;
  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.04);
  flex-shrink: 0;
}

@media (min-width: 640px) {
  .gjs-logo-wrapper {
    width: 3.2rem;
    height: 3.2rem;
  }
}

.gjs-logo-img {
  width: 100%;
  height: 100%;
  object-fit: contain;
}

.brand-titles {
  display: flex;
  flex-direction: column;
  line-height: 1.2;
}

.gjs-titles {
  display: none;
}

@media (min-width: 900px) {
  .gjs-titles {
    display: flex;
  }
}

.gjs-label {
  font-size: 0.62rem;
  font-family: var(--font-mono);
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: #64748b;
  font-weight: 700;
}

.gjs-name {
  display: inline-flex;
  align-items: center;
  gap: 0.2rem;
  font-size: 0.875rem;
  font-weight: 700;
  color: #1e1b4b;
}

.gjs-ext-icon {
  color: #94a3b8;
  transition: transform 0.2s ease, color 0.2s ease;
}

.brand-gjs:hover .gjs-ext-icon {
  color: var(--color-brand);
  transform: translate(1px, -1px);
}

.gjs-sub {
  font-size: 0.65rem;
  font-weight: 700;
  color: var(--color-brand);
  letter-spacing: 0.06em;
}

/* ==========================================================================
   Navegação Desktop Centrada
   ========================================================================== */
.desktop-nav {
  display: none;
  justify-self: center;
}

@media (min-width: 768px) {
  .desktop-nav {
    display: block;
  }
}

.nav-menu {
  list-style: none;
  display: flex;
  align-items: center;
  gap: 1.75rem;
  margin: 0;
  padding: 0;
}

.nav-item {
  position: relative;
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  font-size: 0.9375rem;
  font-weight: 600;
  color: #475569;
  text-decoration: none;
  padding: 0.5rem 0.2rem;
  transition: color 0.2s ease;
}

.nav-item::after {
  content: '';
  position: absolute;
  bottom: -2px;
  left: 0;
  width: 100%;
  height: 2.5px;
  background-color: var(--color-brand);
  border-radius: 9999px;
  transform: scaleX(0);
  transform-origin: center;
  transition: transform 0.25s cubic-bezier(0.16, 1, 0.3, 1);
}

.nav-item:hover {
  color: var(--color-brand);
}

.nav-item:hover::after,
.nav-item.active::after {
  transform: scaleX(1);
}

.nav-item.active {
  color: var(--color-brand-dark);
  font-weight: 700;
}

.nav-item-badge {
  font-family: var(--font-mono);
  font-size: 0.625rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.04em;
  padding: 0.1rem 0.4rem;
  border-radius: 9999px;
  background-color: var(--color-brand-subtle);
  color: var(--color-brand-dark);
  border: 1px solid var(--color-brand-border);
}

/* ==========================================================================
   Ações e Botão Pill CTA
   ========================================================================== */
.header-actions {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  justify-self: end;
}

.header-pill-cta {
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  padding: 0.5rem 1.05rem;
  border-radius: 9999px;
  background: var(--color-brand);
  color: #ffffff;
  font-size: 0.8125rem;
  font-weight: 700;
  text-decoration: none;
  box-shadow: 0 4px 12px rgba(76, 29, 149, 0.22);
  transition:
    background-color 0.2s ease,
    transform 0.2s cubic-bezier(0.16, 1, 0.3, 1),
    box-shadow 0.2s ease;
}

@media (min-width: 640px) {
  .header-pill-cta {
    gap: 0.45rem;
    padding: 0.6rem 1.25rem;
    font-size: 0.875rem;
  }
}

.header-pill-cta:hover {
  background: var(--color-brand-dark);
  transform: translateY(-1px);
  box-shadow: 0 6px 16px rgba(76, 29, 149, 0.32);
}

.header-pill-cta.cta-active {
  background: #1e1b4b;
  box-shadow: 0 0 0 3px var(--color-brand-border);
}

.cta-icon {
  transition: transform 0.2s ease;
}

.header-pill-cta:hover .cta-icon {
  transform: translateX(2px);
}

.mobile-menu-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 0.5rem;
  border-radius: 0.5rem;
  border: 1px solid #e2e8f0;
  background: #ffffff;
  color: #334155;
  cursor: pointer;
  transition: background-color 0.2s ease;
}

@media (min-width: 768px) {
  .mobile-menu-btn {
    display: none;
  }
}

.mobile-menu-btn:hover {
  background: #f1f5f9;
}

/* ==========================================================================
   Drawer Mobile Redenhido
   ========================================================================== */
.mobile-backdrop {
  position: fixed;
  inset: 0;
  background: rgba(15, 23, 42, 0.5);
  backdrop-filter: blur(4px);
  -webkit-backdrop-filter: blur(4px);
  z-index: 998;
}

.mobile-drawer {
  position: fixed;
  top: 0;
  right: 0;
  bottom: 0;
  width: min(90vw, 380px);
  background: #ffffff;
  z-index: 999;
  display: flex;
  flex-direction: column;
  box-shadow: -15px 0 35px rgba(0, 0, 0, 0.18);
  overflow-y: auto;
  will-change: transform;
}

.mobile-drawer-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 1.15rem 1.25rem;
  border-bottom: 1px solid #f1f5f9;
  background: #f8fafc;
  gap: 0.75rem;
}

.mobile-drawer-logos {
  display: flex;
  align-items: center;
  gap: 0.65rem;
  min-width: 0;
}

.drawer-brand-link {
  display: flex;
  align-items: center;
  text-decoration: none;
}

.drawer-logo-main {
  height: 2.8rem;
  width: auto;
  object-fit: contain;
  mix-blend-mode: multiply;
}

.drawer-logos-divider {
  width: 1px;
  height: 2rem;
  background-color: #cbd5e1;
  flex-shrink: 0;
}

.drawer-gjs-link {
  display: flex;
  align-items: center;
  gap: 0.45rem;
  text-decoration: none;
  min-width: 0;
}

.drawer-logo-gjs {
  width: 2.1rem;
  height: 2.1rem;
  border-radius: 9999px;
  object-fit: contain;
  background: #ffffff;
  border: 1px solid #e2e8f0;
  flex-shrink: 0;
}

.drawer-gjs-text {
  display: flex;
  flex-direction: column;
  line-height: 1.15;
  min-width: 0;
}

.drawer-gjs-title {
  font-size: 0.7rem;
  font-weight: 700;
  color: #1e1b4b;
  white-space: nowrap;
}

.drawer-gjs-sub {
  font-size: 0.55rem;
  font-weight: 700;
  color: var(--color-brand);
  letter-spacing: 0.05em;
}

.drawer-close-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 2.25rem;
  height: 2.25rem;
  border-radius: 0.5rem;
  background: #ffffff;
  border: 1px solid #e2e8f0;
  color: #475569;
  cursor: pointer;
  flex-shrink: 0;
  transition: background-color 0.2s ease;
}

.drawer-close-btn:hover {
  background: #f1f5f9;
}

.mobile-nav-content {
  padding: 1.5rem 1.25rem;
  display: flex;
  flex-direction: column;
  flex: 1;
}

.mobile-nav-list {
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 0.65rem;
}

.mobile-nav-link {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0.9rem 1rem;
  border-radius: 0.75rem;
  text-decoration: none;
  color: #1e293b;
  background: #f8fafc;
  border: 1px solid #e2e8f0;
  transition: all 0.2s ease;
}

.mobile-nav-link.active {
  background: var(--color-brand-subtle);
  border-color: var(--color-brand-border);
  color: var(--color-brand-dark);
}

.link-label-group {
  display: flex;
  flex-direction: column;
  gap: 0.1rem;
}

.link-main {
  font-size: 0.95rem;
  font-weight: 700;
}

.link-desc {
  font-size: 0.75rem;
  color: #64748b;
}

.link-chevron {
  color: #94a3b8;
  flex-shrink: 0;
}

.mobile-drawer-cta {
  margin-top: 1.75rem;
}

.mobile-cta-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  width: 100%;
  padding: 0.9rem;
  border-radius: 9999px;
  background: var(--color-brand);
  color: #ffffff;
  font-weight: 700;
  text-decoration: none;
  box-shadow: 0 4px 14px rgba(76, 29, 149, 0.25);
  transition: background-color 0.2s ease;
}

.mobile-cta-btn:hover {
  background: var(--color-brand-dark);
}

.mobile-drawer-footer {
  margin-top: auto;
  padding-top: 2.5rem;
  text-align: center;
}

.drawer-footer-title {
  font-family: var(--font-mono);
  font-size: 0.68rem;
  font-weight: 700;
  text-transform: uppercase;
  color: var(--color-brand);
  margin-bottom: 0.25rem;
}

.drawer-footer-sub {
  font-size: 0.75rem;
  color: #64748b;
  line-height: 1.4;
  margin: 0;
}

/* ==========================================================================
   Transições do Menu Mobile (Slide da direita para a esquerda)
   ========================================================================== */
.drawer-enter-active {
  transition: transform 0.32s cubic-bezier(0.32, 0.72, 0, 1);
}

.drawer-leave-active {
  transition: transform 0.24s cubic-bezier(0.32, 0.72, 0, 1);
}

.drawer-enter-from,
.drawer-leave-to {
  transform: translateX(100%);
}

.drawer-enter-to,
.drawer-leave-from {
  transform: translateX(0);
}

/* Transições do Backdrop */
.fade-enter-active {
  transition: opacity 0.25s ease;
}

.fade-leave-active {
  transition: opacity 0.2s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}

.fade-enter-to,
.fade-leave-from {
  opacity: 1;
}

@media (prefers-reduced-motion: reduce) {
  .drawer-enter-active,
  .drawer-leave-active,
  .fade-enter-active,
  .fade-leave-active {
    transition: none !important;
  }
}
</style>
