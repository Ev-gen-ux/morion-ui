import { borderRadius, spacerScale, spacingSemantic } from './tokens/spacing'

/** Числовая шкала отступов (бывший `_spacers`). */
export { spacerScale }

/** Семантические группы: inner / outer / paddings. */
export const spacing = spacingSemantic

/** Радиусы. */
export { borderRadius }

/** Радиусы с алиасами sm / md / lg для компонентов. */
export const radius = {
  componentInner: borderRadius.componentInner,
  componentBase: borderRadius.componentBase,
  sectionInner: borderRadius.sectionInner,
  sectionBase: borderRadius.sectionBase,
  containerBase: borderRadius.containerBase,
  rounded: borderRadius.rounded,
  sm: borderRadius.componentInner,
  md: borderRadius.componentBase,
  lg: borderRadius.sectionInner,
} as const

/**
 * Часто используемые шаги шкалы (маппинг на `spacerScale`).
 * @deprecated Имя `spacers` — алиас к `space`.
 */
export const space = {
  xs: spacerScale['4'],
  sm: spacerScale['8'],
  md: spacerScale['12'],
  lg: spacerScale['16'],
  xl: spacerScale['24'],
} as const

export const spacers = space
