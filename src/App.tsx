import { ThemeProvider } from 'styled-components'
import { Button } from './components/Button'
import { GlobalStyle, theme } from './theme'

export function App() {
  return (
    <ThemeProvider theme={theme}>
      <GlobalStyle />
      <main
        style={{
          minHeight: '100vh',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 24,
          fontFamily: theme.font.body,
          color: theme.color.text,
          background: theme.color.surfaceMuted,
          padding: 24,
        }}
      >
        <h1
          style={{
            margin: 0,
            fontSize: theme.typography.fontSize.xl,
            fontWeight: theme.typography.fontWeight.semiBold,
          }}
        >
          Morion UI
        </h1>
        <p style={{ margin: 0, color: theme.color.textMuted }}>
          Button — варианты и состояния
        </p>

        <section style={{ display: 'flex', flexDirection: 'column', gap: 12, alignItems: 'center' }}>
          <span style={{ fontSize: 12, color: theme.color.textMuted }}>
            appearance (surface light)
          </span>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, justifyContent: 'center' }}>
            <Button appearance="primary">Primary</Button>
            <Button appearance="secondary">Secondary</Button>
            <Button appearance="onDark" surface="light">
              onDark · light
            </Button>
            <Button appearance="primary" disabled>
              Disabled
            </Button>
            <Button appearance="primary" loading>
              Loading
            </Button>
          </div>
        </section>

        <section
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: 12,
            alignItems: 'center',
            width: '100%',
            maxWidth: 480,
            padding: 24,
            borderRadius: theme.radius.md,
            background: theme.colors.dark.background.base,
            color: theme.colors.dark.text.base,
          }}
        >
          <span style={{ fontSize: 12, opacity: 0.85 }}>Тёмная поверхность (surface dark)</span>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, justifyContent: 'center' }}>
            <Button appearance="primary">Primary</Button>
            <Button appearance="secondary" surface="dark">
              Secondary
            </Button>
            <Button appearance="onDark" surface="dark">
              onDark
            </Button>
          </div>
        </section>

        <section style={{ display: 'flex', flexDirection: 'column', gap: 12, alignItems: 'center' }}>
          <span style={{ fontSize: 12, color: theme.color.textMuted }}>Размеры</span>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, alignItems: 'center' }}>
            <Button appearance="primary" size="sm">
              Small
            </Button>
            <Button appearance="primary" size="md">
              Medium
            </Button>
            <Button appearance="primary" size="lg">
              Large (52px)
            </Button>
          </div>
        </section>

        <Button appearance="primary" fullWidth style={{ maxWidth: 320 }}>
          Full width
        </Button>
      </main>
    </ThemeProvider>
  )
}
