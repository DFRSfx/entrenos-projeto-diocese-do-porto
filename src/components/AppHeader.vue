<script setup lang="ts">
import { ref, computed, watch, onMounted, onUnmounted } from 'vue'
import { useRoute, RouterLink } from 'vue-router'
import {
  Menu,
  X,
  ArrowRight,
  ExternalLink,
  ChevronRight,
  Layers,
  HeartHandshake,
  Monitor
} from 'lucide-vue-next'
import { SITE_INFO } from '@/data/siteContent'
import logoGjs from '@/assets/grupodejovens.png'

const route = useRoute()
const isMobileMenuOpen = ref(false)

const desktopNavLinks = [
  { label: 'Início', to: '/' },
  { label: 'O Projeto', to: '/como-funciona' },
  { label: 'Demo', to: '/demo' }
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
  <header role="banner" class="site-header">
    <!-- Barra de Navegação Principal (Sleek, Moderna e com Logótipo em Destaque) -->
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

        <!-- Links de Navegação Desktop com animação original de sublinhado -->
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
              </RouterLink>
            </li>
          </ul>
        </nav>

        <!-- Ações do Cabeçalho -->
        <div class="header-actions">
          <RouterLink
            to="/participar"
            class="header-pill-cta"
            aria-label="Participar no projeto ou voluntariado"
          >
            <span class="cta-text">Participar</span>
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
            <Menu v-if="!isMobileMenuOpen" :size="24" aria-hidden="true" />
            <X v-else :size="24" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>

    <!-- Gaveta Mobile / Overlay Drawer -->
    <Transition name="fade">
      <div
        v-if="isMobileMenuOpen"
        class="mobile-backdrop"
        @click="closeMobileMenu"
        aria-hidden="true"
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
        <div class="mobile-drawer-header">
          <div class="mobile-drawer-brand">
            <img src="/logo1-rect.png" alt="Logótipo EntreNós" class="drawer-logo" />
            <div class="drawer-brand-sub">
              <span>Diocese do Porto · Sermonde</span>
            </div>
          </div>
          <button
            type="button"
            class="drawer-close-btn"
            aria-label="Fechar menu móvel"
            @click="closeMobileMenu"
          >
            <X :size="22" aria-hidden="true" />
          </button>
        </div>

        <nav class="mobile-nav-content" aria-label="Navegação Móvel">
          <ul class="mobile-nav-list">
            <li>
              <RouterLink
                to="/"
                class="mobile-nav-link"
                :class="{ active: route.path === '/' }"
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
                  <span class="link-desc">Os 12 workshops e as 4 entidades</span>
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
              <span>Participar / Voluntariado</span>
              <ArrowRight :size="18" aria-hidden="true" />
            </RouterLink>
          </div>

          <div class="mobile-drawer-footer">
            <p class="drawer-footer-title">Candidatura Oficial</p>
            <p class="drawer-footer-sub">
              Concurso «Atreve-te a Sonhar!» 2026 · Pastoral Social da Diocese do Porto
            </p>
          </div>
        </nav>
      </div>
    </Transition>
  </header>
</template>

<style scoped>
.site-header {
  position: sticky;
  top: 0;
  z-index: 50;
  width: 100%;
  background: rgba(255, 255, 255, 0.95);
  backdrop-filter: blur(12px);
  border-bottom: 1px solid rgba(226, 232, 240, 0.9);
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.03);
}

.main-bar {
  padding: 0.9rem 0;
}

@media (min-width: 640px) {
  .main-bar {
    padding: 1.05rem 0;
  }
}

.main-bar-inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1.25rem;
}

.logos-lockup {
  display: flex;
  align-items: center;
  gap: 0.85rem;
}

.custom-brand-link {
  display: flex;
  align-items: center;
  text-decoration: none;
  transition: opacity 0.2s ease;
}

.custom-brand-link:hover {
  opacity: 0.9;
}

/* Logótipo do EntreNós Ampliado com Clareza e Destaque */
.custom-header-logo-img {
  height: 2.85rem;
  width: auto;
  object-fit: contain;
  display: block;
}

@media (min-width: 640px) {
  .custom-header-logo-img {
    height: 3.25rem;
  }
}

.logos-divider {
  color: #cbd5e1;
  font-weight: 400;
  font-size: 1.15rem;
  line-height: 1;
  user-select: none;
  padding: 0 0.15rem;
}

.brand-gjs {
  display: flex;
  align-items: center;
  gap: 0.6rem;
  text-decoration: none;
  color: inherit;
  transition: opacity 0.2s ease;
}

.brand-gjs:hover {
  opacity: 0.85;
}

.gjs-logo-wrapper {
  width: 2.6rem;
  height: 2.6rem;
  border-radius: 9999px;
  overflow: hidden;
  display: flex;
  align-items: center;
  justify-content: center;
  background: #f8fafc;
  border: 1px solid #cbd5e1;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.06);
}

.gjs-logo-img {
  width: 100%;
  height: 100%;
  object-fit: contain;
}

.brand-titles {
  display: flex;
  flex-direction: column;
  line-height: 1.15;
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
  font-size: 0.78rem;
  font-weight: 700;
  color: #1e1b4b;
}

.gjs-sub {
  font-size: 0.62rem;
  font-weight: 700;
  color: var(--color-brand);
  letter-spacing: 0.05em;
}

/* Navegação Desktop com Sublinhado Animado Original */
.desktop-nav {
  display: none;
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
  gap: 2rem;
  margin: 0;
  padding: 0;
}

.nav-item {
  position: relative;
  display: inline-block;
  font-size: 0.95rem;
  font-weight: 600;
  color: #475569;
  text-decoration: none;
  padding: 0.5rem 0.2rem;
  transition: color 0.2s ease;
}

.nav-item::after {
  content: '';
  position: absolute;
  bottom: 0;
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

/* Ações e Botão Pill CTA */
.header-actions {
  display: flex;
  align-items: center;
  gap: 0.75rem;
}

.header-pill-cta {
  display: inline-flex;
  align-items: center;
  padding: 0.62rem 1.4rem;
  border-radius: 9999px;
  background: var(--color-brand);
  color: #ffffff;
  font-size: 0.875rem;
  font-weight: 700;
  text-decoration: none;
  box-shadow: 0 4px 12px rgba(76, 29, 149, 0.25);
  transition: background-color 0.2s ease, transform 0.2s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.2s ease;
}

.header-pill-cta:hover {
  background: var(--color-brand-light);
  transform: translateY(-1px);
  box-shadow: 0 6px 16px rgba(76, 29, 149, 0.35);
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

/* Drawer Mobile */
.mobile-backdrop {
  position: fixed;
  inset: 0;
  background: rgba(15, 23, 42, 0.45);
  backdrop-filter: blur(4px);
  z-index: 998;
}

.mobile-drawer {
  position: fixed;
  top: 0;
  right: 0;
  bottom: 0;
  width: min(85vw, 360px);
  background: #ffffff;
  z-index: 999;
  display: flex;
  flex-direction: column;
  box-shadow: -10px 0 30px rgba(0, 0, 0, 0.15);
  overflow-y: auto;
}

.mobile-drawer-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 1.25rem 1.5rem;
  border-bottom: 1px solid #f1f5f9;
}

.mobile-drawer-brand {
  display: flex;
  flex-direction: column;
  gap: 0.15rem;
}

.drawer-logo {
  height: 2.25rem;
  width: auto;
  object-fit: contain;
}

.drawer-brand-sub {
  font-size: 0.65rem;
  font-family: var(--font-mono);
  font-weight: 700;
  color: #64748b;
  text-transform: uppercase;
}

.drawer-close-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 0.4rem;
  border-radius: 0.375rem;
  background: #f8fafc;
  border: 1px solid #e2e8f0;
  color: #64748b;
  cursor: pointer;
}

.mobile-nav-content {
  padding: 1.5rem;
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
  gap: 0.5rem;
}

.mobile-nav-link {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0.85rem 1rem;
  border-radius: 0.75rem;
  text-decoration: none;
  color: #1e293b;
  background: #f8fafc;
  border: 1px solid transparent;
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
}

.mobile-drawer-cta {
  margin-top: 1.5rem;
}

.mobile-cta-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  width: 100%;
  padding: 0.85rem;
  border-radius: 9999px;
  background: var(--color-brand);
  color: #ffffff;
  font-weight: 700;
  text-decoration: none;
  box-shadow: 0 4px 12px rgba(76, 29, 149, 0.2);
}

.mobile-drawer-footer {
  margin-top: auto;
  padding-top: 2rem;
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
  color: #94a3b8;
  line-height: 1.4;
  margin: 0;
}

/* Transições */
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.2s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}

.drawer-enter-active,
.drawer-leave-active {
  transition: transform 0.25s cubic-bezier(0.16, 1, 0.3, 1);
}

.drawer-enter-from,
.drawer-leave-to {
  transform: translateX(100%);
}
</style>
