import { darkTheme, lightTheme, palette } from './colors'
import { borderRadius, spacerScale, spacingSemantic } from './spacing'
import { typographyBase, typographyMD, typographyXL, typographyXS } from './typography'

/**
 * Полный набор токенов (структура как в прежнем `tokens.json`).
 */
export const tokens = {
  _palette: palette,
  _typographyBase: typographyBase,
  _spacers: spacerScale,
  'typography/XL': typographyXL,
  'typography/MD': typographyMD,
  'typography/XS': typographyXS,
  borderRadius,
  spacing: spacingSemantic,
  'colors/light theme': lightTheme,
  'colors/dark theme': darkTheme,
} as const

export type Tokens = typeof tokens
