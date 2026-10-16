export type LogoPosicao = 'horizontal' | 'vertical'

export const LOGO_METADATA = [
  {
    id: 1,
    title: 'Opção 1 — EntreNós Clássico Puro',
    description: 'Design harmonioso em roxo diocesano sobre fundo branco limpo.',
    bg: '#ffffff',
    dominantColor: '#4c1d95'
  },
  {
    id: 2,
    title: 'Opção 2 — EntreNós Linhas Profundas',
    description: 'Traço refinado com contraste de roxo escuro (#6F1489) e lilás suave (#B18BBC).',
    bg: '#ffffff',
    dominantColor: '#6f1489'
  },
  {
    id: 3,
    title: 'Opção 3 — EntreNós Edição Lilás',
    description: 'Fundo em tom lavanda/lilás (#EACEF4) com lettering de alto impacto e contraste.',
    bg: '#eacef4',
    dominantColor: '#49025e'
  },
  {
    id: 4,
    title: 'Opção 4 — EntreNós Equilíbrio Moderno',
    description: 'Composição equilibrada com separação nítida entre ícone e tipografia.',
    bg: '#ffffff',
    dominantColor: '#6f1489'
  }
]

/**
 * Obtém o URL do logótipo consoante o número e o parâmetro de URL (ex: ?posicao=horizontal ou ?posicao=vertical)
 * Predefinição: horizontal (/logo{num}-horiz.png)
 */
export const getLogoUrl = (logoNum: number, posicao?: string): string => {
  const norm = (posicao || '').toLowerCase().trim()
  if (norm === 'vertical' || norm === 'rect' || norm === 'normal') {
    return `/logo${logoNum}-rect.png`
  }
  return `/logo${logoNum}-horiz.png`
}
