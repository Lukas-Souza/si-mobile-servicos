// palette-v2.ts
// Paleta alternativa: azul-marinho (confiança) + âmbar (movimento/entrega)

export const colors = {
  // Marca / ações principais
  primary: '#1E3A5F',       // azul-marinho profundo
  primaryPressed: '#15293F',
  primaryLight: '#D6E0EA',

  // Destaque (CTAs, status em andamento)
  accent: '#F4A527',        // âmbar
  accentPressed: '#D98C10',
  accentLight: '#FDEBC8',

  // Base
  background: '#F7F6F3',    // off-white levemente quente
  surface: '#FFFFFF',
  border: '#E3E1DC',
  divider: '#ECEAE5',

  // Texto
  text: '#1C1F26',
  muted: '#6B7280',
  placeholder: '#A7ADB8',
  white: '#FFFFFF',

  // Semânticas (feedback)
  success: '#2E7D4F',
  successLight: '#DCEFE2',
  danger: '#C13B3B',
  dangerLight: '#F6DADA',
  warning: '#F4A527',
  warningLight: '#FDEBC8',
  info: '#2D7A8C',
  infoLight: '#D9EBEE',

  // Overlay / sombra
  overlay: 'rgba(28, 31, 38, 0.45)',
  shadow: '#1C1F26',
} as const;