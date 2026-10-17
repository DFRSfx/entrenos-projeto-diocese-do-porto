import type { DemoMetricItem, DemoActivity, DemoCaseCategory } from '../types'

export const DEMO_METRICS: DemoMetricItem[] = [
  {
    label: 'Pessoas acompanhadas',
    current: 8,
    target: 10,
    unit: 'pessoas'
  },
  {
    label: 'Jovens voluntários ativos',
    current: 12,
    target: 15,
    unit: 'voluntários'
  },
  {
    label: 'Momentos de contacto',
    current: 46,
    target: 100,
    unit: 'momentos'
  },
  {
    label: 'Sessões digitais realizadas',
    current: 2,
    target: 4,
    unit: 'sessões'
  },
  {
    label: 'Entidades parceiras ativas',
    current: 4,
    target: 4,
    unit: 'entidades'
  }
]

export const DEMO_ACTIVITIES: DemoActivity[] = [
  {
    id: 'act-1',
    weekday: 'Segunda-feira',
    title: 'Sessão "Primeiros passos no telemóvel"',
    format: 'Grupo',
    status: 'Concluída',
    notes: 'Centro Social de Sermonde · Espaço cedido pela Junta de Freguesia'
  },
  {
    id: 'act-2',
    weekday: 'Quarta-feira',
    title: 'Workshop de Dança Tradicional e Rancho',
    format: 'Grupo',
    status: 'Agendada',
    notes: 'Dinamizado com a Associação Sermonde Cultural com seniores e voluntários'
  },
  {
    id: 'act-3',
    weekday: 'Quinta-feira',
    title: 'Visita de Proximidade & Vivências',
    format: 'Acompanhada',
    status: 'Agendada',
    notes: 'Articulação de acolhimento com utentes da Tenda do Encontro (Maranatha - IPSS)'
  },
  {
    id: 'act-4',
    weekday: 'Sexta-feira',
    title: 'Workshop de Música & Ritmos Tradicionais',
    format: 'Grupo',
    status: 'Agendada',
    notes: 'Dinamizado com a Tuna Juvenil de Sermonde — cânticos e partilha musical'
  },
  {
    id: 'act-5',
    weekday: 'Sábado',
    title: 'Chamada de Acompanhamento e Apoio',
    format: 'Acompanhada',
    status: 'Concluída',
    notes: 'Contacto telefónico de rotina em dupla de jovens com supervisão paroquial'
  }
]

export const DEMO_STATUS_CATEGORIES: DemoCaseCategory[] = [
  {
    status: 'Novo pedido',
    count: 2,
    description: 'Sinalização inicial acolhida pela paróquia, proximidade familiar ou parceiros locais.'
  },
  {
    status: 'Em validação pela entidade de referência',
    count: 1,
    description: 'Análise de adequação e preparação das condições de segurança.'
  },
  {
    status: 'Atividade proposta',
    count: 3,
    description: 'Definição da modalidade de apoio (visita, oficina com parceiros ou inclusão digital).'
  },
  {
    status: 'Acompanhamento em curso',
    count: 8,
    description: 'Participação regular e ativa nas atividades planeadas do piloto.'
  },
  {
    status: 'Concluído',
    count: 3,
    description: 'Objetivo de inclusão inicial ou ciclo de apoio concluído com sucesso.'
  }
]
