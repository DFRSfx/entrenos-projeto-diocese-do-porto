// Configuração e Conteúdo Oficial do Projeto EntreNós
// Fonte: Documento Oficial de Candidatura (PDF) — Concurso «Atreve-te a Sonhar!» (4.ª edição)
// Entidades: Secretariado da Pastoral Social da Diocese do Porto · Paróquia de Sermonde (São Pedro) · Grupo de Jovens de Sermonde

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
  tagline: 'Rede de proximidade para combater a solidão e a exclusão digital',
  group: 'Grupo de Jovens de Sermonde',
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
    maps: 'https://www.google.com/maps/place//data=!4m2!3m1!1s0xd247bfcaf9e2753:0xa4005dea4606d5e9?sa=X&ved=1t:8290&ictx=111'
  }
}
