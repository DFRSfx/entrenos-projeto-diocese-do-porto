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
    return { top: 0, behavior: 'smooth' }
  },
  routes: [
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
    {
      path: '/como-funciona',
      name: 'how-it-works',
      component: () => import('../views/HowItWorksView.vue'),
      meta: {
        title: 'Como Funciona o Projeto | EntreNós — Sermonde, Diocese do Porto',
        description:
          'Conhece o modelo operacional do EntreNós em 4 passos: sinalização comunitária, validação técnica, emparelhamento intergeracional e visitas semanais estruturadas.',
        keywords:
          'como funciona, passos voluntariado, sinalização idosos, emparelhamento intergeracional, visitas domiciliárias, Sermonde',
        ogTitle: 'Como Funciona o EntreNós | Passo a Passo do Projeto',
        ogDescription:
          'Descobre como funciona a rede de proximidade intergeracional que liga a juventude aos mais velhos em São Pedro de Sermonde.'
      }
    },
    {
      path: '/participar',
      name: 'participate',
      component: () => import('../views/ParticipateView.vue'),
      meta: {
        title: 'Quero Ser Voluntário — Inscrição | EntreNós — Sermonde',
        description:
          'Junta-te à equipa de voluntários do EntreNós. Candidata-te e faz a diferença na vida dos seniores de Sermonde com formação, acompanhamento contínuo e seguro.',
        keywords:
          'inscrição voluntariado, voluntários Sermonde, ser voluntário, jovens Sermonde, voluntariado pastoral, apoio seniores',
        ogTitle: 'Torna-te Voluntário EntreNós | Paróquia de Sermonde',
        ogDescription:
          'Faz parte da transformação de Sermonde: inscreve-te no voluntariado jovem de proximidade intergeracional.'
      }
    },
    {
      path: '/pedir-apoio',
      name: 'request-support',
      component: () => import('../views/RequestSupportView.vue'),
      meta: {
        title: 'Pedir Apoio ou Sinalizar Sénior | EntreNós — Paróquia de Sermonde',
        description:
          'Precisas de apoio ou conheces algum idoso isolado em Sermonde? Sinaliza com total confidencialidade e segurança à Paróquia de Sermonde.',
        keywords:
          'pedir apoio, sinalizar idoso, isolamento idosos Sermonde, contacto EntreNós, assistência paroquial Sermonde',
        ogTitle: 'Pedir Apoio ou Sinalizar Situação | EntreNós Sermonde',
        ogDescription:
          'Canal seguro e confidencial para solicitar acompanhamento ou sinalizar um vizinho sénior em situação de solidão.'
      }
    },
    {
      path: '/seguranca',
      name: 'safety',
      component: () => import('../views/SafetyView.vue'),
      meta: {
        title: 'Protocolo de Segurança e Proteção | EntreNós — Sermonde',
        description:
          'Segurança rigorosa em primeiro lugar: verificação de voluntários, código de conduta, seguro de acidentes pessoais e acompanhamento com os Serviços Paroquiais.',
        keywords:
          'segurança voluntariado, proteção seniores, código conduta, seguro voluntariado, RGPD pastoral, Sermonde',
        ogTitle: 'Compromisso com a Segurança e Proteção | EntreNós',
        ogDescription:
          'Conhece o protocolo ético, salvaguarda de dados e medidas de proteção integral para idosos e voluntários em Sermonde.'
      }
    },
    {
      path: '/impacto',
      name: 'impact',
      component: () => import('../views/ImpactView.vue'),
      meta: {
        title: 'Impacto Esperado e Indicadores | EntreNós — Sermonde',
        description:
          'Metas mensuráveis e impacto comunitário do projeto-piloto EntreNós: redução da solidão, reforço da coesão intergeracional e bem-estar em Sermonde.',
        keywords:
          'impacto comunitário, métricas voluntariado, combate solidão, indicadores Sermonde, Atreve-te a Sonhar',
        ogTitle: 'Impacto Social e Humano do EntreNós | Sermonde',
        ogDescription:
          'Descobre os objetivos mensuráveis e a pegada solidária do EntreNós na comunidade de São Pedro de Sermonde.'
      }
    },
    {
      path: '/demo',
      name: 'demo',
      component: () => import('../views/DemoView.vue'),
      meta: {
        title: 'Demonstração e Consola Operacional | EntreNós — Sermonde',
        description:
          'Explora o simulador operacional da Paróquia de Sermonde para acompanhamento de visitas, sinalizações validadas e métricas do projeto-piloto.',
        keywords:
          'demonstração operacional, simulador piloto, consola paroquial, gestão voluntariado, Sermonde',
        ogTitle: 'Consola Operacional de Demonstração | EntreNós',
        ogDescription:
          'Visão em tempo real das atividades, sinalizações e acompanhamentos simulados do piloto em Sermonde.'
      }
    },
    {
      path: '/sobre',
      name: 'about',
      component: () => import('../views/AboutView.vue'),
      meta: {
        title: 'Sobre o Projeto e Sermonde | EntreNós — Diocese do Porto',
        description:
          'Conhece a génese do EntreNós, a identidade da Paróquia de São Pedro de Sermonde, o Grupo de Jovens e a candidatura diocesana ao concurso Atreve-te a Sonhar!.',
        keywords:
          'sobre EntreNós, história Sermonde, Grupo de Jovens Sermonde, São Pedro de Sermonde, Pastoral Social Diocese do Porto',
        ogTitle: 'Sobre o Projeto e Sermonde | EntreNós',
        ogDescription:
          'Nascido da juventude de Sermonde para a nossa terra: conhece o enquadramento comunitário do projeto.'
      }
    },
    // ========================================================================
    // Rotas de Teste dos 4 Novos Logótipos do Cabeçalho
    // ========================================================================
    {
      path: '/header1',
      name: 'header1',
      component: () => import('../views/HeaderTestView.vue'),
      meta: {
        headerLogo: 1,
        title: 'Teste de Logótipo #1 no Cabeçalho | EntreNós',
        description: 'Pré-visualização do cabeçalho com a Opção 1 de logótipo EntreNós.',
        isHeaderTest: true
      }
    },
    {
      path: '/header2',
      name: 'header2',
      component: () => import('../views/HeaderTestView.vue'),
      meta: {
        headerLogo: 2,
        title: 'Teste de Logótipo #2 no Cabeçalho | EntreNós',
        description: 'Pré-visualização do cabeçalho com a Opção 2 de logótipo EntreNós.',
        isHeaderTest: true
      }
    },
    {
      path: '/header3',
      name: 'header3',
      component: () => import('../views/HeaderTestView.vue'),
      meta: {
        headerLogo: 3,
        title: 'Teste de Logótipo #3 no Cabeçalho | EntreNós',
        description: 'Pré-visualização do cabeçalho com a Opção 3 de logótipo EntreNós.',
        isHeaderTest: true
      }
    },
    {
      path: '/header4',
      name: 'header4',
      component: () => import('../views/HeaderTestView.vue'),
      meta: {
        headerLogo: 4,
        title: 'Teste de Logótipo #4 no Cabeçalho | EntreNós',
        description: 'Pré-visualização do cabeçalho com a Opção 4 de logótipo EntreNós.',
        isHeaderTest: true
      }
    },
    {
      path: '/header-comparar',
      name: 'header-compare',
      component: () => import('../views/HeaderComparisonView.vue'),
      meta: {
        title: 'Comparação dos 4 Logótipos | EntreNós',
        description: 'Comparação lado a lado das 4 opções de logótipos e simulação em tempo real.',
        isHeaderTest: true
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
  // Se estiver a alternar entre rotas de teste do header, transição instantânea sem delay
  if (to.path.startsWith('/header') && from.path.startsWith('/header')) {
    return
  }

  // Ativar loader apenas quando estamos a mudar de página (paths diferentes) e não no primeiro arranque
  if (from.name && to.path !== from.path) {
    const rawTitle = (to.meta.title as string) || 'Página'
    const shortTitle = rawTitle.split('|')[0].replace(/—.*$/, '').trim()
    await startPageTransition(shortTitle, 1000)
  }
})

router.afterEach((to, from) => {
  // 1. Atualizar Metadados de SEO (Title, Canonical, Description, Keywords, OG, Twitter, Breadcrumbs)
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

      // Se não há hash, foca o conteúdo principal
      const mainEl = document.getElementById('main-content')
      if (mainEl) {
        mainEl.focus({ preventScroll: true })
      }
    }, 100)
  }
})

export default router
