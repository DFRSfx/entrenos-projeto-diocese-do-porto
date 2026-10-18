import type { DemoMetricItem, DemoActivity, DemoCaseCategory } from '../types'

// Indicadores Fictícios Demonstrativos — Modelo Oficial de 12 Workshops Intergeracionais
export const DEMO_METRICS: DemoMetricItem[] = [
  {
    label: 'Workshops planeados',
    current: 4,
    target: 12,
    unit: 'workshops'
  },
  {
    label: 'Presenças estimadas acumuladas',
    current: 42,
    target: 120,
    unit: 'presenças'
  },
  {
    label: 'Participantes únicos envolvidos',
    current: 14,
    target: 20,
    unit: 'pessoas'
  },
  {
    label: 'Oficinas de telemóvel realizadas',
    current: 1,
    target: 3,
    unit: 'oficinas'
  },
  {
    label: 'Entidades parceiras articuladas',
    current: 4,
    target: 4,
    unit: 'entidades'
  }
]

export const DEMO_ACTIVITIES: DemoActivity[] = [
  {
    id: 'act-1',
    weekday: 'Mês 1 · Sessão 1',
    title: 'Workshop de Dança Tradicional e Ritmos Locais',
    format: 'Workshop',
    status: 'Concluída',
    notes: 'Dinamizado com a Associação Sermonde Cultural · Centro Social de Sermonde'
  },
  {
    id: 'act-2',
    weekday: 'Mês 1 · Sessão 2',
    title: 'Oficina de Telemóvel: Primeiros Passos e Contactos',
    format: 'Oficina Digital',
    status: 'Concluída',
    notes: 'Dinamizado pelo Grupo de Jovens · Apoio paciente com o próprio equipamento'
  },
  {
    id: 'act-3',
    weekday: 'Mês 1 · Sessão 3',
    title: 'Sessão de Partilha de Vivências e Memórias',
    format: 'Workshop',
    status: 'Agendada',
    notes: 'Articulação com a Tenda do Encontro (Maranatha) · Centro Social de Sermonde'
  },
  {
    id: 'act-4',
    weekday: 'Mês 1 · Sessão 4',
    title: 'Workshop de Expressão Musical e Instrumentos',
    format: 'Workshop',
    status: 'Agendada',
    notes: 'Dinamizado com a Tuna Juvenil de Sermonde · Centro Social de Sermonde'
  },
  {
    id: 'act-5',
    weekday: 'Mês 2 · Sessão 1',
    title: 'Oficina de Telemóvel: Videochamadas e Fotografias',
    format: 'Oficina Digital',
    status: 'Agendada',
    notes: 'Apoio sem reter passwords ou dados sensíveis · Grupo de Jovens'
  }
]

export const DEMO_STATUS_CATEGORIES: DemoCaseCategory[] = [
  {
    status: 'Tema em preparação',
    count: 2,
    description: 'Articulação do tema e dinâmicas intergeracionais com a entidade parceira.'
  },
  {
    status: 'Materiais articulados',
    count: 3,
    description: 'Preparação dos consumíveis, fichas informativas e sala no Centro Social.'
  },
  {
    status: 'Inscrições e acolhimento',
    count: 2,
    description: 'Registo prévio preferencial pelos 4 canais locais e gestão de lotação.'
  },
  {
    status: 'Sessão realizada',
    count: 2,
    description: 'Workshop concluído no Centro Social com registo de presenças participadas.'
  },
  {
    status: 'Balanço efetuado',
    count: 2,
    description: 'Recolha facultativa de opiniões e consolidação de aprendizagens para o Kit.'
  }
]
