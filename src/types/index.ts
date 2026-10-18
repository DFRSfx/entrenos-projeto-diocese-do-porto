export interface NavigationItem {
  label: string
  to: string
  isAction?: boolean
}

export interface PilotMetric {
  id: string
  label: string
  value: string
  target?: string
  description?: string
}

export interface HowItWorksStep {
  number: string
  title: string
  description: string
  details?: string[]
  badge?: string
  timing?: string
}

export interface SafetyRule {
  id: number | string
  title: string
  description: string
  category?: 'espaco' | 'menores' | 'dispositivos' | 'seguros' | 'limites'
}

export interface OdsItem {
  code: string
  title: string
  description: string
  accentColor?: string
}

export type DemoStatus =
  | 'Tema em preparação'
  | 'Materiais articulados'
  | 'Inscrições e acolhimento'
  | 'Sessão realizada'
  | 'Balanço efetuado'

export interface DemoMetricItem {
  label: string
  current: number
  target: number
  unit?: string
}

export interface DemoActivity {
  id: string
  weekday: string
  title: string
  format: 'Workshop' | 'Oficina Digital'
  status: 'Agendada' | 'Concluída'
  notes?: string
}

export interface DemoCaseCategory {
  status: DemoStatus
  count: number
  description: string
}

export interface CommunityPartner {
  id: string
  name: string
  logo: string
  website?: string
  email?: string
  facebook?: string
  instagram?: string
  category?: string
  roleSummary?: string
  description?: string
  quote?: string
  highlights?: string[]
}
