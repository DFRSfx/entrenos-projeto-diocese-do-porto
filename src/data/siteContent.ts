// Configuração e Conteúdo Oficial do Projeto EntreNós
// Fonte: Documento Oficial de Candidatura (PDF) — Concurso «Atreve-te a Sonhar!» (4.ª edição)
// Entidades: Secretariado da Pastoral Social da Diocese do Porto · Paróquia de Sermonde (São Pedro) · Grupo de Jovens de Sermonde

import type { NavigationItem, PilotMetric, HowItWorksStep, SafetyRule, OdsItem, CommunityPartner } from '@/types'

export const NAVIGATION_ITEMS: NavigationItem[] = [
  { label: 'Início', to: '/' },
  { label: 'Como funciona', to: '/como-funciona' },
  { label: 'Impacto', to: '/impacto' },
  { label: 'Segurança', to: '/seguranca' },
  { label: 'Participar', to: '/participar' },
  { label: 'Sobre o projeto', to: '/sobre' }
]

export const SITE_INFO = {
  name: 'EntreNós',
  tagline: 'Rede de proximidade para combater a solidão e a exclusão digital',
  group: 'Grupo de Jovens de Sermonde',
  gjsUrl: 'https://paroquia.sermonde.pt/grupodejovens',
  parish: 'Paróquia de Sermonde',
  church: 'Igreja Paroquial de Sermonde',
  address: 'R. Igreja, 4415-106 Sermonde',
  mapsUrl: 'https://www.google.com/maps/place//data=!4m2!3m1!1s0xd247bfcaf9e2753:0xa4005dea4606d5e9?sa=X&ved=1t:8290&ictx=111',
  diocese: 'Diocese do Porto',
  promoter: 'Secretariado da Pastoral Social da Diocese do Porto',
  program: 'Atreve-te a Sonhar! — 4.ª edição',
  location: 'Sermonde, Vila Nova de Gaia',
  email: 'paroquia@sermonde.pt',
  description:
    'Proposta de intervenção comunitária destinada a combater a solidão e a exclusão digital de pessoas idosas, concebida pelo Grupo de Jovens de Sermonde no âmbito da 4.ª edição do concurso de ideias «Atreve-te a Sonhar!» do Secretariado da Pastoral Social da Diocese do Porto.',
  links: {
    diocese: 'https://www.diocese-porto.pt',
    parish: 'https://www.google.com/maps/place//data=!4m2!3m1!1s0xd247bfcaf9e2753:0xa4005dea4606d5e9?sa=X&ved=1t:8290&ictx=111',
    maps: 'https://www.google.com/maps/place//data=!4m2!3m1!1s0xd247bfcaf9e2753:0xa4005dea4606d5e9?sa=X&ved=1t:8290&ictx=111',
    gjs: 'https://paroquia.sermonde.pt/grupodejovens'
  }
}

// 1. Enquadramento e Missão (Página 2, Secção 1 do PDF)
export const CORE_MISSION = {
  title: 'Enquadramento & Missão',
  summary:
    'O EntreNós é uma proposta de intervenção comunitária destinada a combater a solidão e a exclusão digital de pessoas idosas na comunidade de Sermonde.',
  highlight:
    'A iniciativa aproxima jovens voluntários, instituições sociais, paróquia e entidades locais, criando uma rede simples de acompanhamento e apoio de proximidade.',
  humanFirst:
    'O centro do projeto será o contacto humano: conversar, acompanhar, ensinar, ouvir e criar relações de confiança. A tecnologia será apenas um instrumento para aproximar gerações e facilitar o acesso a serviços úteis.'
}

// 2. Problema Identificado (Página 2, Secção 2 do PDF)
export const PROBLEM_STATEMENT = {
  title: 'Problema Identificado na Comunidade',
  description:
    'Na comunidade de Sermonde existem pessoas idosas que vivem sozinhas, têm pouco contacto regular ou sentem dificuldades na utilização do telemóvel e dos serviços digitais. Ao mesmo tempo, há jovens com disponibilidade e competências que podem ser colocadas ao serviço do outro.',
  aspects: [
    'Pessoas idosas que vivem sozinhas ou em situação de isolamento social',
    'Pouco contacto relacional e afetivo no dia a dia (pobreza relacional)',
    'Dificuldades na utilização do telemóvel e no acesso a serviços digitais básicos',
    'Jovens locais com disponibilidade e talento que procuram causas sociais concretas'
  ]
}

// 3. Solução Proposta: Apoio Humano + Apoio Digital (Página 2 e 3, Secção 3 do PDF)
export const PROPOSED_SOLUTION = {
  title: 'Solução Proposta',
  humanSupport: {
    title: 'Apoio Humano',
    items: [
      'Visitas e companhia presencial',
      'Conversas e escuta de memórias de vida',
      'Caminhadas e passeios de proximidade',
      'Atividades de convívio intergeracional'
    ]
  },
  digitalSupport: {
    title: 'Apoio Digital Prático',
    items: [
      'Ajuda prática a aprender a utilizar o telemóvel',
      'Realização de chamadas e videochamadas com a família',
      'Acesso seguro a serviços online úteis',
      'Sensibilização descomplicada para a segurança digital'
    ]
  },
  requestChannels:
    'Os pedidos de apoio podem ser realizados online, por telefone ou presencialmente através das entidades envolvidas.'
}

// 4. O que distingue o EntreNós & Kit EntreNós (Páginas 3 e 4 do PDF)
export const WHAT_SETS_APART = [
  {
    title: 'Relação Intergeracional Bidirecional',
    description:
      'Os jovens apoiam as pessoas idosas, mas também aprendem com as suas histórias, conhecimentos e experiências de vida.'
  },
  {
    title: 'Contacto Humano no Centro',
    description:
      'A tecnologia é encarada como uma ponte de ligação e autonomia, e não como uma barreira que afasta.'
  },
  {
    title: 'Integração em Rede Comunitária',
    description:
      'Trabalho articulado entre jovens, instituições de apoio social, paróquia e entidades locais.'
  },
  {
    title: 'Modelo Reprodutível («Kit EntreNós»)',
    description:
      'Criação de um conjunto de materiais e metodologias simples para partilha com outras comunidades e paróquias da diocese.'
  }
]

export const KIT_ENTRENOS_ELEMENTS = [
  'Guia de implementação do projeto',
  'Formulários simples de sinalização e inscrição',
  'Regras de segurança e salvaguarda',
  'Materiais de formação e orientação de voluntários',
  'Modelo de avaliação de impacto'
]

// 5. Objetivos Oficiais (Página 3, Secção 5 do PDF)
export const PROJECT_OBJECTIVES = {
  general:
    'Promover a proximidade comunitária, combater o isolamento das pessoas idosas e fomentar a cidadania ativa dos jovens através do voluntariado intergeracional e da inclusão digital básica.',
  specific: [
    'Acompanhar pessoas idosas em situação de solidão ou isolamento',
    'Aumentar as competências digitais básicas dos seniores',
    'Promover a valorização das memórias e saberes dos mais velhos',
    'Envolver jovens em ações práticas de voluntariado comunitário',
    'Criar um modelo simples e replicável noutras realidades locais'
  ]
}

// 6. Segurança e Acompanhamento: 8 Regras Oficiais (Página 3, Secção 6 do PDF)
export const OFFICIAL_SAFETY_RULES: SafetyRule[] = [
  {
    id: 1,
    title: 'Visitas Acompanhadas para Menores',
    description:
      'Os menores de 18 anos não realizarão visitas individuais, participando em atividades em grupo, em dupla ou com a presença de um adulto responsável.'
  },
  {
    id: 2,
    title: 'Autorização dos Encarregados de Educação',
    description:
      'Será solicitada autorização dos encarregados de educação para a participação de menores.'
  },
  {
    id: 3,
    title: 'Integração por Adulto ou Instituição de Referência',
    description:
      'Cada pessoa idosa será integrada através da instituição ou do adulto de referência responsável pelo projeto.'
  },
  {
    id: 4,
    title: 'Validação e Supervisão dos Contactos',
    description:
      'Os primeiros contactos serão validados e, sempre que possível, acompanhados pela instituição parceira.'
  },
  {
    id: 5,
    title: 'Orientação e Formação Prévia',
    description:
      'Os voluntários receberão orientação sobre confidencialidade, limites da intervenção, comunicação e identificação de situações de risco.'
  },
  {
    id: 6,
    title: 'Limites Rígidos de Intervenção',
    description:
      'Não será permitido aos voluntários emprestar dinheiro, gerir contas bancárias ou administrar medicação.'
  },
  {
    id: 7,
    title: 'Proteção e Limitação de Dados Pessoais',
    description:
      'Os dados pessoais serão recolhidos apenas quando necessários, com acesso limitado aos responsáveis pelo projeto e tratamento de acordo com a legislação aplicável.'
  },
  {
    id: 8,
    title: 'Idoneidade dos Adultos Envolvidos',
    description:
      'Quando aplicável às funções desempenhadas, serão cumpridos os requisitos legais relativos à idoneidade dos adultos envolvidos, de acordo com a orientação da entidade parceira.'
  }
]

// 7. Público-Alvo Oficial (Página 3, Secção 7 do PDF)
export const TARGET_AUDIENCE = {
  seniors:
    'Pessoas idosas da comunidade de Sermonde que vivem sozinhas, com fraca rede de apoio familiar ou com necessidades de apoio e inclusão digital básica.',
  youth:
    'Jovens voluntários, preferencialmente entre os 13 e os 30 anos, com acompanhamento adequado à sua idade e às atividades realizadas.'
}

// 8. Metas do Piloto de 3 Meses em Sermonde (Página 4, Secção 8 do PDF)
export const PILOT_METRICS: PilotMetric[] = [
  {
    id: 'voluntarios',
    value: '15',
    target: 'Jovens',
    label: 'Jovens Voluntários',
    description: 'Jovens voluntários participantes, preferencialmente entre os 13 e os 30 anos.'
  },
  {
    id: 'idosos',
    value: '10',
    target: 'Idosos',
    label: 'Pessoas Acompanhadas',
    description: 'Pessoas idosas acompanhadas em Sermonde durante a fase piloto de 3 meses.'
  },
  {
    id: 'contactos',
    value: '100–120',
    target: 'Momentos',
    label: 'Momentos de Contacto',
    description: 'Entre 100 e 120 contactos entre visitas, chamadas, caminhadas e sessões digitais.'
  },
  {
    id: 'sessoes-digitais',
    value: '4',
    target: 'Sessões',
    label: 'Inclusão Digital',
    description: 'Sessões de inclusão digital prática (telemóvel, serviços úteis e segurança).'
  },
  {
    id: 'parcerias',
    value: '1+',
    target: 'Entidade',
    label: 'Parceria Local',
    description: 'Colaboração com pelo menos uma instituição ou entidade local de referência.'
  }
]

// 9. Fases Oficiais de Implementação (Página 4, Secção 9 do PDF)
export const OFFICIAL_PHASES: HowItWorksStep[] = [
  {
    number: '01',
    title: 'Fase 1 — Preparação',
    description:
      'Identificação da entidade parceira, definição do adulto de referência, criação das regras de segurança e recrutamento dos voluntários.',
    details: [
      'Identificação de instituição de apoio social parceira',
      'Definição e nomeação do adulto de referência',
      'Formalização das regras de segurança e proteção',
      'Recrutamento de jovens voluntários (13–30 anos)'
    ]
  },
  {
    number: '02',
    title: 'Fase 2 — Organização',
    description:
      'Utilização de formulários simples, uma folha de acompanhamento com acesso restrito, contacto telefónico e uma agenda partilhada entre os responsáveis.',
    details: [
      'Recolha de pedidos de apoio (online, telefone ou presencial)',
      'Inscrição de voluntários e disponibilidades',
      'Folha de registo e acompanhamento com acesso restrito',
      'Agenda partilhada para coordenação dos momentos de contacto'
    ]
  },
  {
    number: '03',
    title: 'Fase 3 — Execução',
    description:
      'Realização de visitas, chamadas, sessões digitais e atividades intergeracionais ao longo de três meses.',
    details: [
      'Visitas e companhia presencial (menores sempre em grupo/dupla/com adulto)',
      'Chamadas regulares de acompanhamento telefónico',
      '4 sessões práticas de inclusão digital com equipamentos',
      'Caminhadas e convívio intergeracional na comunidade'
    ]
  },
  {
    number: '04',
    title: 'Fase 4 — Avaliação',
    description:
      'Aplicação de questionários simples, recolha de indicadores e preparação de um relatório com os resultados, melhorias futuras e Kit EntreNós.',
    details: [
      'Aplicação de questionários simples aos idosos e jovens',
      'Registo de indicadores (15 voluntários, 10 idosos, 100-120 contactos)',
      'Elaboração de relatório final com resultados e propostas de melhoria',
      'Compilação do Kit EntreNós para replicação diocesana'
    ]
  }
]

// 10. Contributo para os ODS (Página 4, Secção 10 do PDF)
export const ODS_ITEMS: OdsItem[] = [
  {
    code: 'ODS 10',
    title: 'Redução das desigualdades',
    description:
      'Reduz a exclusão social e digital, garantindo apoio a quem tem dificuldades no acesso a serviços e informação.'
  },
  {
    code: 'ODS 3',
    title: 'Saúde de qualidade e bem-estar',
    description:
      'Combate a solidão e promove relações sociais, acompanhamento e bem-estar.'
  },
  {
    code: 'ODS 4',
    title: 'Educação de qualidade',
    description:
      'Promove literacia digital e aprendizagem ao longo da vida.'
  },
  {
    code: 'ODS 11',
    title: 'Cidades e comunidades sustentáveis',
    description:
      'Fortalece redes de apoio e cria comunidades mais inclusivas.'
  },
  {
    code: 'ODS 17',
    title: 'Parcerias',
    description:
      'Junta jovens, instituições, paróquias, famílias e entidades locais.'
  }
]

export const LAUDATO_SI_TEXT =
  'O projeto está também relacionado com os Objetivos Laudato Si, especialmente com o cuidado dos mais vulneráveis, o clamor dos pobres, a construção de comunidades participativas e a promoção de estilos de vida mais solidários. A reutilização de equipamentos contribui para uma utilização mais responsável dos recursos e para a redução do desperdício tecnológico.'

// 12. Utilização do Prémio: 1.500 € Orçamentados (Página 5, Secção 12 do PDF)
export const PRIZE_BUDGET_ITEMS = [
  {
    phase: 'Fase 1 — Preparação',
    amount: '200 €',
    description: 'Materiais de formação, identificação de voluntários e divulgação inicial do projeto.'
  },
  {
    phase: 'Fase 2 e 3 — Implementação',
    amount: '500 €',
    description: 'Apoio logístico, seguros ou despesas associadas ao voluntariado e pequenos materiais de apoio.'
  },
  {
    phase: 'Fase 3 — Inclusão Digital',
    amount: '450 €',
    description: 'Aquisição de cerca de 3 computadores portáteis ou tablets recondicionados, de acordo com as necessidades identificadas pela entidade parceira.'
  },
  {
    phase: 'Fase 4 — Avaliação',
    amount: '150 €',
    description: 'Preparação do Kit EntreNós, questionários e relatório final.'
  },
  {
    phase: 'Reserva e Imprevistos',
    amount: '200 €',
    description: 'Fundo de maneio para eventuais custos não previstos durante a fase piloto.'
  }
]

// 13. Entidades Parceiras Locais de Sermonde
export const COMMUNITY_PARTNERS: CommunityPartner[] = [
  {
    id: 'jf-sermonde',
    name: 'Junta de Freguesia de Sermonde',
    category: 'Autarquia Local · Apoio Institucional',
    roleSummary: 'Cedência do Centro Social & Divulgação Comunitária',
    description:
      'Apoio institucional fundamental através da cedência das instalações do Centro Social de Sermonde para a realização dos workshops do projeto, assegurando também a divulgação ativa da iniciativa junto da comunidade através das suas redes sociais e canais oficiais.',
    highlights: [
      'Cedência do espaço oficial no Centro Social de Sermonde para os workshops',
      'Divulgação ativa nas redes sociais e canais oficiais da autarquia',
      'Articulação e proximidade com a população e famílias de Sermonde'
    ],
    logo: '/partners/junta-freguesia-sermonde.webp',
    website: 'https://jf-sermonde.pt',
    email: 'geral@jf-sermonde.pt',
    facebook: 'https://www.facebook.com/JFSermonde/',
    instagram: 'https://www.instagram.com/jfsermonde'
  },
  {
    id: 'sermonde-cultural',
    name: 'Associação Sermonde Cultural',
    category: 'Cultura, Tradição & Artes Comunitárias',
    roleSummary: 'Workshops de Instrumentos & Rancho Tradicional',
    description:
      'Parceria para a dinamização cultural e intergeracional da comunidade, promovendo workshops de aprendizagem de instrumentos musicais tradicionais e dinâmicas de dança de rancho folclórico, valorizando as raízes e a memória viva da freguesia.',
    highlights: [
      'Workshops práticos de aprendizagem de instrumentos musicais tradicionais',
      'Sessões de dança e convívio ao ritmo do rancho folclórico local',
      'Promoção do encontro entre gerações através das raízes culturais'
    ],
    logo: '/partners/associacao-sermonde-cultural.png',
    website: 'https://cultural.sermonde.pt',
    email: 'a.s.cultural@hotmail.com',
    facebook: 'https://www.facebook.com/profile.php?id=100064472870715',
    instagram: 'https://www.instagram.com/associacao_sermonde_cultural/'
  },
  {
    id: 'tenda-do-encontro',
    name: 'Tenda do Encontro (Maranatha — IPSS)',
    category: 'Ação Social, Solidariedade & Apoio Sénior',
    roleSummary: 'Abertura Institucional & Vivências Partilhadas',
    description:
      'Instituição Particular de Solidariedade Social (Centro de Solidariedade Cristã Maranatha) com trabalho de referência no apoio social e sénior. A instituição abraçou o projeto com entusiasmo, abrindo portas a novas vivências e integração ativa dos seus utentes.',
    quote:
      'Faz muito sentido e vai ao encontro de um dos objetivos futuros, abrir a instituição a novos projetos e novas vivências.',
    highlights: [
      'Abertura da instituição a projetos inovadores e novas vivências',
      'Integração e acolhimento dos seniores nas atividades comunitárias',
      'Articulação social com o Grupo de Jovens de Sermonde'
    ],
    logo: '/partners/tenda-do-encontro-maranatha.png',
    website: 'https://maranatha.com/'
  },
  {
    id: 'tuna-juvenil',
    name: 'Tuna Juvenil de Sermonde',
    category: 'Juventude, Música & Expressão Artística',
    roleSummary: 'Workshops de Música, Cânticos & Ritmos',
    description:
      'Grupo musical juvenil histórico da freguesia que se associou ao projeto para dinamizar workshops dedicados à música, dinamizando sessões de canto, partilha instrumental e ritmos tradicionais que promovem a alegria e a estimulação sensorial dos idosos.',
    highlights: [
      'Dinamização de workshops participativos de música e ritmo',
      'Momentos de partilha de cânticos tradicionais e convívio musical',
      'Estimulação cognitiva e afetiva através da música partilhada'
    ],
    logo: '/partners/tuna-juvenil-sermonde.jpg',
    email: 'tuna.j.sermonde@gmail.com',
    facebook: 'https://www.facebook.com/tunajuvenildesermonde',
    instagram: 'https://www.instagram.com/tunajuvenilsermonde1904/'
  }
]
