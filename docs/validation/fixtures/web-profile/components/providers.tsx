'use client';

import { createTheme, MantineProvider, Modal } from '@mantine/core';
import type { ReactNode } from 'react';
import { tokens } from '../lib/tokens';

const theme = createTheme({
  fontFamily: 'Arial, Helvetica, sans-serif',
  primaryColor: 'workshop',
  primaryShade: 6,
  defaultRadius: 'md',
  colors: {
    workshop: ['#eef8f4', '#dcece5', '#b8d8cb', '#91c2b0', '#6daa94', '#4a8b76', tokens.accent, '#214c46', '#193c37', '#102c28'],
  },
  components: {
    Modal: Modal.extend({
      styles: {
        content: { border: `1px solid ${tokens.border}`, backgroundColor: tokens.surface },
        title: { color: tokens.ink, fontWeight: 700 },
      },
    }),
  },
});

export function Providers({ children }: { children: ReactNode }) {
  return <MantineProvider theme={theme} forceColorScheme="light" cssVariablesResolver={() => ({
    variables: {
      '--fixture-ink': tokens.ink, '--fixture-canvas': tokens.canvas,
      '--fixture-surface': tokens.surface, '--fixture-border': tokens.border,
      '--fixture-accent': tokens.accent, '--fixture-muted': tokens.muted,
    },
    light: {}, dark: {},
  })}>{children}</MantineProvider>;
}
