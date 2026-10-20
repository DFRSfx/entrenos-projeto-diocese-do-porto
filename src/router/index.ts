import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import { startPageTransition, finishPageTransition } from '@/services/navigationState'
import { updatePageSeo, type RouteSeoMeta } from '@/services/seo'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  scrollBehavior(to, from, savedPosition) {
    if (savedPosition) {
      return savedPosition
    }
    if (to.hash) {
      return {
        el: to.hash,
        behavior: 'smooth',
        top: 80
      }
    }
    return { top: 0, behavior: 'instant' }
  },
  routes: [
    // 1. Início (A Ideia e Missão)
    {
      path: '/',
      name: 'home',
      component: HomeView,
      meta: {
        title: 'EntreNós — Estar presente também é cuidar | Sermonde, Diocese do Porto',
        description:
          'Projeto comunitário e intergeracional da Paróquia de São Pedro de Sermonde e Grupo de Jovens, no âmbito do concurso diocesano «Atreve-te a Sonhar!». Combate ao isolamento social dos seniores através da proximidade voluntária jovem.',
        keywords:
          'EntreNós, Sermonde, Diocese do Porto, Atreve-te a Sonhar, voluntariado jovem, apoio a idosos, combate ao isolamento, Paróquia Sermonde',
        ogTitle: 'EntreNós — Estar presente também é cuidar | Sermonde',
        ogDescription:
          'Candidatura da Paróquia de São Pedro de Sermonde ao concurso diocesano Atreve-te a Sonhar!. Unindo jovens e seniores contra o isolamento social.'
      }
    },
    // 2. O Projeto (Como Funciona, 12 Workshops, Fases em Escada e Salvaguarda)
    {
      path: '/como-funciona',
      name: 'how-it-works',
      component: () => import('../views/HowItWorksView.vue'),
      meta: {
        title: 'O Projeto — Como Funciona | EntreNós — Sermonde, Diocese do Porto',
        description:
          'Conhece o modelo operacional do EntreNós: 12 workshops no Centro Social com 4 entidades parceiras, 4 fases em escada e salvaguarda comunitária.',
        keywords:
          'o projeto, como funciona, workshops sermonde, fases planeamento, inclusão digital seniores, salvaguarda',
        ogTitle: 'O Projeto EntreNós | Metodologia e Workshops',
        ogDescription:
          'Descobre como funciona a rede de proximidade intergeracional que liga a juventude aos mais velhos em São Pedro de Sermonde.'
      }
    },
    // 3. Participar (Jovens Voluntários e Inscrição/Apoio a Seniores)
    {
      path: '/participar',
      name: 'participate',
      component: () => import('../views/ParticipateView.vue'),
      meta: {
        title: 'Participar no EntreNós — Voluntariado & Inscrições | Sermonde',
        description:
          'Junta-te ao EntreNós em Sermonde: voluntariado jovem acolhedor ou inscrição e sugestão de familiares seniores para os 12 workshops gratuitos.',
        keywords:
          'participar voluntariado, voluntários sermonde, inscrever sénior, apoio idosos sermonde, workshops gratuitos',
        ogTitle: 'Participar no EntreNós | Voluntariado e Inscrições',
        ogDescription:
          'Faz parte da transformação comunitária de Sermonde: junta-te como voluntário ou inscreve um sénior familiar.'
      }
    },
    // 4. Demonstração Interativa (Consola Operacional com Tablet Scroll Effect)
    {
      path: '/demo',
      name: 'demo',
      component: () => import('../views/DemoView.vue'),
      meta: {
        title: 'Consola de Demonstração e Simulador | EntreNós — Sermonde',
        description:
          'Explora o simulador interativo de planeamento dos 12 workshops do EntreNós com dados de demonstração no Centro Social de Sermonde.',
        keywords:
          'demonstração operacional, simulador piloto, consola workshops, sermonde',
        ogTitle: 'Consola de Demonstração | EntreNós',
        ogDescription:
          'Simulador de planeamento e acompanhamento das 12 sessões no Centro Social de Sermonde.'
      }
    },
    // Redirecionamentos de Consolidação (Garante que nenhuma ligação existente falha)
    {
      path: '/pedir-apoio',
      redirect: { path: '/participar', query: { modo: 'apoio' } }
    },
    {
      path: '/impacto',
      redirect: '/como-funciona'
    },
    {
      path: '/sobre',
      redirect: '/como-funciona'
    },
    {
      path: '/seguranca',
      redirect: '/como-funciona'
    },
    {
      path: '/:pathMatch(.*)*',
      redirect: '/'
    }
  ]
})

// Transição com Loader Suave de Página
router.beforeEach(async (to, from) => {
  if (from.name && to.path !== from.path) {
    const rawTitle = (to.meta.title as string) || 'Página'
    const shortTitle = rawTitle.split('|')[0].replace(/—.*$/, '').trim()
    await startPageTransition(shortTitle, 700)
  }
})

router.afterEach((to, from) => {
  const seoMeta: RouteSeoMeta = {
    title: (to.meta.title as string) || 'EntreNós — Estar presente também é cuidar | Sermonde',
    description: to.meta.description as string | undefined,
    keywords: to.meta.keywords as string | undefined,
    ogTitle: to.meta.ogTitle as string | undefined,
    ogDescription: to.meta.ogDescription as string | undefined
  }
  updatePageSeo(seoMeta, to.path)

  const shortTitle = seoMeta.title.split('|')[0].replace(/—.*$/, '').trim()

  if (to.path !== from.path) {
    finishPageTransition(shortTitle)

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

      const mainEl = document.getElementById('main-content')
      if (mainEl) {
        mainEl.focus({ preventScroll: true })
      }
    }, 50)
  }
})

export default router
