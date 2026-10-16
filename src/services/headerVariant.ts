import { ref } from 'vue'

export type LogoFormat = 'horiz' | 'horiz-transparent' | 'rect'
export type ReplaceScope = 'lockup' | 'entrenos-only'

export interface HeaderVariantState {
  activeLogo: number | null // 1, 2, 3, 4 ou null para o header original
  format: LogoFormat
  scope: ReplaceScope
  heightPx: number
}

// Estado reativo global do testador de cabeçalho
// Por padrão: formato Horizontal Navbar e tamanho grande (56px) para máxima visibilidade e legibilidade
export const headerTestState = ref<HeaderVariantState>({
  activeLogo: null,
  format: 'horiz',
  scope: 'lockup',
  heightPx: 56
})

export const LOGO_METADATA = [
  {
    id: 1,
    title: 'Opção 1 — EntreNós Clássico Puro',
    description: 'Design harmonioso em roxo diocesano sobre fundo branco limpo.',
    bg: '#ffffff',
    dominantColor: '#4c1d95',
    aspectHoriz: '3.24:1'
  },
  {
    id: 2,
    title: 'Opção 2 — EntreNós Linhas Profundas',
    description: 'Traço refinado com contraste de roxo escuro (#6F1489) e lilás suave (#B18BBC).',
    bg: '#ffffff',
    dominantColor: '#6f1489',
    aspectHoriz: '3.36:1'
  },
  {
    id: 3,
    title: 'Opção 3 — EntreNós Edição Lilás',
    description: 'Fundo em tom lavanda/lilás (#EACEF4) com lettering de alto impacto e contraste.',
    bg: '#eacef4',
    dominantColor: '#49025e',
    aspectHoriz: '3.47:1'
  },
  {
    id: 4,
    title: 'Opção 4 — EntreNós Equilíbrio Moderno',
    description: 'Composição equilibrada com separação nítida entre ícone e tipografia.',
    bg: '#ffffff',
    dominantColor: '#6f1489',
    aspectHoriz: '3.36:1'
  }
]

export const getLogoUrl = (logoNum: number, format: LogoFormat): string => {
  switch (format) {
    case 'horiz':
      return `/logo${logoNum}-horiz.png`
    case 'horiz-transparent':
      return `/logo${logoNum}-horiz-transparent.png`
    case 'rect':
      return `/logo${logoNum}-rect.png`
    default:
      return `/logo${logoNum}-horiz.png`
  }
}

export const setHeaderVariant = (logoNum: number | null) => {
  headerTestState.value.activeLogo = logoNum
}
