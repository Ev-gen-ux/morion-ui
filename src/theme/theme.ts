import type { DefaultTheme } from 'styled-components'
import { tokens } from './tokens'
import { colorsDark, colorsLight, semanticColors } from './colors'
import { radius, space } from './spacers'
import { typography } from './typography'
import { zIndex } from './z-index'

export const theme: DefaultTheme = {
  tokens,
  colorMode: 'light',
  colors: {
    light: colorsLight,
    dark: colorsDark,
  },
  color: semanticColors,
  space,
  radius,
  font: typography.fontFamily,
  zIndex,
  typography,
}

declare module 'styled-components' {
  export interface DefaultTheme {
    tokens: typeof tokens
    colorMode: 'light' | 'dark'
    colors: {
      light: typeof colorsLight
      dark: typeof colorsDark
    }
    color: typeof semanticColors
    space: typeof space
    radius: typeof radius
    font: typeof typography.fontFamily
    zIndex: typeof zIndex
    typography: typeof typography
  }
}
