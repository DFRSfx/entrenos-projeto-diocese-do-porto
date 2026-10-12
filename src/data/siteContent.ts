import type { NavigationItem, PilotMetric, HowItWorksStep, SafetyRule, OdsItem } from '../types'

export const NAVIGATION_ITEMS: NavigationItem[] = [
  { label: 'Início', to: '/' },
  { label: 'Como funciona', to: '/como-funciona' },
  { label: 'Impacto', to: '/impacto' },
  { label: 'Segurança', to: '/seguranca' },
  { label: 'Participar', to: '/participar' },
  { label: 'Sobre o projeto', to: '/sobre' }
]

export const PILOT_METRICS: PilotMetric[] = [
  {
    id: 'volunteers',
    label: 'Jovens voluntários',
    value: '15',
    description: 'Envolvimento ativo de jovens em ações de proximidade acompanhadas'
  },
  {
    id: 'seniors',
    label: 'Pessoas idosas acompanhadas',
    value: '10',
    description: 'Relações de confiança e acompanhamento regular em Sermonde'
  },
  {
    id: 'duration',
    label: 'Duração do projeto-piloto',
    value: '3',
    target: 'meses',
    description: 'Fase inicial de experimentação, validação e aprendizagem'
  },
  {
    id: 'contacts',
    label: 'Momentos de contacto',
    value: '100–120',
    description: 'Conversas, chamadas telefónicas, caminhadas e partilha'
  },
  {
    id: 'sessions',
    label: 'Sessões de inclusão digital',
    value: '4',
    description: 'Literacia digital básica, telemóvel e contacto com a família'
  },
  {
    id: 'partners',
    label: 'Entidade parceira',
    value: 'Pelo menos 1',
    description: 'Articulação social e institucional de referência local'
  }
]

export const HOW_IT_WORKS_STEPS: HowItWorksStep[] = [
  {
    step: 1,
    title: 'Identificar',
    description:
      'A necessidade é identificada pela própria pessoa, por um familiar ou por uma entidade local da comunidade.',
    iconName: 'Search'
  },
  {
    step: 2,
    title: 'Validar',
    description:
      'A entidade de referência analisa o pedido e garante que o acompanhamento é adequado, oportuno e seguro.',
    iconName: 'ShieldCheck'
  },
  {
    step: 3,
    title: 'Aproximar',
    description:
      'Jovens voluntários participam em atividades de companhia, apoio digital e momentos de encontro entre gerações.',
    iconName: 'HeartHandshake'
  },
  {
    step: 4,
    title: 'Acompanhar',
    description:
      'A comunidade acompanha as atividades, recolhe aprendizagens e avalia o impacto humano e social do projeto.',
    iconName: 'Sparkles'
  }
]

export const SUPPORT_TYPES = [
  {
    title: 'Conversas e companhia',
    description: 'Momentos de escuta, conversas e chamadas telefónicas de acompanhamento regular.',
    icon: 'MessageCircle'
  },
  {
    title: 'Caminhadas e comunidade',
    description: 'Passeios de proximidade, convívios e participação em atividades comunitárias locais.',
    icon: 'Users'
  },
  {
    title: 'Apoio no telemóvel',
    description: 'Apoio básico e descomplicado na utilização do smartphone e de funcionalidades úteis.',
    icon: 'Smartphone'
  },
  {
    title: 'Comunicação familiar',
    description: 'Ajuda prática para videochamadas, mensagens e contacto regular com familiares distantes.',
    icon: 'PhoneCall'
  },
  {
    title: 'Literacia digital',
    description: 'Pequenas sessões práticas de aprendizagem digital ao ritmo de cada pessoa.',
    icon: 'BookOpen'
  },
  {
    title: 'Partilha de memórias',
    description: 'Troca mútua de histórias, memórias de vida, saberes e competências entre gerações.',
    icon: 'Sparkles'
  }
]

export const SAFETY_RULES: SafetyRule[] = [
  {
    id: 'rule-1',
    text: 'Menores de 18 anos não realizam visitas individuais.',
    category: 'menores'
  },
  {
    id: 'rule-2',
    text: 'Menores participam em atividades em grupo, em dupla ou com um adulto responsável.',
    category: 'menores'
  },
  {
    id: 'rule-3',
    text: 'A participação de voluntários menores exige autorização formal do encarregado de educação.',
    category: 'menores'
  },
  {
    id: 'rule-4',
    text: 'Cada pessoa idosa é integrada exclusivamente através de uma entidade ou adulto de referência.',
    category: 'procedimento'
  },
  {
    id: 'rule-5',
    text: 'Os primeiros contactos são sempre validados e, sempre que possível, acompanhados pela entidade parceira.',
    category: 'procedimento'
  },
  {
    id: 'rule-6',
    text: 'Os voluntários recebem orientação prévia sobre confidencialidade, limites de intervenção e comunicação sensível.',
    category: 'procedimento'
  },
  {
    id: 'rule-7',
    text: 'Não é permitido emprestar dinheiro, gerir contas bancárias ou administrar medicação.',
    category: 'limites'
  },
  {
    id: 'rule-8',
    text: 'Apenas são recolhidos e tratados os dados estritamente necessários ao acompanhamento.',
    category: 'limites'
  }
]

export const ODS_ITEMS: OdsItem[] = [
  {
    code: 'ODS 10',
    title: 'Redução das desigualdades',
    description:
      'Apoio a pessoas que enfrentam exclusão social ou digital no acesso a informação, serviços e vida cívica.',
    accentColor: '#E01A59'
  },
  {
    code: 'ODS 3',
    title: 'Saúde de qualidade e bem-estar',
    description:
      'Combate ao isolamento social e promoção de relações humanas de afeto, escuta ativa e bem-estar integral.',
    accentColor: '#4C9F38'
  },
  {
    code: 'ODS 4',
    title: 'Educação de qualidade',
    description:
      'Promoção da literacia digital intergeracional, autonomia e valorização da aprendizagem ao longo da vida.',
    accentColor: '#C5192D'
  },
  {
    code: 'ODS 11',
    title: 'Cidades e comunidades sustentáveis',
    description:
      'Fortalecimento de redes de apoio vicinais, coesão comunitária e espaços de acolhimento em Sermonde.',
    accentColor: '#FD9D24'
  },
  {
    code: 'ODS 17',
    title: 'Parcerias para o desenvolvimento',
    description:
      'Colaboração próxima entre jovens, famílias, paróquia, instituições sociais e entidades autárquicas locais.',
    accentColor: '#19486A'
  }
]

export const INSTITUTIONAL_INFO = {
  group: 'Grupo de Jovens de Sermonde',
  parish: 'Paróquia de Sermonde (São Pedro)',
  municipality: 'Vila Nova de Gaia · Diocese do Porto',
  community: 'Sermonde',
  contest: 'Concurso de Ideias "Atreve-te a Sonhar!" — 4.ª edição',
  organizer: 'Diocese do Porto',
  members: 'A preencher antes da candidatura',
  referenceAdult: 'A preencher antes da candidatura',
  partnerStatus: 'Em fase de articulação institucional local'
}
