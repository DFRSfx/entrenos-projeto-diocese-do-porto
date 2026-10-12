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
      component: HomeView
    },
    {
      path: '/como-funciona',
      name: 'how-it-works',
      component: () => import('../views/HowItWorksView.vue')
    },
    {
      path: '/seguranca',
      name: 'safety',
      component: () => import('../views/SafetyView.vue')
    },
    {
      path: '/impacto',
      name: 'impact',
      component: () => import('../views/ImpactView.vue')
    },
    {
      path: '/participar',
      name: 'participate',
      component: () => import('../views/ParticipateView.vue')
    },
    {
      path: '/pedir-apoio',
      name: 'request-support',
      component: () => import('../views/RequestSupportView.vue')
    },
    {
      path: '/demo',
      name: 'demo',
      component: () => import('../views/DemoView.vue')
    },
    {
      path: '/sobre',
      name: 'about',
      component: () => import('../views/AboutView.vue')
    },
    {
      path: '/:pathMatch(.*)*',
      redirect: '/'
    }
  ]
})

export default router
