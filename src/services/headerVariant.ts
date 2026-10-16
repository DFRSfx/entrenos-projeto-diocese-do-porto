import { ref, computed } from 'vue'

export type LogoFormat = 'rect' | 'rect-transparent' | 'horiz' | 'horiz-transparent' | 'original'
export type ReplaceScope = 'lockup' | 'entrenos-only'

export interface HeaderVariantState {
  activeLogo: number | null // 1, 2, 3, 4 ou null para o header original
  format: LogoFormat
  scope: ReplaceScope
  heightPx: number
}

// Estado reativo global do testador de cabeçalho
export const headerTestState = ref<HeaderVariantState>({
  activeLogo: null,
  format: 'rect',
  scope: 'lockup',
  heightPx: 44
})

export const LOGO_METADATA = [
  {
    id: 1,
    title: 'Opção 1 — EntreNós Clássico Puro',
    description: 'Design harmonioso em roxo diocesano sobre fundo branco limpo.',
    bg: '#ffffff',
    dominantColor: '#4c1d95',
    aspectRect: '1.37:1',
    aspectHoriz: '3.29:1',
    rectSize: '823 × 602 px',
    horizSize: '855 × 260 px'
  },
  {
    id: 2,
    title: 'Opção 2 — EntreNós Linhas Profundas',
    description: 'Traço refinado com contraste de roxo escuro (#6F1489) e lilás suave (#B18BBC).',
    bg: '#ffffff',
    dominantColor: '#6f1489',
    aspectRect: '1.14:1',
    aspectHoriz: '3.42:1',
    rectSize: '666 × 583 px',
    horizSize: '889 × 260 px'
  },
  {
    id: 3,
    title: 'Opção 3 — EntreNós Edição Lilás',
    description: 'Fundo em tom lavanda/lilás (#EACEF4) com lettering de alto impacto e contraste.',
    bg: '#eacef4',
    dominantColor: '#49025e',
    aspectRect: '1.15:1',
    aspectHoriz: '3.51:1',
    rectSize: '671 × 583 px',
    horizSize: '912 × 260 px'
  },
  {
    id: 4,
    title: 'Opção 4 — EntreNós Equilíbrio Moderno',
    description: 'Composição equilibrada com separação nítida entre ícone e tipografia.',
    bg: '#ffffff',
    dominantColor: '#6f1489',
    aspectRect: '1.09:1',
    aspectHoriz: '3.42:1',
    rectSize: '666 × 611 px',
    horizSize: '889 × 260 px'
  }
]

export const getLogoUrl = (logoNum: number, format: LogoFormat): string => {
  switch (format) {
    case 'rect':
      return `/logo${logoNum}-rect.png`
    case 'rect-transparent':
      return `/logo${logoNum}-rect-transparent.png`
    case 'horiz':
      return `/logo${logoNum}-horiz.png`
    case 'horiz-transparent':
      return `/logo${logoNum}-horiz-transparent.png`
    case 'original':
      return `/logo${logoNum}.jpeg`
    default:
      return `/logo${logoNum}-rect.png`
  }
}

export const setHeaderVariant = (logoNum: number | null) => {
  headerTestState.value.activeLogo = logoNum
}
