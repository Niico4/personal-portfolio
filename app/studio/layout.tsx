import type { ReactNode } from 'react';

import { RootShell } from '@/components/layout/root-shell';

export default function StudioLayout({ children }: { children: ReactNode }) {
  return <RootShell lang="en-US">{children}</RootShell>;
}
