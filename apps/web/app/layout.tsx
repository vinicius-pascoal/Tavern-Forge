import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { APP_NAME } from '@tavern-forge/shared';
import './globals.css';

export const metadata: Metadata = {
  title: APP_NAME,
  description: 'RPG campaign workspace for maps, dice, combat and notes.'
};

export default function RootLayout({
  children
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
