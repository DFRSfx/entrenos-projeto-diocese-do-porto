import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  scrollBehavior(_to, _from, savedPosition) {
    if (savedPosition) {
      return savedPosition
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

router.afterEach((to) => {
  const title = (to.meta.title as string) || 'EntreNós — Estar presente também é cuidar'
  document.title = title
})

export default router
