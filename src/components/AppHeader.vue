<script setup lang="ts">
import { ref, computed, watch, onMounted, onUnmounted } from 'vue'
import { RouterLink, useRoute } from 'vue-router'
import {
  HeartHandshake,
  Menu,
  X,
  ArrowRight,
  Home,
  BookOpen,
  Users,
  ShieldCheck,
  Church,
  PhoneCall,
  LayoutDashboard,
  FileText,
  ExternalLink
} from 'lucide-vue-next'
import logoGjs from '@/assets/grupodejovens.png'
import { SITE_INFO } from '@/data/siteContent'
import { headerTestState, getLogoUrl } from '@/services/headerVariant'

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

// Logótipo ativo calculado (rota /header1...4, meta, query ou estado global)
const effectiveLogo = computed<number | null>(() => {
  const pathMatch = route.path.match(/^\/header([1-4])$/)
  if (pathMatch) {
    return parseInt(pathMatch[1], 10)
  }
  if (route.meta.headerLogo) {
    return Number(route.meta.headerLogo)
  }
  if (route.query.logo) {
    const qNum = Number(route.query.logo)
    if (qNum >= 1 && qNum <= 4) return qNum
  }
  if (headerTestState.value.activeLogo !== null) {
    return headerTestState.value.activeLogo
  }
  return null
})

const customLogoSrc = computed(() => {
  if (!effectiveLogo.value) return ''
  return getLogoUrl(effectiveLogo.value, headerTestState.value.format)
})

// Sincronizar activeLogo quando a rota mudar para /header1...4
watch(
  () => route.path,
  (newPath) => {
    const m = newPath.match(/^\/header([1-4])$/)
    if (m) {
      headerTestState.value.activeLogo = parseInt(m[1], 10)
    }
    closeMobileMenu()
  },
  { immediate: true }
)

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
  <header
    role="banner"
    class="site-header is-scrolled"
  >
    <!-- Top Bar Institucional (Roxo Diocesano Sólido) -->
    <div class="top-bar">
      <div class="container top-bar-inner">
        <p class="top-bar-text">
          <span class="desktop-text">
            Diocese do Porto · Paróquia de São Pedro de Sermonde · Concurso <em>«Atreve-te a Sonhar!»</em>
          </span>
          <span class="mobile-text">
            Sermonde · Atreve-te a Sonhar!
          </span>
        </p>
        <RouterLink
          to="/demo"
          class="top-bar-demo-link"
          aria-label="Ir para a área de demonstração do projeto-piloto"
        >
          <span class="demo-full-text">Área de Demonstração</span>
          <span class="demo-short-text">Demo</span>
          <ArrowRight :size="12" aria-hidden="true" />
        </RouterLink>
      </div>
    </div>

    <!-- Barra de Navegação Principal (Branco Sólido com Alta Legibilidade) -->
    <div class="main-bar">
      <div class="container main-bar-inner">
        <!-- Logótipos Harmonizados EntreNós + Grupo de Jovens OU Logótipo de Teste -->
        
        <!-- CASO 1: Logótipo de Teste ativo em modo Bloco Completo (.logos-lockup) -->
        <template v-if="effectiveLogo && headerTestState.scope === 'lockup'">
          <div class="logos-lockup custom-lockup">
            <RouterLink
              to="/"
              class="custom-brand-link"
              @click="closeMobileMenu"
              :aria-label="`EntreNós — Logótipo de Teste ${effectiveLogo} — Voltar à página inicial`"
              :title="`Logótipo EntreNós Opção ${effectiveLogo} — Teste Ativo`"
            >
              <img
                :src="customLogoSrc"
                :alt="`Logótipo EntreNós — Opção ${effectiveLogo}`"
                class="custom-header-logo-img"
                :style="{
                  maxHeight: `${headerTestState.heightPx}px`,
                  height: `${headerTestState.heightPx}px`
                }"
              />
            </RouterLink>
          </div>
        </template>

        <!-- CASO 2: Logótipo de Teste ativo em modo Apenas EntreNós (+ Grupo de Jovens) -->
        <template v-else-if="effectiveLogo && headerTestState.scope === 'entrenos-only'">
          <div class="logos-lockup">
            <RouterLink
              to="/"
              class="custom-brand-link"
              @click="closeMobileMenu"
              :aria-label="`EntreNós — Logótipo de Teste ${effectiveLogo} — Voltar à página inicial`"
              :title="`Logótipo EntreNós Opção ${effectiveLogo} — Teste Ativo`"
            >
              <img
                :src="customLogoSrc"
                :alt="`Logótipo EntreNós — Opção ${effectiveLogo}`"
                class="custom-header-logo-img"
                :style="{
                  maxHeight: `${headerTestState.heightPx}px`,
                  height: `${headerTestState.heightPx}px`
                }"
              />
            </RouterLink>

            <!-- Separador Visual (+) -->
            <div class="logos-divider" aria-hidden="true">
              <span class="divider-plus">+</span>
            </div>

            <!-- Logo 2: Grupo de Jovens de Sermonde (Abre página externa do Grupo de Jovens) -->
            <a
              :href="SITE_INFO.gjsUrl"
              target="_blank"
              rel="noopener noreferrer"
              class="brand-item brand-gjs"
              aria-label="Grupo de Jovens de Sermonde (abre num novo separador)"
              title="Visitar página do Grupo de Jovens de Sermonde (abre num novo separador)"
            >
              <div class="logo-box-gjs">
                <img
                  :src="logoGjs"
                  alt="Logótipo do Grupo de Jovens de Sermonde"
                  class="gjs-logo-img"
                  width="28"
                  height="28"
                />
              </div>
              <div class="brand-titles gjs-titles">
                <span class="gjs-name">Grupo de Jovens</span>
                <span class="gjs-sub">de Sermonde</span>
              </div>
            </a>
          </div>
        </template>

        <!-- CASO 3: Logótipos Originais (Padrão do Site) -->
        <template v-else>
          <div class="logos-lockup">
            <!-- Logo 1: EntreNós -->
            <RouterLink
              to="/"
              class="brand-item brand-entrenos"
              @click="closeMobileMenu"
              aria-label="EntreNós — Voltar à página inicial"
              title="Página Inicial — EntreNós"
            >
              <div class="logo-box-entrenos" aria-hidden="true">
                <HeartHandshake :size="18" />
              </div>
              <div class="brand-titles">
                <span class="brand-name">EntreNós</span>
                <span class="brand-subtitle">Proximidade Intergeracional</span>
              </div>
            </RouterLink>

            <!-- Separador Visual (+) -->
            <div class="logos-divider" aria-hidden="true">
              <span class="divider-plus">+</span>
            </div>

            <!-- Logo 2: Grupo de Jovens de Sermonde (Abre página externa do Grupo de Jovens) -->
            <a
              :href="SITE_INFO.gjsUrl"
              target="_blank"
              rel="noopener noreferrer"
              class="brand-item brand-gjs"
              aria-label="Grupo de Jovens de Sermonde (abre num novo separador)"
              title="Visitar página do Grupo de Jovens de Sermonde (abre num novo separador)"
            >
              <div class="logo-box-gjs">
                <img
                  :src="logoGjs"
                  alt="Logótipo do Grupo de Jovens de Sermonde"
                  class="gjs-logo-img"
                  width="28"
                  height="28"
                />
              </div>
              <div class="brand-titles gjs-titles">
                <span class="gjs-name">Grupo de Jovens</span>
                <span class="gjs-sub">de Sermonde</span>
              </div>
            </a>
          </div>
        </template>

        <!-- Navegação Desktop: 6 Links Oficiais -->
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
            aria-label="Quero ser voluntário — ir para formulário de inscrição"
          >
            <HeartHandshake :size="16" aria-hidden="true" />
            <span>Quero ser Voluntário</span>
          </RouterLink>

          <!-- Botão Hamburger Mobile (WCAG 44x44px touch target) -->
          <button
            type="button"
            class="hamburger-btn"
            :class="{ 'is-active': isMobileMenuOpen }"
            :aria-expanded="isMobileMenuOpen"
            aria-controls="mobile-nav-drawer"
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
      ></div>
    </Transition>

    <!-- Slide-Over Drawer Móvel Acessível -->
    <aside
      id="mobile-nav-drawer"
      role="dialog"
      aria-modal="true"
      aria-label="Menu de navegação lateral"
      class="aside-drawer"
      :class="{ 'is-open': isMobileMenuOpen }"
      :aria-hidden="!isMobileMenuOpen"
    >
      <!-- Topo do Aside -->
      <div class="aside-top-card">
        <RouterLink
          to="/"
          class="aside-brand-lockup"
          @click="closeMobileMenu"
          title="Página Inicial — EntreNós"
        >
          <template v-if="effectiveLogo">
            <img
              :src="customLogoSrc"
              :alt="`Logótipo EntreNós ${effectiveLogo}`"
              class="aside-custom-logo-img"
              :style="{ maxHeight: '42px' }"
            />
          </template>
          <template v-else>
            <div class="aside-logo-box" aria-hidden="true">
              <HeartHandshake :size="18" />
            </div>
            <div class="aside-brand-text">
              <span class="aside-brand-name">EntreNós</span>
              <span class="aside-brand-sub">Sermonde · Intergeracional</span>
            </div>
          </template>
        </RouterLink>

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
      <nav class="aside-nav-body" aria-label="Navegação do menu móvel">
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
            <component :is="link.icon" :size="18" class="aside-nav-icon" aria-hidden="true" />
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
            <LayoutDashboard :size="18" class="aside-nav-icon" aria-hidden="true" />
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
            <FileText :size="18" class="aside-nav-icon" aria-hidden="true" />
            <span class="aside-nav-label">Dossiê do Projeto (PDF)</span>
            <span class="aside-pdf-badge">Oficial</span>
          </a>
        </div>
      </nav>

      <!-- Rodapé do Aside com Link Direto para o Grupo de Jovens de Sermonde -->
      <div class="aside-footer-card">
        <a
          :href="SITE_INFO.gjsUrl"
          target="_blank"
          rel="noopener noreferrer"
          class="aside-footer-profile"
          title="Visitar página do Grupo de Jovens de Sermonde (abre num novo separador)"
          aria-label="Visitar página do Grupo de Jovens de Sermonde (abre num novo separador)"
        >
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
            <div class="aside-profile-name">
              <span>Grupo de Jovens de Sermonde</span>
              <ExternalLink :size="11" class="aside-ext-icon" aria-hidden="true" />
            </div>
            <div class="aside-profile-sub">Paróquia de Sermonde · Diocese do Porto</div>
          </div>
        </a>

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
/* ==========================================================================
   Header Base — Sticky, Sólido e Fiel ao Design Original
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
}

/* ==========================================================================
   Top Bar Institucional (Roxo Diocesano Rico)
   ========================================================================== */
.top-bar {
  background-color: #3b0764;
  color: #f5f3ff;
  font-size: 0.8125rem;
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
}

.top-bar-text {
  color: #e9d5ff;
  font-size: 0.75rem;
  margin: 0;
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
  font-size: 0.75rem;
  font-weight: 600;
  color: #ffffff;
  background-color: rgba(255, 255, 255, 0.14);
  padding: 0.2rem 0.55rem;
  border-radius: 9999px;
  text-decoration: none;
  white-space: nowrap;
  transition: all 0.15s ease;
  flex-shrink: 0;
}

.top-bar-demo-link:hover {
  background-color: rgba(255, 255, 255, 0.25);
}

.demo-full-text {
  display: none;
}

.demo-short-text {
  display: inline;
}

@media (min-width: 640px) {
  .desktop-text {
    display: inline;
  }
  .mobile-text {
    display: none;
  }
  .demo-full-text {
    display: inline;
  }
  .demo-short-text {
    display: none;
  }
}

/* ==========================================================================
   Barra de Navegação Principal
   ========================================================================== */
.main-bar {
  padding: 0.55rem 0;
  background-color: #ffffff;
  width: 100%;
}

.main-bar-inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.5rem;
  width: 100%;
  min-height: 56px;
}

@media (min-width: 640px) {
  .main-bar-inner {
    gap: 0.75rem;
  }
}

/* ==========================================================================
   Dois Logótipos Co-Branded Independentes e Clicáveis
   ========================================================================== */
.logos-lockup {
  display: flex;
  align-items: center;
  gap: 0.35rem;
  flex-shrink: 1;
  min-width: 0;
  padding: 0.15rem 0;
}

@media (min-width: 480px) {
  .logos-lockup {
    gap: 0.5rem;
  }
}

@media (min-width: 640px) {
  .logos-lockup {
    gap: 0.75rem;
    flex-shrink: 0;
  }
}

/* Logótipos de Teste Customizados */
.custom-brand-link {
  display: inline-flex;
  align-items: center;
  text-decoration: none;
  cursor: pointer;
  padding: 0.1rem 0.2rem;
  border-radius: 8px;
  transition: transform 0.15s ease, opacity 0.15s ease;
  min-width: 0;
}

.custom-brand-link:hover {
  opacity: 0.95;
  transform: scale(1.02);
}

.custom-header-logo-img {
  width: auto;
  max-width: min(360px, 55vw);
  object-fit: contain;
  display: block;
  image-rendering: auto;
  -webkit-backface-visibility: hidden;
  backface-visibility: hidden;
  transform: translateZ(0);
  transition: all 0.2s cubic-bezier(0.16, 1, 0.3, 1);
}

@media (max-width: 640px) {
  .custom-header-logo-img {
    max-height: 46px !important;
    height: 46px !important;
    max-width: min(230px, 60vw);
  }
}

.custom-lockup {
  display: flex;
  align-items: center;
}

.aside-custom-logo-img {
  width: auto;
  max-width: 210px;
  max-height: 42px;
  object-fit: contain;
  display: block;
}

.brand-item {
  display: flex;
  align-items: center;
  gap: 0.35rem;
  text-decoration: none;
  color: inherit;
  cursor: pointer;
  touch-action: manipulation;
  transition: opacity 0.15s ease;
  min-width: 0;
}

@media (min-width: 480px) {
  .brand-item {
    gap: 0.45rem;
  }
}

@media (min-width: 640px) {
  .brand-item {
    gap: 0.55rem;
  }
}

.brand-item:hover {
  opacity: 0.9;
}

.logo-box-entrenos {
  width: 32px;
  height: 32px;
  border-radius: 8px;
  background-color: #4c1d95;
  border: 1px solid #4c1d95;
  color: #ffffff;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  transition: transform 0.2s cubic-bezier(0.16, 1, 0.3, 1);
}

@media (min-width: 640px) {
  .logo-box-entrenos {
    width: 36px;
    height: 36px;
    border-radius: 10px;
  }
}

.brand-item.brand-entrenos:hover .logo-box-entrenos {
  transform: scale(1.05);
}

.brand-item.brand-entrenos:hover .brand-name {
  color: #3b0764;
}

.brand-titles {
  display: flex;
  flex-direction: column;
  min-width: 0;
}

.brand-name {
  font-family: var(--font-sans);
  font-size: 0.875rem;
  font-weight: 800;
  color: #0f172a;
  letter-spacing: -0.02em;
  line-height: 1.15;
  white-space: nowrap;
  transition: color 0.15s ease;
}

.brand-subtitle {
  font-size: 0.625rem;
  font-weight: 600;
  color: #64748b;
  line-height: 1.15;
  white-space: nowrap;
  display: none;
}

@media (min-width: 480px) {
  .brand-subtitle {
    display: block;
  }
}

@media (min-width: 640px) {
  .brand-name {
    font-size: 1.05rem;
  }
  .brand-subtitle {
    font-size: 0.6875rem;
  }
}

/* Separador Visual (+) */
.logos-divider {
  display: flex;
  align-items: center;
  justify-content: center;
  user-select: none;
  flex-shrink: 0;
  padding: 0 0.1rem;
}

.divider-plus {
  font-size: 0.875rem;
  font-weight: 700;
  color: #94a3b8;
  line-height: 1;
}

@media (min-width: 640px) {
  .divider-plus {
    font-size: 1rem;
  }
}

/* Logo 2: Grupo de Jovens */
.logo-box-gjs {
  width: 32px;
  height: 32px;
  border-radius: 8px;
  background-color: #f8fafc;
  border: 1px solid #e2e8f0;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  overflow: hidden;
  transition: all 0.2s cubic-bezier(0.16, 1, 0.3, 1);
}

@media (min-width: 640px) {
  .logo-box-gjs {
    width: 36px;
    height: 36px;
    border-radius: 10px;
  }
}

.brand-item.brand-gjs:hover .logo-box-gjs {
  transform: scale(1.05);
  border-color: #cbd5e1;
}

.brand-item.brand-gjs:hover .gjs-name {
  color: #4c1d95;
}

.gjs-logo-img {
  width: 22px;
  height: 22px;
  object-fit: contain;
}

@media (min-width: 640px) {
  .gjs-logo-img {
    width: 26px;
    height: 26px;
  }
}

.gjs-titles {
  display: flex;
  flex-direction: column;
  min-width: 0;
}

.gjs-name {
  font-family: var(--font-sans);
  font-size: 0.75rem;
  font-weight: 700;
  color: #0f172a;
  line-height: 1.15;
  white-space: nowrap;
  transition: color 0.15s ease;
}

.gjs-sub {
  font-size: 0.625rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.03em;
  color: #4c1d95;
  line-height: 1.15;
  white-space: nowrap;
}

@media (min-width: 640px) {
  .gjs-name {
    font-size: 0.875rem;
  }
  .gjs-sub {
    font-size: 0.6875rem;
    letter-spacing: 0.04em;
  }
}

/* ==========================================================================
   Desktop Navigation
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
  gap: 1.25rem;
}

.nav-item {
  display: inline-flex;
  align-items: center;
  padding: 0.45rem 0.4rem;
  font-size: 0.92rem;
  font-weight: 600;
  color: #334155;
  text-decoration: none;
  transition: color 0.15s ease;
  white-space: nowrap;
  position: relative;
}

.nav-item:hover {
  color: #4c1d95;
}

.nav-item.active {
  color: #4c1d95;
  font-weight: 700;
}

.nav-item.active::after {
  content: '';
  position: absolute;
  bottom: 0;
  left: 0.4rem;
  right: 0.4rem;
  height: 2px;
  background-color: #4c1d95;
  border-radius: 2px;
}

/* ==========================================================================
   Header Actions & CTA Pílula
   ========================================================================== */
.header-actions {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  flex-shrink: 0;
}

.header-pill-cta {
  display: none;
  align-items: center;
  gap: 0.5rem;
  font-size: 0.875rem;
  font-weight: 700;
  padding: 0.55rem 1.2rem;
  border-radius: 9999px;
  background-color: #4c1d95;
  color: #ffffff;
  border: 1px solid #4c1d95;
  text-decoration: none;
  white-space: nowrap;
  box-shadow: 0 4px 12px rgba(76, 29, 149, 0.2);
  transition: all 0.2s cubic-bezier(0.16, 1, 0.3, 1);
}

.header-pill-cta:hover {
  background-color: #3b0764;
  color: #ffffff;
  transform: translateY(-1px);
  box-shadow: 0 6px 16px rgba(76, 29, 149, 0.3);
}

@media (min-width: 768px) {
  .header-pill-cta {
    display: inline-flex;
  }
}

/* Hamburger (WCAG 44x44px Touch Target) */
.hamburger-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 44px;
  height: 44px;
  border-radius: 10px;
  border: 1px solid #cbd5e1;
  background-color: #ffffff;
  color: #0f172a;
  cursor: pointer;
  padding: 0;
  flex-shrink: 0;
  touch-action: manipulation;
  -webkit-tap-highlight-color: transparent;
  transition: all 0.15s ease;
}

.hamburger-btn:hover,
.hamburger-btn:active {
  background-color: #f5f3ff;
  color: #4c1d95;
  border-color: #c4b5fd;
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
   Slide-Over Drawer Móvel Acessível
   ========================================================================== */
.aside-backdrop {
  position: fixed;
  inset: 0;
  background-color: rgba(15, 23, 42, 0.6);
  backdrop-filter: blur(6px);
  -webkit-backdrop-filter: blur(6px);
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
  width: 320px;
  max-width: 88vw;
  background-color: #ffffff;
  box-shadow: -10px 0 35px -5px rgba(15, 23, 42, 0.25);
  z-index: 10001;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  padding: 1.25rem 1rem;
  padding-top: max(1.25rem, env(safe-area-inset-top));
  padding-bottom: max(1.25rem, env(safe-area-inset-bottom));
  overflow-y: auto;
  -webkit-overflow-scrolling: touch;
  transform: translateX(100%);
  transition: transform 0.28s cubic-bezier(0.16, 1, 0.3, 1);
  will-change: transform;
  border-left: 1px solid #e2e8f0;
}

.aside-drawer.is-open {
  transform: translateX(0);
}

.aside-top-card {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0.75rem 0.85rem;
  border-radius: 1rem;
  background-color: #f5f3ff;
  border: 1px solid #ddd6fe;
}

.aside-brand-lockup {
  display: flex;
  align-items: center;
  gap: 0.65rem;
  text-decoration: none;
  color: inherit;
}

.aside-logo-box {
  width: 32px;
  height: 32px;
  border-radius: 8px;
  background-color: #4c1d95;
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
  color: #4c1d95;
  line-height: 1.1;
  letter-spacing: -0.02em;
}

.aside-brand-sub {
  font-size: 0.65rem;
  color: #64748b;
  font-weight: 600;
}

.aside-close-btn {
  width: 36px;
  height: 36px;
  border-radius: 50%;
  border: 1px solid #e2e8f0;
  background-color: #ffffff;
  color: #64748b;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  touch-action: manipulation;
  transition: all 0.15s ease;
}

.aside-close-btn:hover,
.aside-close-btn:active {
  background-color: #f1f5f9;
  color: #0f172a;
  border-color: #cbd5e1;
}

.aside-nav-body {
  flex: 1;
  display: flex;
  flex-direction: column;
  padding: 1rem 0;
}

.aside-section-tag {
  font-size: 0.6875rem;
  text-transform: uppercase;
  letter-spacing: 0.1em;
  font-weight: 700;
  color: #94a3b8;
  padding: 0.35rem 0.5rem;
}

.mt-section {
  margin-top: 1rem;
}

.aside-links-group {
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
}

.aside-nav-item {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  min-height: 44px;
  padding: 0.65rem 0.85rem;
  border-radius: 0.5rem;
  font-size: 0.9375rem;
  font-weight: 600;
  color: #334155;
  text-decoration: none;
  touch-action: manipulation;
  transition: all 0.15s ease;
}

.aside-nav-icon {
  color: #64748b;
  flex-shrink: 0;
}

.aside-nav-label {
  flex: 1;
}

.aside-nav-item:hover {
  background-color: #f8fafc;
  color: #4c1d95;
}

.aside-nav-item:hover .aside-nav-icon {
  color: #4c1d95;
}

.aside-nav-item.active {
  background-color: #f5f3ff;
  color: #4c1d95;
  font-weight: 700;
}

.aside-nav-item.active .aside-nav-icon {
  color: #4c1d95;
}

.aside-active-dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background-color: #4c1d95;
  flex-shrink: 0;
}

.aside-demo-badge {
  font-size: 0.6875rem;
  font-weight: 700;
  text-transform: uppercase;
  background-color: #e0f2fe;
  color: #0369a1;
  padding: 0.1rem 0.45rem;
  border-radius: 9999px;
}

.aside-pdf-badge {
  font-size: 0.6875rem;
  font-weight: 700;
  text-transform: uppercase;
  background-color: #fef3c7;
  color: #b45309;
  padding: 0.1rem 0.45rem;
  border-radius: 9999px;
}

.aside-footer-card {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
  padding: 0.85rem;
  background-color: #f8fafc;
  border: 1px solid #e2e8f0;
  border-radius: 1rem;
}

.aside-footer-profile {
  display: flex;
  align-items: center;
  gap: 0.65rem;
  text-decoration: none;
  color: inherit;
  transition: opacity 0.15s ease;
  touch-action: manipulation;
}

.aside-footer-profile:hover {
  opacity: 0.85;
}

.aside-avatar-circle {
  width: 32px;
  height: 32px;
  border-radius: 50%;
  background-color: #ffffff;
  border: 1px solid #e2e8f0;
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
  min-width: 0;
}

.aside-profile-name {
  font-size: 0.8125rem;
  font-weight: 700;
  color: #0f172a;
  line-height: 1.2;
  display: flex;
  align-items: center;
  gap: 0.25rem;
}

.aside-ext-icon {
  color: #64748b;
  flex-shrink: 0;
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
  width: 100%;
  min-height: 44px;
  padding: 0.7rem 1rem;
  border-radius: 9999px;
  background-color: #4c1d95;
  color: #ffffff;
  font-size: 0.875rem;
  font-weight: 700;
  text-decoration: none;
  box-shadow: 0 4px 12px rgba(76, 29, 149, 0.25);
  touch-action: manipulation;
  transition: all 0.2s ease;
}

.aside-cta-btn:hover {
  background-color: #3b0764;
  transform: translateY(-1px);
}
</style>
