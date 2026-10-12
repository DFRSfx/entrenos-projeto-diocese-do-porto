<script setup lang="ts">
import { ref } from 'vue'
import { RouterLink, useRoute } from 'vue-router'
import { NAVIGATION_ITEMS } from '@/data/siteContent'
import { Menu, X, HeartHandshake, Eye } from '@lucide/vue'

const route = useRoute()
const isMobileMenuOpen = ref(false)

const toggleMobileMenu = () => {
  isMobileMenuOpen.value = !isMobileMenuOpen.value
}

const closeMobileMenu = () => {
  isMobileMenuOpen.value = false
}
</script>

<template>
  <header class="app-header">
    <div class="top-announcement">
      <div class="container top-announcement-content">
        <span class="top-tag">Protótipo Demonstrativo</span>
        <span class="top-text">
          Concurso "Atreve-te a Sonhar!" · Grupo de Jovens de Sermonde
        </span>
        <RouterLink to="/demo" class="top-demo-link">
          <Eye :size="14" aria-hidden="true" />
          <span>Ver Demonstração</span>
        </RouterLink>
      </div>
    </div>

    <div class="container header-container">
      <div class="brand-wrapper">
        <RouterLink to="/" class="brand-link" @click="closeMobileMenu">
          <div class="brand-icon-wrapper" aria-hidden="true">
            <HeartHandshake :size="24" class="brand-icon" />
          </div>
          <div class="brand-info">
            <span class="brand-title">EntreNós</span>
            <span class="brand-subtitle">Rede de proximidade · Sermonde</span>
          </div>
        </RouterLink>
      </div>

      <nav class="desktop-nav" aria-label="Navegação principal">
        <ul class="nav-list">
          <li v-for="item in NAVIGATION_ITEMS" :key="item.to">
            <RouterLink
              :to="item.to"
              class="nav-link"
              :class="{ active: route.path === item.to }"
            >
              {{ item.label }}
            </RouterLink>
          </li>
        </ul>
      </nav>

      <div class="header-actions">
        <RouterLink to="/demo" class="btn btn-subtle demo-button">
          <Eye :size="18" aria-hidden="true" />
          <span>Ver Demonstração</span>
        </RouterLink>

        <button
          type="button"
          class="mobile-menu-toggle"
          :aria-expanded="isMobileMenuOpen"
          aria-label="Abrir ou fechar menu de navegação"
          @click="toggleMobileMenu"
        >
          <Menu v-if="!isMobileMenuOpen" :size="28" />
          <X v-else :size="28" />
        </button>
      </div>
    </div>

    <!-- Mobile Navigation Drawer -->
    <transition name="drawer-fade">
      <div
        v-if="isMobileMenuOpen"
        class="mobile-menu-backdrop"
        @click="closeMobileMenu"
      >
        <div class="mobile-menu-panel" @click.stop>
          <div class="mobile-menu-header">
            <span class="mobile-menu-title">Navegação</span>
            <button
              type="button"
              class="close-button"
              aria-label="Fechar menu"
              @click="closeMobileMenu"
            >
              <X :size="24" />
            </button>
          </div>

          <nav aria-label="Navegação móvel">
            <ul class="mobile-nav-list">
              <li v-for="item in NAVIGATION_ITEMS" :key="item.to">
                <RouterLink
                  :to="item.to"
                  class="mobile-nav-link"
                  :class="{ active: route.path === item.to }"
                  @click="closeMobileMenu"
                >
                  {{ item.label }}
                </RouterLink>
              </li>
              <li class="mobile-nav-divider"></li>
              <li>
                <RouterLink
                  to="/demo"
                  class="btn btn-primary mobile-demo-button"
                  @click="closeMobileMenu"
                >
                  <Eye :size="18" aria-hidden="true" />
                  <span>Ver Demonstração</span>
                </RouterLink>
              </li>
            </ul>
          </nav>
        </div>
      </div>
    </transition>
  </header>
</template>

<style scoped>
.app-header {
  position: sticky;
  top: 0;
  z-index: 100;
  background-color: rgba(252, 250, 253, 0.96);
  backdrop-filter: blur(12px);
  border-bottom: 1px solid var(--color-border);
}

.top-announcement {
  background-color: var(--color-primary-dark);
  color: #ffffff;
  font-size: 0.8125rem;
  padding: 0.35rem 0;
}

.top-announcement-content {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.75rem;
}

.top-tag {
  background-color: rgba(255, 255, 255, 0.2);
  color: #ffffff;
  padding: 0.15rem 0.5rem;
  border-radius: var(--radius-full);
  font-weight: 700;
  font-size: 0.75rem;
  letter-spacing: 0.03em;
  text-transform: uppercase;
}

.top-text {
  flex: 1;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  color: #f3ebf8;
}

.top-demo-link {
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  color: #ffccd5;
  text-decoration: none;
  font-weight: 600;
}

.top-demo-link:hover {
  color: #ffffff;
  text-decoration: underline;
}

.header-container {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding-top: 0.85rem;
  padding-bottom: 0.85rem;
  gap: 1.5rem;
}

.brand-wrapper {
  display: flex;
  align-items: center;
}

.brand-link {
  display: flex;
  align-items: center;
  gap: 0.85rem;
  text-decoration: none;
  color: inherit;
}

.brand-icon-wrapper {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 44px;
  height: 44px;
  border-radius: 12px;
  background: linear-gradient(135deg, var(--color-primary), var(--color-accent));
  color: #ffffff;
  box-shadow: 0 4px 12px rgba(91, 42, 134, 0.2);
}

.brand-info {
  display: flex;
  flex-direction: column;
}

.brand-title {
  font-family: var(--font-display);
  font-size: 1.375rem;
  font-weight: 800;
  color: var(--color-primary);
  line-height: 1.1;
  letter-spacing: -0.02em;
}

.brand-subtitle {
  font-size: 0.8125rem;
  color: var(--color-text-muted);
  font-weight: 500;
}

.desktop-nav {
  display: none;
}

.nav-list {
  display: flex;
  align-items: center;
  gap: 1.25rem;
  list-style: none;
  margin: 0;
  padding: 0;
}

.nav-link {
  text-decoration: none;
  font-weight: 600;
  font-size: 0.95rem;
  color: var(--color-text);
  padding: 0.5rem 0.25rem;
  border-bottom: 2px solid transparent;
  transition: all 0.2s ease;
}

.nav-link:hover {
  color: var(--color-accent);
}

.nav-link.active {
  color: var(--color-primary);
  border-bottom-color: var(--color-accent);
}

.header-actions {
  display: flex;
  align-items: center;
  gap: 0.75rem;
}

.demo-button {
  display: none;
  font-size: 0.875rem;
  padding: 0.5rem 1rem;
}

.mobile-menu-toggle {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 44px;
  height: 44px;
  border-radius: var(--radius-sm);
  color: var(--color-primary);
  background-color: var(--color-surface);
  border: 1px solid var(--color-border);
}

.mobile-menu-backdrop {
  position: fixed;
  inset: 0;
  background-color: rgba(37, 25, 45, 0.5);
  backdrop-filter: blur(4px);
  z-index: 200;
  display: flex;
  justify-content: flex-end;
}

.mobile-menu-panel {
  width: 82%;
  max-width: 340px;
  background-color: var(--color-surface);
  height: 100%;
  padding: 1.5rem;
  display: flex;
  flex-direction: column;
  box-shadow: var(--shadow-lg);
  overflow-y: auto;
}

.mobile-menu-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 1.5rem;
  padding-bottom: 0.75rem;
  border-bottom: 1px solid var(--color-border);
}

.mobile-menu-title {
  font-family: var(--font-display);
  font-weight: 700;
  font-size: 1.125rem;
  color: var(--color-primary);
}

.close-button {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 40px;
  height: 40px;
  border-radius: var(--radius-sm);
  color: var(--color-text-muted);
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
  display: block;
  text-decoration: none;
  font-weight: 600;
  font-size: 1.05rem;
  padding: 0.75rem 1rem;
  border-radius: var(--radius-sm);
  color: var(--color-text);
  transition: background-color 0.2s ease, color 0.2s ease;
}

.mobile-nav-link:hover,
.mobile-nav-link.active {
  background-color: var(--color-accent-subtle);
  color: var(--color-accent-dark);
}

.mobile-nav-divider {
  height: 1px;
  background-color: var(--color-border);
  margin: 1rem 0;
}

.mobile-demo-button {
  width: 100%;
}

@media (min-width: 900px) {
  .desktop-nav {
    display: block;
  }

  .demo-button {
    display: inline-flex;
  }

  .mobile-menu-toggle {
    display: none;
  }
}
</style>
