// Configuração e Conteúdo Oficial do Projeto EntreNós
// Fonte: Documento Oficial de Candidatura (PDF 8 Páginas, 21 Secções) — Concurso «Atreve-te a Sonhar!» (4.ª edição)
// Proponente: Grupo de Jovens de Sermonde · Comunidade: Sermonde (Vila Nova de Gaia) · Diocese do Porto

import type { NavigationItem, PilotMetric, HowItWorksStep, SafetyRule, OdsItem, CommunityPartner } from '@/types'

export const NAVIGATION_ITEMS: NavigationItem[] = [
  { label: 'Início', to: '/' },
  { label: 'Como funciona', to: '/como-funciona' },
  { label: 'Impacto', to: '/impacto' },
  { label: 'Segurança', to: '/seguranca' },
  { label: 'Participar', to: '/participar' },
  { label: 'Inscrições', to: '/pedir-apoio' },
  { label: 'Sobre o projeto', to: '/sobre' }
]

export const SITE_INFO = {
  name: 'EntreNós',
  tagline: 'Encontros e workshops intergeracionais em Sermonde',
  group: 'Grupo de Jovens de Sermonde',
  gjsUrl: 'https://paroquia.sermonde.pt/grupodejovens',
  parish: 'Paróquia de Sermonde (São Pedro)',
  parishName: 'Paróquia de Sermonde (São Pedro)',
  church: 'Igreja Paroquial de Sermonde',
  address: 'Rua da Igreja, 4415-106 Sermonde',
  activitySpace: 'Centro Social de Sermonde (~80 lugares, com plataforma elevatória)',
  mapsUrl: 'https://www.google.com/maps/place//data=!4m2!3m1!1s0xd247bfcaf9e2753:0xa4005dea4606d5e9?sa=X&ved=1t:8290&ictx=111',
  diocese: 'Diocese do Porto',
  promoter: 'Secretariado da Pastoral Social da Diocese do Porto',
  program: 'Concurso de Ideias «Atreve-te a Sonhar!» — 4.ª edição',
  location: 'Sermonde, Vila Nova de Gaia',
  email: 'paroquia@sermonde.pt',
  contactEmail: 'paroquia@sermonde.pt',
  pdfPath: '/Projeto_EntreNos_Grupo_Jovens_Sermonde.pdf',
  description:
    'Proposta de encontros e workshops intergeracionais em Sermonde concebida pelo Grupo de Jovens de Sermonde para a 4.ª edição do concurso de ideias «Atreve-te a Sonhar!», promovido pelo Secretariado da Pastoral Social da Diocese do Porto.',
  links: {
    diocese: 'https://www.diocese-porto.pt',
    pastoralSocial: 'https://pastoralsocial.pt',
    parish: 'https://www.google.com/maps/place//data=!4m2!3m1!1s0xd247bfcaf9e2753:0xa4005dea4606d5e9?sa=X&ved=1t:8290&ictx=111',
    maps: 'https://www.google.com/maps/place//data=!4m2!3m1!1s0xd247bfcaf9e2753:0xa4005dea4606d5e9?sa=X&ved=1t:8290&ictx=111',
    gjs: 'https://paroquia.sermonde.pt/grupodejovens'
  }
}

// 1. Enquadramento e Missão (Secções 1, 2 e 3 do PDF)
export const CORE_MISSION = {
  title: 'Enquadramento & Missão',
  summary:
    'O EntreNós é uma proposta de intervenção comunitária em Sermonde assente em workshops intergeracionais gratuitos, com as pessoas idosas como público-alvo principal e abertos a todas as idades.',
  highlight:
    'O plano prevê 12 workshops no total ao longo de três meses (quatro por mês) no Centro Social de Sermonde, articulando entidades locais e a juventude.',
  humanFirst:
    'O centro da proposta é o encontro e a aprendizagem mútua: conversar, partilhar tradições e vivências, e apoiar na utilização descomplicada do telemóvel com paciência e proximidade.'
}

// 2. Problema Identificado na Comunidade (Secção 2 do PDF)
export const PROBLEM_STATEMENT = {
  title: 'Problema Identificado na Comunidade',
  description:
    'Na comunidade de Sermonde existem pessoas idosas que vivem sós, dispõem de poucas rotinas regulares de convívio ou sentem barreiras na utilização do telemóvel e de serviços digitais. O projeto procura responder ao isolamento e à vulnerabilidade relacional sem pressupor que todas as pessoas idosas estejam isoladas ou em situação de pobreza.',
  aspects: [
    'Pessoas idosas que vivem sós ou com fraca rede de apoio relacional no dia a dia',
    'Barreiras e receios práticos na utilização do telemóvel e na comunicação à distância',
    'Poucas oportunidades locais gratuitas e acessíveis de convívio entre gerações',
    'Jovens com vontade e disponibilidade para colaborar ativamente em ações com impacto na freguesia'
  ]
}

// 3. Modelo e Distribuição das Sessões (Secções 3, 4 e 5 do PDF)
export const PROPOSED_SOLUTION = {
  title: 'Modelo Operacional do Projeto-Piloto',
  summary:
    'O núcleo do projeto são 12 workshops intergeracionais gratuitos, distribuídos em quatro sessões por mês durante três meses no Centro Social de Sermonde.',
  distribution: [
    {
      entity: 'Associação Sermonde Cultural',
      frequency: 'Uma sessão por mês (3 no total)',
      focus: 'Cultura tradicional, instrumentos, danças regionais e partilha de saberes locais.'
    },
    {
      entity: 'Tenda do Encontro (Maranatha — IPSS)',
      frequency: 'Uma sessão por mês (3 no total)',
      focus: 'Encontros de partilha, vivências comunitárias e abertura a novas dinâmicas sociais.'
    },
    {
      entity: 'Tuna Juvenil de Sermonde',
      frequency: 'Uma sessão por mês (3 no total)',
      focus: 'Workshops de expressão musical, ritmo, canções tradicionais e convívio sonoro.'
    },
    {
      entity: 'Grupo de Jovens de Sermonde',
      frequency: 'Uma sessão de telemóvel por mês (3 no total, incluídas nas 12)',
      focus: 'Apoio prático e descomplicado na utilização do smartphone (chamadas, mensagens, segurança).'
    }
  ],
  supportNote:
    'A Junta de Freguesia de Sermonde colabora na disponibilização do espaço (Centro Social de Sermonde) e na divulgação pública. O acompanhamento individual é complementar, dependendo de condições e procedimentos próprios, não sendo apresentado como serviço já operacional.'
}

// 4. O que distingue o EntreNós (Secções 4, 18 e 19 do PDF)
export const WHAT_SETS_APART = [
  {
    title: 'Reciprocidade Intergeracional',
    description:
      'Não se trata de assistência unilateral. Jovens e idosos ensinam e aprendem mutuamente, valorizando a memória e o entusiasmo juvenil.'
  },
  {
    title: 'Preparação Participada',
    description:
      'Os temas e ritmos dos workshops são adaptados aos interesses manifestados pelos participantes locais e parceiros.'
  },
  {
    title: 'Espaço Comunitário Acessível',
    description:
      'Realização no Centro Social de Sermonde, com capacidade para cerca de 80 pessoas e equipado com plataforma elevatória.'
  },
  {
    title: 'Kit EntreNós Documental',
    description:
      'Pasta interna de documentação do grupo (modelos de sessão, divulgação, fichas e avaliação), sem verba comercial, para partilha diocesana.'
  }
]

export const KIT_ENTRENOS_ELEMENTS = [
  'Modelos de planeamento e guião para workshops intergeracionais',
  'Fichas simples de inscrição, registo de presenças e acolhimento',
  'Normas de salvaguarda, segurança e procedimentos com menores',
  'Boas práticas para apoio digital sem exposição de passwords ou PINs',
  'Grelha de avaliação de impacto com indicadores quantitativos e qualitativos'
]

// 5. Objetivos da Proposta (Secção 2 do PDF)
export const PROJECT_OBJECTIVES = {
  general:
    'Promover o encontro e a reciprocidade intergeracional em Sermonde através de workshops comunitários gratuitos e apoio descomplicado no uso do telemóvel.',
  specific: [
    'Criar 12 momentos de convívio e aprendizagem ao longo de 3 meses no Centro Social',
    'Apoiar idosos na autonomia e confiança com os seus próprios smartphones',
    'Valorizar as memórias, músicas e tradições culturais de Sermonde',
    'Mobilizar jovens em responsabilidades cívicas concretas e de coordenação participada',
    'Sistematizar os procedimentos numa pasta documental reutilizável (Kit EntreNós)'
  ]
}

// 6. Salvaguardas e Regras Oficiais (Secções 4, 6, 9, 12, 13 e 14 do PDF)
export const OFFICIAL_SAFETY_RULES: SafetyRule[] = [
  {
    id: 1,
    title: 'Espaço Acessível e Seguro',
    description:
      'As atividades realizam-se no Centro Social de Sermonde, com cerca de 80 lugares e plataforma elevatória, adaptando a lotação ao formato de cada sessão.',
    category: 'ESPAÇO'
  },
  {
    id: 2,
    title: 'Salvaguarda e Autorização de Menores',
    description:
      'Os menores de idade participam sob coordenação de adultos de referência e mediante autorização formal dos seus encarregados de educação.',
    category: 'MENORES'
  },
  {
    id: 3,
    title: 'Segurança nos Dispositivos Pessoais',
    description:
      'No apoio ao telemóvel, os voluntários não retêm nem solicitam palavras-passe, códigos PIN ou dados bancários, nem configuram operações financeiras.',
    category: 'DISPOSITIVOS'
  },
  {
    id: 4,
    title: 'Proteção de Dados e Privacidade (RGPD)',
    description:
      'O responsável pelo tratamento de dados será identificado antes da abertura de inscrições. Serão recolhidos apenas os dados estritamente necessários ao registo e seguros.',
    category: 'PROTEÇÃO'
  },
  {
    id: 5,
    title: 'Enquadramento Formal e Seguros',
    description:
      'O enquadramento formal da organização e os seguros de participantes e voluntários serão validados antes do início, não se presumindo cobertura automática.',
    category: 'SEGUROS'
  },
  {
    id: 6,
    title: 'Limites Rígidos de Intervenção',
    description:
      'Os voluntários não gerem dinheiro, não prestam cuidados de saúde nem administram medicação, não substituindo os serviços profissionais existentes.',
    category: 'LIMITES'
  }
]

// 7. Público-Alvo Oficial (Secção 4 do PDF)
export const TARGET_AUDIENCE = {
  seniors:
    'Pessoas idosas da comunidade de Sermonde que procurem momentos de convívio, aprendizagem, partilha cultural ou apoio na utilização do telemóvel.',
  youth:
    'Jovens da comunidade e do Grupo de Jovens com disponibilidade para acolher participantes, dinamizar sessões e prestar apoio digital paciente.',
  community:
    'Comunidade alargada: as atividades são gratuitas e abertas a todas as idades, reforçando a coesão entre famílias e vizinhos.'
}

// 8. Metas Propostas do Piloto de 3 Meses (Secção 10 do PDF)
export const PILOT_METRICS: PilotMetric[] = [
  {
    id: 'sessoes-total',
    value: '12',
    target: 'Workshops',
    label: 'Workshops no Total',
    description: 'Quatro workshops por mês durante três meses no Centro Social de Sermonde.'
  },
  {
    id: 'presencas',
    value: '120',
    target: 'Presenças',
    label: 'Presenças Acumuladas',
    description: 'Referência mínima de planeamento ao longo do piloto (10 a 15 presenças por sessão).'
  },
  {
    id: 'participantes',
    value: '20+',
    target: 'Pessoas',
    label: 'Participantes Únicos',
    description: 'Pelo menos 20 pessoas únicas envolvidas, incluindo no mínimo 10 seniores únicos.'
  },
  {
    id: 'continuidade',
    value: '5+',
    target: 'Idosos',
    label: 'Continuidade Relacional',
    description: 'Pelo menos 5 participantes idosos com presença consistente em 3 ou mais sessões.'
  },
  {
    id: 'sessoes-digitais',
    value: '3',
    target: 'Sessões',
    label: 'Apoio ao Telemóvel',
    description: 'Uma sessão mensal dinamizada pelo Grupo de Jovens (incluída nas 12 no total).'
  },
  {
    id: 'parcerias',
    value: '4',
    target: 'Entidades',
    label: 'Parcerias Articuladas',
    description: 'Junta de Freguesia (espaço/divulgação) e 3 entidades parceiras na dinamização de temas.'
  }
]

// 9. Fases do Projeto-Piloto (Secções 3, 7 e 8 do PDF)
export const OFFICIAL_PHASES: HowItWorksStep[] = [
  {
    number: '01',
    title: 'Fase 1 — Articulação & Enquadramento',
    description:
      'Validação do calendário com as entidades dinamizadoras, confirmação do espaço no Centro Social, definição do enquadramento formal e verificação dos seguros.',
    details: [
      'Articulação de 1 workshop mensal com cada uma das 3 entidades dinamizadoras',
      'Confirmação da cedência de espaço com a Junta de Freguesia de Sermonde',
      'Definição do enquadramento formal e identificação do responsável pelo tratamento de dados',
      'Verificação e contratação de seguros antes do arranque oficial'
    ],
    badge: 'Preparação',
    timing: 'Mês 0'
  },
  {
    number: '02',
    title: 'Fase 2 — Divulgação & Canais de Inscrição',
    description:
      'Operacionalização dos 4 canais de proximidade na comunidade, auscultação prévia de temas e preparação das fichas de acolhimento.',
    details: [
      'Divulgação com cartazes, folhetos impressos e canais da Junta de Freguesia',
      'Ativação dos canais na Junta (secretariado e telefone), dinamizadores e sacristia',
      'Registo prévio preferencial com acolhimento no próprio dia mediante lotação',
      'Auscultação dos interesses dos seniores para adaptação dos workshops'
    ],
    badge: 'Divulgação',
    timing: 'Arranque'
  },
  {
    number: '03',
    title: 'Fase 3 — Ciclo dos 12 Workshops',
    description:
      'Realização de 4 workshops por mês durante 3 meses no Centro Social de Sermonde, com acolhimento intergeracional e apoio prático ao telemóvel.',
    details: [
      'Workshops mensais de música, cultura tradicional, dança e vivências sociais',
      'Oficina mensal de telemóvel orientada pelos jovens, sem retenção de palavras-passe',
      'Registo rigoroso de presenças para garantia de lotação e segurança',
      'Ambiente acessível com plataforma elevatória e apoio à mobilidade'
    ],
    badge: 'Execução',
    timing: '3 Meses'
  },
  {
    number: '04',
    title: 'Fase 4 — Balanço & Sustentabilidade',
    description:
      'Reunião de balanço com os parceiros, aplicação de questionários simples de satisfação e compilação do Kit EntreNós para continuidade e partilha.',
    details: [
      'Balanço conjunto com as entidades dinamizadoras e a Junta de Freguesia',
      'Questionários facultativos e confidenciais sobre acolhimento e novas relações',
      'Consolidação da pasta documental do Kit EntreNós com os modelos testados',
      'Discussão participada sobre a continuidade e periodicidade futura'
    ],
    badge: 'Avaliação & Kit',
    timing: 'Conclusão'
  }
]

// 10. Contributo para os ODS (Secção 15 do PDF)
export const ODS_ITEMS: OdsItem[] = [
  {
    code: 'ODS 10',
    title: 'Redução das desigualdades',
    description:
      'Combate a infoexclusão e as barreiras de participação através de workshops abertos e apoio ao telemóvel acessível.'
  },
  {
    code: 'ODS 3',
    title: 'Saúde de qualidade e bem-estar',
    description:
      'Promove a saúde relacional, a pertença comunitária e o combate ao isolamento involuntário.'
  },
  {
    code: 'ODS 4',
    title: 'Educação de qualidade',
    description:
      'Incentiva a aprendizagem ao longo da vida e a literacia digital prática sem custos para os participantes.'
  },
  {
    code: 'ODS 11',
    title: 'Cidades e comunidades sustentáveis',
    description:
      'Fortalece redes locais e valoriza os equipamentos públicos de Sermonde (Centro Social).'
  },
  {
    code: 'ODS 17',
    title: 'Parcerias para a implementação',
    description:
      'Articulação ativa entre o Grupo de Jovens, a Junta de Freguesia e três associações e instituições locais.'
  }
]

export const LAUDATO_SI_TEXT =
  'A proposta alinha-se com a encíclica Laudato Si através do cuidado dos mais frágeis, da promoção de relações fraternas e da ecologia humana na vida comunitária de Sermonde. O uso responsável e a reutilização de materiais complementam esta orientação.'

// 11. Orçamento Proposto: 1.500 € (Secção 11 do PDF)
export const PRIZE_BUDGET_ITEMS = [
  {
    phase: 'Consumíveis & Atividades',
    amount: '700 €',
    description:
      'Materiais e consumíveis específicos para a dinamização dos workshops (música, cultura, dinâmicas).'
  },
  {
    phase: 'Recursos Reutilizáveis',
    amount: '300 €',
    description:
      'Recursos de utilização comum e materiais duradouros para apoio às sessões no Centro Social.'
  },
  {
    phase: 'Divulgação & Apoio',
    amount: '150 €',
    description:
      'Cartazes, folhetos informativos em papel e fichas de atividade para entrega aos participantes.'
  },
  {
    phase: 'Organização & Segurança',
    amount: '200 €',
    description:
      'Despesas a apurar relativas a procedimentos operacionais, seguros e logística de segurança.'
  },
  {
    phase: 'Imprevistos Justificados',
    amount: '150 €',
    description:
      'Reserva de contingência para pequenos ajustes necessários durante o trimestre do piloto.'
  }
]

// 12. Entidades Parceiras Locais de Sermonde (Secção 5 do PDF)
export const COMMUNITY_PARTNERS: CommunityPartner[] = [
  {
    id: 'jf-sermonde',
    name: 'Junta de Freguesia de Sermonde',
    logo: '/partners/junta-freguesia-sermonde.webp',
    website: 'https://jf-sermonde.pt',
    email: 'geral@jf-sermonde.pt',
    facebook: 'https://www.facebook.com/JFSermonde/',
    instagram: 'https://www.instagram.com/jfsermonde',
    roleSummary: 'Cedência do espaço (Centro Social de Sermonde) e apoio na divulgação pública das atividades.'
  },
  {
    id: 'sermonde-cultural',
    name: 'Associação Sermonde Cultural',
    logo: '/partners/associacao-sermonde-cultural.png',
    website: 'https://cultural.sermonde.pt',
    email: 'a.s.cultural@hotmail.com',
    facebook: 'https://www.facebook.com/profile.php?id=100064472870715',
    instagram: 'https://www.instagram.com/associacao_sermonde_cultural/',
    roleSummary: 'Dinamização de workshops mensais sobre instrumentos tradicionais, ranchos e cultura local.'
  },
  {
    id: 'tenda-do-encontro',
    name: 'Tenda do Encontro (Maranatha — IPSS)',
    logo: '/partners/tenda-do-encontro-maranatha.png',
    website: 'https://maranatha.com/',
    instagram: 'https://www.instagram.com/tendadoencontro.ipss/',
    roleSummary: 'Dinamização de workshops mensais de partilha de vivências e acolhimento comunitário.'
  },
  {
    id: 'tuna-juvenil',
    name: 'Tuna Juvenil de Sermonde',
    logo: '/partners/tuna-juvenil-sermonde.jpg',
    facebook: 'https://www.facebook.com/tunajuvenildesermonde',
    instagram: 'https://www.instagram.com/tunajuvenilsermonde1904/',
    roleSummary: 'Dinamização de workshops mensais dedicados à expressão musical, ritmo e canções.'
  }
]

// 13. Canais Oficiais de Inscrição Previstos (Secção 7 do PDF)
export const REGISTRATION_CHANNELS = [
  {
    id: 'junta-secretariado',
    title: 'Secretariado da Junta de Freguesia',
    description: 'Atendimento presencial nos horários normais de funcionamento do secretariado da Junta.',
    status: 'Horários e interlocutor em articulação prévia'
  },
  {
    id: 'junta-telefone',
    title: 'Contacto Telefónico da Junta',
    description: 'Inscrição por telefone através do contacto oficial da Junta de Freguesia de Sermonde.',
    status: 'Linha e horários em confirmação'
  },
  {
    id: 'entidades-dinamizadoras',
    title: 'Junto das Entidades Dinamizadoras',
    description: 'Registo e manifestação de interesse junto dos responsáveis das associações parceiras.',
    status: 'Articulação direta nas atividades das entidades'
  },
  {
    id: 'sacristia-padre-albino',
    title: 'Na Sacristia com o Padre Albino Reis',
    description: 'Inscrição presencial na paróquia no acolhimento habitual aos fiéis e famílias.',
    status: 'Procedimento pastoral a articular'
  }
]

// 14. As 21 Secções Oficiais da Proposta Final (Documento de 8 Páginas)
export const DOSSIER_SECTIONS_FINAL = [
  { num: '01', title: 'Identificação do Grupo e Contactos' },
  { num: '02', title: 'Enquadramento e Objetivos da Proposta' },
  { num: '03', title: 'Modelo e Distribuição Mensal do Piloto' },
  { num: '04', title: 'Espaço Comunitário e Participação' },
  { num: '05', title: 'Parcerias e Funções Confirmadas' },
  { num: '06', title: 'Coordenação e Enquadramento Formal' },
  { num: '07', title: 'Divulgação e Canais de Inscrição' },
  { num: '08', title: 'Preparação Participada e Sessões' },
  { num: '09', title: 'Sessões Mensais de Apoio ao Telemóvel' },
  { num: '10', title: 'Metas Propostas para Aprovação' },
  { num: '11', title: 'Materiais e Orçamento do Prémio (1.500 €)' },
  { num: '12', title: 'Dados Pessoais e Informação de Privacidade' },
  { num: '13', title: 'Imagem, Salvaguarda de Menores e Seguros' },
  { num: '14', title: 'Acompanhamento Individual Complementar' },
  { num: '15', title: 'Contributo para os ODS' },
  { num: '16', title: 'Alinhamento com a Encíclica Laudato Si' },
  { num: '17', title: 'Avaliação de Impacto e Indicadores' },
  { num: '18', title: 'Replicação e Sustentabilidade (Kit EntreNós)' },
  { num: '19', title: 'Critérios de Avaliação do Concurso' },
  { num: '20', title: 'Elementos Ainda por Concluir' },
  { num: '21', title: 'Base de Elaboração e Transparência' }
]
