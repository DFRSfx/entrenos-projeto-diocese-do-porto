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
    <div class="top-bar">
      <div class="container top-bar-inner">
        <p class="top-bar-text">
          <span class="desktop-text">Diocese do Porto · Paróquia de São Pedro de Sermonde · Concurso <em>«Atreve-te a Sonhar!»</em></span>
          <span class="mobile-text">Sermonde · Atreve-te a Sonhar!</span>
        </p>
        <RouterLink to="/demo" class="top-bar-demo-link">
          <span class="demo-full">Área de Demonstração</span>
          <span class="demo-short">Demo</span>
          <ArrowRight :size="12" aria-hidden="true" />
        </RouterLink>
      </div>
    </div>

    <div class="main-bar">
      <div class="container main-bar-inner">
        <div class="logos-lockup">
          <RouterLink to="/" class="custom-brand-link" @click="closeMobileMenu" aria-label="EntreNós — Voltar à página inicial">
            <img src="/logo1-rect.png" alt="Logótipo EntreNós" class="custom-header-logo-img" />
          </RouterLink>
          <div class="logos-divider" aria-hidden="true"><span>+</span></div>
          <a :href="SITE_INFO.gjsUrl" target="_blank" rel="noopener noreferrer" class="brand-item brand-gjs" aria-label="Grupo de Jovens de Sermonde">
            <img :src="logoGjs" alt="Grupo de Jovens de Sermonde" class="gjs-logo-img" />
            <div class="brand-titles gjs-titles">
              <span class="gjs-name">Grupo de Jovens</span>
              <span class="gjs-sub">DE SERMONDE</span>
            </div>
          </a>
        </div>

        <nav class="desktop-nav" aria-label="Navegação principal">
          <ul class="nav-menu">
            <li v-for="link in navLinks" :key="link.to">
              <RouterLink :to="link.to" class="nav-item" :class="{ active: route.path === link.to }">{{ link.label }}</RouterLink>
            </li>
          </ul>
        </nav>

        <div class="header-actions">
          <RouterLink to="/participar#inscricao" class="header-pill-cta">
            <HeartHandshake :size="16" aria-hidden="true" />
            <span class="cta-text">Quero ser Voluntário</span>
          </RouterLink>
          <button type="button" class="hamburger-btn" :aria-expanded="isMobileMenuOpen" aria-label="Menu" @click="toggleMobileMenu">
            <Menu v-if="!isMobileMenuOpen" :size="22" />
            <X v-else :size="22" />
          </button>
        </div>
      </div>
    </div>

    <Transition name="fade">
      <div v-if="isMobileMenuOpen" class="aside-backdrop" @click="closeMobileMenu" />
    </Transition>

    <aside id="mobile-nav-drawer" class="aside-drawer" :class="{ 'is-open': isMobileMenuOpen }" role="dialog" aria-modal="true">
      <div class="aside-top">
        <RouterLink to="/" class="aside-brand" @click="closeMobileMenu">
          <img src="/logo1-rect.png" alt="EntreNós" class="aside-logo" />
        </RouterLink>
        <button type="button" class="aside-close" @click="closeMobileMenu"><X :size="18" /></button>
      </div>
      <nav class="aside-nav">
        <RouterLink v-for="link in navLinks" :key="link.to" :to="link.to" class="aside-item" :class="{ active: route.path === link.to }" @click="closeMobileMenu">
          <component :is="link.icon" :size="18" />
          <span>{{ link.label }}</span>
        </RouterLink>
        <RouterLink to="/demo" class="aside-item" @click="closeMobileMenu">
          <LayoutDashboard :size="18" />
          <span>Área de Demonstração</span>
        </RouterLink>
        <a href="/Projeto_EntreNos_Grupo_Jovens_Sermonde.pdf" target="_blank" rel="noopener noreferrer" class="aside-item" @click="closeMobileMenu">
          <FileText :size="18" />
          <span>Dossiê do Projeto (PDF)</span>
        </a>
      </nav>
      <div class="aside-footer">
        <a :href="SITE_INFO.gjsUrl" target="_blank" rel="noopener noreferrer" class="aside-gjs">
          <img :src="logoGjs" alt="" class="aside-gjs-img" />
          <div>
            <div class="aside-gjs-name">Grupo de Jovens de Sermonde <ExternalLink :size="11" /></div>
            <div class="aside-gjs-sub">Paróquia de Sermonde · Diocese do Porto</div>
          </div>
        </a>
        <RouterLink to="/participar#inscricao" class="aside-cta" @click="closeMobileMenu">
          <span>Quero ser Voluntário</span>
          <ArrowRight :size="15" />
        </RouterLink>
      </div>
    </aside>
  </header>
</template>

<style scoped>
.site-header { position: sticky; top: 0; z-index: 1000; background: #fff; border-bottom: 1px solid #e2e8f0; width: 100%; }
.top-bar { background: #3b0764; color: #f5f3ff; font-size: 0.75rem; padding: 0.35rem 0; }
.top-bar-inner { display: flex; justify-content: space-between; align-items: center; gap: 0.5rem; max-width: 1200px; margin: 0 auto; padding: 0 1rem; }
.top-bar-text { margin: 0; color: #e9d5ff; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.desktop-text { display: none; }
.mobile-text { display: inline; }
.top-bar-demo-link { display: inline-flex; align-items: center; gap: 0.25rem; color: #fff; background: rgba(255,255,255,0.14); padding: 0.2rem 0.55rem; border-radius: 9999px; text-decoration: none; font-weight: 600; white-space: nowrap; flex-shrink: 0; }
.demo-full { display: none; }
.demo-short { display: inline; }
@media (min-width: 640px) { .desktop-text { display: inline; } .mobile-text { display: none; } .demo-full { display: inline; } .demo-short { display: none; } }
.main-bar { padding: 0.45rem 0; background: #fff; }
.main-bar-inner { display: flex; align-items: center; justify-content: space-between; gap: 0.5rem; max-width: 1200px; margin: 0 auto; padding: 0 1rem; min-height: 56px; }
.logos-lockup { display: flex; align-items: center; gap: 0.4rem; min-width: 0; flex: 1; }
.custom-brand-link { display: flex; align-items: center; flex-shrink: 0; text-decoration: none; }
.custom-header-logo-img { height: 42px; width: auto; max-width: 90px; object-fit: contain; display: block; }
.logos-divider { flex-shrink: 0; color: #94a3b8; font-weight: 600; font-size: 0.9rem; }
.brand-item.brand-gjs { display: flex; align-items: center; gap: 0.35rem; text-decoration: none; color: inherit; min-width: 0; }
.gjs-logo-img { height: 36px; width: auto; flex-shrink: 0; object-fit: contain; }
.gjs-titles { display: flex; flex-direction: column; min-width: 0; line-height: 1.1; }
.gjs-name { font-size: 0.75rem; font-weight: 700; color: #0f172a; white-space: nowrap; }
.gjs-sub { font-size: 0.6rem; font-weight: 600; letter-spacing: 0.04em; color: #64748b; white-space: nowrap; }
@media (min-width: 480px) { .custom-header-logo-img { height: 48px; max-width: 110px; } .gjs-logo-img { height: 40px; } .gjs-name { font-size: 0.8rem; } .logos-lockup { gap: 0.55rem; } }
@media (min-width: 768px) { .custom-header-logo-img { height: 56px; max-width: 160px; } .gjs-logo-img { height: 44px; } .gjs-name { font-size: 0.875rem; } .gjs-sub { font-size: 0.65rem; } .logos-lockup { gap: 0.75rem; } .main-bar-inner { min-height: 64px; } }
@media (min-width: 1024px) { .custom-header-logo-img { height: 60px; max-width: 200px; } }
.desktop-nav { display: none; }
.nav-menu { display: flex; list-style: none; margin: 0; padding: 0; gap: 0.75rem; }
.nav-item { text-decoration: none; color: #0f172a; font-weight: 500; font-size: 0.9rem; }
.nav-item.active { color: #4c1d95; font-weight: 700; }
@media (min-width: 1024px) { .desktop-nav { display: block; } }
.header-actions { display: flex; align-items: center; gap: 0.5rem; flex-shrink: 0; }
.header-pill-cta { display: none; align-items: center; gap: 0.35rem; background: #4c1d95; color: #fff; padding: 0.45rem 0.9rem; border-radius: 9999px; text-decoration: none; font-weight: 600; font-size: 0.85rem; white-space: nowrap; }
@media (min-width: 640px) { .header-pill-cta { display: inline-flex; } }
.hamburger-btn { display: flex; align-items: center; justify-content: center; width: 40px; height: 40px; background: none; border: 1px solid #e2e8f0; border-radius: 8px; cursor: pointer; color: #0f172a; }
@media (min-width: 1024px) { .hamburger-btn { display: none; } }
.aside-backdrop { position: fixed; inset: 0; background: rgba(15, 23, 42, 0.4); z-index: 1001; }
.aside-drawer { position: fixed; top: 0; right: 0; width: min(320px, 88vw); height: 100%; background: #fff; z-index: 1002; transform: translateX(100%); transition: transform 0.25s ease; display: flex; flex-direction: column; box-shadow: -4px 0 24px rgba(0,0,0,0.1); }
.aside-drawer.is-open { transform: translateX(0); }
.aside-top { display: flex; align-items: center; justify-content: space-between; padding: 1rem; border-bottom: 1px solid #e2e8f0; }
.aside-logo { height: 40px; width: auto; }
.aside-close { background: none; border: none; cursor: pointer; padding: 0.4rem; }
.aside-nav { flex: 1; overflow-y: auto; padding: 0.75rem 0; }
.aside-item { display: flex; align-items: center; gap: 0.75rem; padding: 0.75rem 1.25rem; text-decoration: none; color: #0f172a; font-weight: 500; }
.aside-item.active { background: #f5f3ff; color: #4c1d95; }
.aside-footer { padding: 1rem; border-top: 1px solid #e2e8f0; }
.aside-gjs { display: flex; align-items: center; gap: 0.6rem; text-decoration: none; color: inherit; margin-bottom: 0.75rem; }
.aside-gjs-img { height: 36px; width: auto; border-radius: 50%; }
.aside-gjs-name { font-weight: 600; font-size: 0.85rem; display: flex; align-items: center; gap: 0.25rem; }
.aside-gjs-sub { font-size: 0.7rem; color: #64748b; }
.aside-cta { display: flex; align-items: center; justify-content: center; gap: 0.4rem; background: #4c1d95; color: #fff; padding: 0.7rem 1rem; border-radius: 9999px; text-decoration: none; font-weight: 600; }
.fade-enter-active, .fade-leave-active { transition: opacity 0.2s; }
.fade-enter-from, .fade-leave-to { opacity: 0; }
</style>
