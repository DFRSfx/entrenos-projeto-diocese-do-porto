<script setup lang="ts">
import { ref, watch, onMounted, onUnmounted } from 'vue'
import { RouterLink, useRoute } from 'vue-router'
import { HeartHandshake, Menu, X, ArrowRight, Home, BookOpen, Users, ShieldCheck, Church, PhoneCall, LayoutDashboard, FileText, ExternalLink } from 'lucide-vue-next'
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

const toggleMobileMenu = () => { isMobileMenuOpen.value = !isMobileMenuOpen.value }
const closeMobileMenu = () => { isMobileMenuOpen.value = false }

const onKeyDown = (e: KeyboardEvent) => {
  if (e.key === 'Escape' && isMobileMenuOpen.value) closeMobileMenu()
}

watch(() => route.fullPath, () => closeMobileMenu())
watch(isMobileMenuOpen, (isOpen) => {
  if (typeof document !== 'undefined') document.body.style.overflow = isOpen ? 'hidden' : ''
})

onMounted(() => window.addEventListener('keydown', onKeyDown))
onUnmounted(() => {
  window.removeEventListener('keydown', onKeyDown)
  if (typeof document !== 'undefined') document.body.style.overflow = ''
})
</script>

<template>
  <header role="banner" class="site-header">
    <div class="main-bar">
      <div class="container main-bar-inner">
        <div class="logos-lockup">
          <RouterLink to="/" class="custom-brand-link" @click="closeMobileMenu">
            <img src="/logo1-rect.png" alt="Logótipo EntreNós" class="custom-header-logo-img" style="height: 60px;" />
          </RouterLink>
          <div class="logos-divider"><span>+</span></div>
          <a :href="SITE_INFO.gjsUrl" target="_blank" rel="noopener noreferrer" class="brand-item">
            <img :src="logoGjs" alt="Grupo de Jovens de Sermonde" class="gjs-logo-img" />
            <div class="brand-titles">
              <span class="gjs-name">Grupo de Jovens</span>
              <span class="gjs-sub">DE SERMONDE</span>
            </div>
          </a>
        </div>
        <nav class="desktop-nav">
          <ul>
            <li v-for="link in navLinks" :key="link.to">
              <RouterLink :to="link.to" :class="{ active: route.path === link.to }">{{ link.label }}</RouterLink>
            </li>
          </ul>
        </nav>
        <div class="header-actions">
          <RouterLink to="/participar#inscricao" class="header-pill-cta">
            <HeartHandshake :size="16" />
            <span>Quero ser Voluntário</span>
          </RouterLink>
          <button class="hamburger-btn" @click="toggleMobileMenu">
            <Menu v-if="!isMobileMenuOpen" :size="22" />
            <X v-else :size="22" />
          </button>
        </div>
      </div>
    </div>
  </header>
</template>

<style scoped>
.site-header { position: sticky; top: 0; z-index: 1000; background: #fff; border-bottom: 1px solid #e2e8f0; }
.main-bar-inner { display: flex; align-items: center; justify-content: space-between; min-height: 64px; }
.logos-lockup { display: flex; align-items: center; gap: 0.75rem; }
.custom-header-logo-img { height: 60px; object-fit: contain; }
.gjs-logo-img { height: 40px; }
.desktop-nav { display: flex; }
.header-pill-cta { display: inline-flex; align-items: center; gap: 0.4rem; background: #4c1d95; color: white; padding: 0.5rem 1rem; border-radius: 9999px; text-decoration: none; }
.hamburger-btn { display: none; }
@media (max-width: 1024px) { .desktop-nav { display: none; } .hamburger-btn { display: block; } }
</style>
