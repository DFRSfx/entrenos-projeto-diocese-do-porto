import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import { startPageTransition, finishPageTransition } from '@/services/navigationState'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  scrollBehavior(to, from, savedPosition) {
    if (savedPosition) {
      return savedPosition
    }
    if (to.hash) {
      return new Promise((resolve) => {
        setTimeout(() => {
          resolve({
            el: to.hash,
            behavior: 'smooth',
            top: 90
          })
        }, 80)
      })
    }
    return { top: 0 }
  },
  routes: [
    {
      path: '/',
      name: 'home',
      component: HomeView,
      meta: {
        title: 'EntreNós — Estar presente também é cuidar | Sermonde'
      }
    },
    {
      path: '/como-funciona',
      name: 'how-it-works',
      component: () => import('../views/HowItWorksView.vue'),
      meta: {
        title: 'Como Funciona | EntreNós — Sermonde'
      }
    },
    {
      path: '/seguranca',
      name: 'safety',
      component: () => import('../views/SafetyView.vue'),
      meta: {
        title: 'Segurança e Salvaguarda | EntreNós'
      }
    },
    {
      path: '/impacto',
      name: 'impact',
      component: () => import('../views/ImpactView.vue'),
      meta: {
        title: 'Metas e Impacto | EntreNós'
      }
    },
    {
      path: '/participar',
      name: 'participate',
      component: () => import('../views/ParticipateView.vue'),
      meta: {
        title: 'Participar como Voluntário | EntreNós'
      }
    },
    {
      path: '/pedir-apoio',
      name: 'request-support',
      component: () => import('../views/RequestSupportView.vue'),
      meta: {
        title: 'Pedir Apoio | EntreNós'
      }
    },
    {
      path: '/demo',
      name: 'demo',
      component: () => import('../views/DemoView.vue'),
      meta: {
        title: 'Demonstração de Funcionamento | EntreNós'
      }
    },
    {
      path: '/sobre',
      name: 'about',
      component: () => import('../views/AboutView.vue'),
      meta: {
        title: 'Sobre o Projeto e Sermonde | EntreNós'
      }
    },
    {
      path: '/:pathMatch(.*)*',
      redirect: '/'
    }
  ]
})

// Transição default de 1 segundo (1000ms) entre páginas para acessibilidade
router.beforeEach(async (to, from) => {
  // Ativar loader apenas quando estamos a mudar de página (paths diferentes) e não no primeiro arranque
  if (from.name && to.path !== from.path) {
    const rawTitle = (to.meta.title as string) || 'Página'
    const shortTitle = rawTitle.split('|')[0].replace(/—.*$/, '').trim()
    await startPageTransition(shortTitle, 1000)
  }
})

router.afterEach((to, from) => {
  const title = (to.meta.title as string) || 'EntreNós — Estar presente também é cuidar'
  document.title = title

  const shortTitle = title.split('|')[0].replace(/—.*$/, '').trim()

  if (to.path !== from.path) {
    finishPageTransition(shortTitle)

    // Gestão de foco e scroll acessível
    setTimeout(() => {
      if (to.hash) {
        const targetEl = document.querySelector(to.hash)
        if (targetEl) {
          targetEl.scrollIntoView({ behavior: 'smooth', block: 'start' })
          const focusable = targetEl.querySelector<HTMLElement>('input, button, [tabindex], h1, h2')
          if (focusable) {
            focusable.focus({ preventScroll: true })
          } else if (targetEl instanceof HTMLElement) {
            targetEl.setAttribute('tabindex', '-1')
            targetEl.focus({ preventScroll: true })
          }
          return
        }
      }

      // Se não houver hash, mover foco para o conteúdo principal
      const mainEl = document.getElementById('main-content')
      if (mainEl) {
        mainEl.focus({ preventScroll: true })
      }
    }, 120)
  } else if (to.hash) {
    // Navegação com âncora na mesma página (sem mudar de rota)
    setTimeout(() => {
      const targetEl = document.querySelector(to.hash)
      if (targetEl) {
        targetEl.scrollIntoView({ behavior: 'smooth', block: 'start' })
        const focusable = targetEl.querySelector<HTMLElement>('input, button, [tabindex], h1, h2')
        if (focusable) {
          focusable.focus({ preventScroll: true })
        }
      }
    }, 40)
  }
})

export default router
