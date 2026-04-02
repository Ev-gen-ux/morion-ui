import {
  typographyBase,
  typographyMD,
  typographyXL,
  typographyXS,
} from './tokens/typography'

export { typographyBase, typographyXL, typographyMD, typographyXS }

const interStack = 'Inter, system-ui, sans-serif'

const md = typographyMD

/**
 * Типографика по умолчанию: масштаб **MD** + числовые веса для CSS.
 * Масштабы XL / MD / XS доступны через `typography.scales`.
 */
export const typography = {
  fontFamily: {
    body: interStack,
    heading: interStack,
    component: interStack,
    monospace: md.fontFamily.monospace,
  },
  fontSize: {
    h1: md.fontSize.heading.h1,
    h2: md.fontSize.heading.h2,
    h3: md.fontSize.heading.h3,
    h4: md.fontSize.heading.h4,
    h5: md.fontSize.heading.h5,
    h6: md.fontSize.heading.h6,
    base: md.fontSize.text.base,
    small: md.fontSize.component.small,
    sm: md.fontSize.component.small,
    extraSmall: md.fontSize.text.extraSmall,
    xl: md.fontSize.heading.h4,
  },
  lineHeight: {
    tight: md.lineHeight.component.small,
    componentBase: md.lineHeight.component.base,
    componentSmall: md.lineHeight.component.small,
    componentExtraSmall: md.lineHeight.component.extraSmall,
    textBase: md.lineHeight.text.base,
    textSmall: md.lineHeight.text.small,
  },
  fontWeight: {
    regular: 400,
    medium: 500,
    semiBold: 600,
  },
  scales: {
    xl: typographyXL,
    md: typographyMD,
    xs: typographyXS,
  },
  base: typographyBase,
} as const
