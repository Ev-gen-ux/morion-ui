import { lightTheme } from './tokens/colors'

/** Палитра примитивов. */
export { palette, palette as colorPrimitives } from './tokens/colors'

export const colorsLight = lightTheme

export { darkTheme as colorsDark } from './tokens/colors'

/**
 * Плоский набор семантических цветов (светлая тема) для `theme.color`
 * и простых компонентов.
 */
export const semanticColors = {
  text: colorsLight.text.base,
  textMuted: colorsLight.text.secondary,
  surface: colorsLight.background.base,
  surfaceMuted: colorsLight.background.neutral.section,
  border: colorsLight.border.neutral.global,
  primary: colorsLight.background.lead.loud.enabled,
  primaryHover: colorsLight.background.lead.loud.hover,
} as const
