// Configuração e Conteúdo Institucional do Projeto EntreNós
// Paróquia de Sermonde · Diocese do Porto · Concurso "Atreve-te a Sonhar!"

import type { NavigationItem, PilotMetric, HowItWorksStep, SafetyRule, OdsItem, KeyIndicator, OdsGoal } from '@/types'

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
  tagline: 'Estar presente também é cuidar',
  parish: 'Paróquia de Sermonde',
  diocese: 'Diocese do Porto',
  program: 'Atreve-te a Sonhar!',
  location: 'Sermonde, Vila Nova de Gaia',
  email: 'jovens.sermonde@diocese-porto.pt',
  description:
    'Projeto intergeracional de combate ao isolamento sénior e literacia digital na freguesia de Sermonde, concebido pelo Grupo de Jovens de Sermonde no âmbito da 4.ª edição do concurso diocesano «Atreve-te a Sonhar!».',
  links: {
    sdpj: 'https://sdpj.pt',
    diocese: 'https://www.diocese-porto.pt',
    parish: '#'
  }
}

export const HERO_METRICS: KeyIndicator[] = [
  {
    label: 'Duração Prevista do Piloto',
    value: '3 Meses',
    description: 'Fase experimental de arranque, monitorização e validação comunitária em Sermonde.'
  },
  {
    label: 'Duplas de Jovens Voluntários',
    value: '6 a 8',
    description: 'Jovens organizados em duplas para visitas e acompanhamento presencial seguro.'
  },
  {
    label: 'Idosos em Acompanhamento Inicial',
    value: '10 a 15',
    description: 'Séniores sinalizados prioritariamente pela comunidade e ação vicentina/paroquial.'
  },
  {
    label: 'Custo para as Famílias',
    value: '0 € (Gratuito)',
    description: 'Iniciativa paroquial voluntária, sem quaisquer encargos para os participantes.'
  }
]

export const PILOT_METRICS: PilotMetric[] = [
  {
    id: 'volunteers',
    label: 'Jovens Voluntários',
    value: '15',
    description: 'Jovens com formação paroquial disponíveis para visitas semanais em duplas.'
  },
  {
    id: 'seniors',
    label: 'Pessoas Idosas Acompanhadas',
    value: '10',
    description: 'Relações de confiança e companhia regular a quem vive isolado na freguesia.'
  },
  {
    id: 'duration',
    label: 'Duração da Fase Piloto',
    value: '3',
    target: 'meses',
    description: 'Período inicial de experimentação, aprendizagem prática e validação comunitária.'
  },
  {
    id: 'contacts',
    label: 'Momentos de Encontro',
    value: '100–120',
    description: 'Visitas presenciais, conversas calorosas, pequenos passeios e chamadas de apoio.'
  },
  {
    id: 'sessions',
    label: 'Oficinas Digitais Práticas',
    value: '4',
    description: 'Sessões simples para videochamadas com a família e uso do telemóvel sem medos.'
  },
  {
    id: 'partners',
    label: 'Articulação Comunitária',
    value: '1+',
    target: 'parceria',
    description: 'Cooperação com a Paróquia, Centro Social e entidades de proximidade local.'
  }
]

export const HOW_IT_WORKS_STEPS: HowItWorksStep[] = [
  {
    step: 1,
    title: 'Sinalizar',
    description:
      'Identificação respeitosa e discreta de idosos com necessidade de companhia ou literacia digital, através da paróquia ou familiares.',
    iconName: 'Search'
  },
  {
    step: 2,
    title: 'Acolher e Validar',
    description:
      'Avaliação atenta pela coordenação de adultos da paróquia para definir a melhor forma de apoio e garantir todas as salvaguardas.',
    iconName: 'ShieldCheck'
  },
  {
    step: 3,
    title: 'Conectar em Dupla',
    description:
      'Jovens voluntários participam em atividades de companhia, apoio digital e momentos de encontro entre gerações.',
    iconName: 'HeartHandshake'
  },
  {
    step: 4,
    title: 'Acompanhar',
    description:
      'A comunidade acompanha as atividades, recolhe aprendizagens e avalia o impacto humano e social do projeto.',
    iconName: 'Award'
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
    icon: 'Heart'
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
    text: 'Todas as atividades decorrem em duplas ou em espaços comunitários visíveis.',
    category: 'menores'
  },
  {
    id: 'rule-3',
    text: 'Autorização escrita expressa dos pais ou encarregados de educação para todos os voluntários menores.',
    category: 'menores'
  },
  {
    id: 'rule-4',
    text: 'Validação e registo prévio de todas as pessoas seniores apoiadas com consentimento informado.',
    category: 'procedimento'
  },
  {
    id: 'rule-5',
    text: 'Supervisão regular por adultos de referência e responsáveis da Paróquia de Sermonde.',
    category: 'procedimento'
  },
  {
    id: 'rule-6',
    text: 'Não são realizados quaisquer procedimentos médicos, administração de medicamentos ou cuidados de enfermagem.',
    category: 'limites'
  },
  {
    id: 'rule-7',
    text: 'Não é permitida a gestão de dinheiro, acesso a contas bancárias ou guarda de bens de valor.',
    category: 'limites'
  },
  {
    id: 'rule-8',
    text: 'Salvaguarda rigorosa da privacidade pessoal e proteção de dados (RGPD) em todos os registos paroquiais.',
    category: 'limites'
  }
]

export const ODS_GOALS: OdsGoal[] = [
  {
    number: 3,
    title: 'Saúde de Qualidade',
    description: 'Promoção do bem-estar emocional, alívio da solidão e apoio ao envelhecimento ativo na freguesia.',
    color: '#4C9F38'
  },
  {
    number: 4,
    title: 'Educação de Qualidade',
    description: 'Literacia digital prática, inclusiva e acessível para a terceira idade sem termos complicados.',
    color: '#C5192D'
  },
  {
    number: 10,
    title: 'Reduzir as Desigualdades',
    description: 'Combate à exclusão digital e ao isolamento dos idosos face ao avanço tecnológico acelerado.',
    color: '#DD1367'
  },
  {
    number: 11,
    title: 'Cidades e Comunidades Sustentáveis',
    description: 'Fortalecimento da rede comunitária, da cidadania paroquial ativa e da coesão social de Sermonde.',
    color: '#FD6925'
  },
  {
    number: 17,
    title: 'Parcerias para a Implementação dos Objetivos',
    description: 'Articulação entre o Grupo de Jovens, a Paróquia de Sermonde, a Ação Social local e a Diocese do Porto.',
    color: '#19486A'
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
