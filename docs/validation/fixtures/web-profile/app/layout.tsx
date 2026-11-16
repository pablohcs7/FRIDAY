import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { ColorSchemeScript, mantineHtmlProps } from '@mantine/core';
import '@mantine/core/styles.css';
import './globals.css';
import { Providers } from '../components/providers';
import { StyledRegistry } from '../components/styled-registry';

export const metadata: Metadata = { title: 'Oficina · FRIDAY web profile', description: 'Fixture local de validação do perfil web.' };

export default function RootLayout({ children }: { children: ReactNode }) {
  return <html lang="pt-BR" {...mantineHtmlProps}>
    <head><ColorSchemeScript forceColorScheme="light" /></head>
    <body><StyledRegistry><Providers>{children}</Providers></StyledRegistry></body>
  </html>;
}
