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
    label: 'Entidades parceiras locais',
    current: 1,
    target: 1,
    unit: 'entidade'
  }
]

export const DEMO_ACTIVITIES: DemoActivity[] = [
  {
    id: 'act-1',
    weekday: 'Segunda-feira',
    title: 'Sessão "Primeiros passos no telemóvel"',
    format: 'Grupo',
    status: 'Agendada',
    notes: 'Espaço paroquial com materiais de apoio ilustrados'
  },
  {
    id: 'act-2',
    weekday: 'Quarta-feira',
    title: 'Caminhada de proximidade',
    format: 'Grupo',
    status: 'Agendada',
    notes: 'Percurso acessível no centro cívico de Sermonde'
  },
  {
    id: 'act-3',
    weekday: 'Sexta-feira',
    title: 'Chamada de acompanhamento',
    format: 'Acompanhada',
    status: 'Concluída',
    notes: 'Chamada de rotina em dupla com validação prévia'
  },
  {
    id: 'act-4',
    weekday: 'Sábado',
    title: 'Conversa e partilha de memórias',
    format: 'Grupo',
    status: 'Agendada',
    notes: 'Encontro intergeracional e partilha comunitária'
  }
]

export const DEMO_STATUS_CATEGORIES: DemoCaseCategory[] = [
  {
    status: 'Novo pedido',
    count: 2,
    description: 'Sinalização inicial acolhida pela paróquia ou proximidade familiar.'
  },
  {
    status: 'Em validação pela entidade de referência',
    count: 1,
    description: 'Análise técnica da adequação e preparação das condições de segurança.'
  },
  {
    status: 'Atividade proposta',
    count: 2,
    description: 'Definição da modalidade de apoio (grupo, telemóvel ou chamada).'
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
