import type { ReactNode } from 'react';

import { monaSans, syne } from '@/fonts';
import { cn } from '@/lib/utils';

import '@/globals.css';

interface RootShellProps {
  lang: string;
  children: ReactNode;
}

export const RootShell = ({ lang, children }: RootShellProps) => (
  <html
    lang={lang}
    className={cn(
      'scrollbar-thin scrollbar-thumb-brand/60 scrollbar-track-background',
      monaSans.variable,
      syne.variable,
    )}
  >
    <body className="bg-background font-sans text-fg-default antialiased">
      {children}
    </body>
  </html>
);
