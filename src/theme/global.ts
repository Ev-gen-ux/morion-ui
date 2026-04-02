import { createGlobalStyle } from 'styled-components'
import { semanticColors } from './colors'
import { typography } from './typography'

/**
 * Глобальные стили и CSS-переменные на основе токенов.
 * Подключайте рядом с ThemeProvider.
 */
export const GlobalStyle = createGlobalStyle`
  *,
  *::before,
  *::after {
    box-sizing: border-box;
  }

  :root {
    --color-text: ${semanticColors.text};
    --color-text-muted: ${semanticColors.textMuted};
    --color-surface: ${semanticColors.surface};
    --color-surface-muted: ${semanticColors.surfaceMuted};
    --color-border: ${semanticColors.border};
    --color-primary: ${semanticColors.primary};
    --color-primary-hover: ${semanticColors.primaryHover};
    --font-body: ${typography.fontFamily.body};
  }

  body {
    margin: 0;
    font-family: var(--font-body);
    color: var(--color-text);
    -webkit-font-smoothing: antialiased;
  }
`
