import {
  type ButtonHTMLAttributes,
  forwardRef,
  type ReactNode,
} from 'react'
import styled, { css, useTheme } from 'styled-components'
import type { DefaultTheme } from 'styled-components'

/** Как в Figma: primary | secondary | onDark */
export type ButtonAppearance = 'primary' | 'secondary' | 'onDark'

/** Совместимость со старым API; предпочтительно `ButtonAppearance`. */
export type ButtonVariant = ButtonAppearance | 'tertiary' | 'destructive'

export type ButtonSize = 'sm' | 'md' | 'lg'

export type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  /** Внешний вид (Figma: Appearance). */
  appearance?: ButtonAppearance
  /**
   * Контекст поверхности: светлая или тёмная область (влияет на secondary и onDark).
   * По умолчанию берётся из `theme.colorMode`.
   */
  surface?: 'light' | 'dark'
  /** Размер; `lg` соответствует Large в макете (min-height 52px). */
  size?: ButtonSize
  fullWidth?: boolean
  loading?: boolean
  /** Подпись; если не переданы `children`, используется `text`. */
  text?: string
  /** Имя иконки слева (как в Figma); пока без каталога — используйте `iconStart`. */
  iconBefore?: string
  /** Имя иконки справа; пока без каталога — используйте `iconEnd`. */
  iconAfter?: string
  iconStart?: ReactNode
  iconEnd?: ReactNode
  /**
   * @deprecated Используйте `appearance`. tertiary → secondary, destructive не в макете v1.
   */
  variant?: ButtonVariant
}

const focusRing = css`
  &:focus-visible {
    outline: none;
    box-shadow: 0 0 0 3px rgba(128, 158, 239, 0.56);
  }
`

const disabledStyles = css`
  &:disabled {
    background-color: ${({ theme }) => theme.colors.light.background.disabled};
    color: ${({ theme }) => theme.colors.light.text.disabled};
    border-color: ${({ theme }) => theme.colors.light.border.disabled};
    cursor: not-allowed;
    opacity: 1;
    box-shadow: none;
  }
`

function palette(theme: DefaultTheme, surface: 'light' | 'dark') {
  return surface === 'dark' ? theme.colors.dark : theme.colors.light
}

function resolveAppearance(
  appearance: ButtonAppearance | undefined,
  variant: ButtonVariant | undefined,
): ButtonAppearance {
  if (appearance) return appearance
  if (variant === 'secondary' || variant === 'tertiary') return 'secondary'
  if (variant === 'onDark') return 'onDark'
  if (variant === 'destructive') return 'primary'
  if (variant === 'primary') return 'primary'
  return 'primary'
}

const Spinner = styled.span`
  box-sizing: border-box;
  width: 1.25rem;
  height: 1.25rem;
  border: 2px solid currentColor;
  border-top-color: transparent;
  border-radius: 50%;
  animation: morion-button-spin 0.65s linear infinite;

  @keyframes morion-button-spin {
    to {
      transform: rotate(360deg);
    }
  }
`

const StyledButton = styled.button<{
  $appearance: ButtonAppearance
  $surface: 'light' | 'dark'
  $size: ButtonSize
  $fullWidth: boolean
  $loading: boolean
}>`
  box-sizing: border-box;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: ${({ theme }) => theme.space.sm};
  margin: 0;
  font-family: ${({ theme }) => theme.font.body};
  font-weight: ${({ theme }) => theme.typography.fontWeight.medium};
  border-style: solid;
  border-width: 1px;
  border-radius: ${({ theme }) => theme.radius.md};
  cursor: pointer;
  text-decoration: none;
  white-space: nowrap;
  transition:
    background-color 0.15s ease,
    border-color 0.15s ease,
    color 0.15s ease,
    box-shadow 0.15s ease,
    opacity 0.15s ease;

  ${({ $fullWidth }) =>
    $fullWidth &&
    css`
      width: 100%;
    `}

  ${({ $loading }) =>
    $loading &&
    css`
      cursor: wait;
      pointer-events: none;
    `}

  ${({ theme, $size }) => {
    const { spacing } = theme.tokens
    switch ($size) {
      case 'sm':
        return css`
          min-height: 2.25rem;
          padding: ${spacing.paddings.xsCompact} ${spacing.paddings.compact};
          font-size: ${theme.typography.fontSize.extraSmall};
          line-height: ${theme.typography.lineHeight.componentExtraSmall};
        `
      case 'lg':
        return css`
          min-height: 52px;
          padding: ${spacing.paddings.compactMedium} ${spacing.paddings.medium};
          font-size: ${theme.typography.fontSize.base};
          line-height: ${theme.typography.lineHeight.componentBase};
        `
      default:
        return css`
          min-height: 2.5rem;
          padding: ${spacing.paddings.compact} ${spacing.paddings.default};
          font-size: ${theme.typography.fontSize.small};
          line-height: ${theme.typography.lineHeight.tight};
        `
    }
  }}

  ${({ theme, $appearance, $surface }) => {
    const light = theme.colors.light
    const c = palette(theme, $surface)

    switch ($appearance) {
      case 'primary': {
        return css`
          background-color: ${light.background.lead.loud.enabled};
          color: ${light.background.base};
          border-color: transparent;

          &:hover:not(:disabled) {
            background-color: ${light.background.lead.loud.hover};
          }
          &:active:not(:disabled) {
            background-color: ${light.background.lead.loud.active};
          }
        `
      }
      case 'secondary': {
        return css`
          background-color: ${c.background.lead.calm.enabled};
          color: ${c.text.loud.enabled};
          border-color: transparent;

          &:hover:not(:disabled) {
            background-color: ${c.background.lead.calm.hover};
          }
          &:active:not(:disabled) {
            background-color: ${c.background.lead.calm.active};
          }
        `
      }
      case 'onDark': {
        if ($surface === 'light') {
          return css`
            background-color: ${light.background.base};
            color: ${light.text.loud.enabled};
            border-color: transparent;

            &:hover:not(:disabled) {
              background-color: ${c.background.lead.calm.hover};
              color: ${c.text.loud.enabled};
            }
            &:active:not(:disabled) {
              background-color: ${light.background.lead.loud.active};
              color: ${light.background.base};
            }
          `
        }
        return css`
          background-color: transparent;
          color: ${c.text.base};
          border-color: transparent;

          &:hover:not(:disabled) {
            background-color: ${c.background.lead.calm.hover};
            color: ${c.text.loud.enabled};
          }
          &:active:not(:disabled) {
            background-color: ${c.background.lead.loud.active};
            color: ${light.background.base};
          }
        `
      }
      default:
        return css``
    }
  }}

  ${focusRing}
  ${disabledStyles}
`

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  function Button(
    {
      appearance,
      surface: surfaceProp,
      variant,
      size = 'md',
      fullWidth = false,
      loading = false,
      disabled,
      type = 'button',
      children,
      text,
      iconBefore,
      iconAfter,
      iconStart,
      iconEnd,
      ...rest
    },
    ref,
  ) {
    const theme = useTheme()
    const surface =
      surfaceProp ?? (theme.colorMode === 'dark' ? 'dark' : 'light')
    const resolved = resolveAppearance(appearance, variant)
    const isDisabled = Boolean(disabled) || loading
    const label = children ?? text
    const start = iconStart
    const end = iconEnd

    return (
      <StyledButton
        ref={ref}
        type={type}
        $appearance={resolved}
        $surface={surface}
        $size={size}
        $fullWidth={fullWidth}
        $loading={loading}
        disabled={isDisabled}
        aria-busy={loading ? true : undefined}
        aria-disabled={isDisabled || undefined}
        data-icon-before={iconBefore}
        data-icon-after={iconAfter}
        {...rest}
      >
        {loading ? (
          <Spinner aria-hidden="true" />
        ) : (
          <>
            {start ? <span aria-hidden="true">{start}</span> : null}
            {label}
            {end ? <span aria-hidden="true">{end}</span> : null}
          </>
        )}
      </StyledButton>
    )
  },
)
