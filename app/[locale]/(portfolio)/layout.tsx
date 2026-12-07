import type { ReactNode } from 'react';

import { Footer } from '@/components/layout/footer';
import { Navbar } from '@/components/layout/navbar/navbar';

export default function PortfolioLayout({ children }: { children: ReactNode }) {
  return (
    <div className="mx-auto flex min-h-dvh w-[calc(100%-3rem)] max-w-170 flex-col pt-7 pb-8 text-foreground has-data-[layout=wide]:max-w-272 max-[360px]:w-[calc(100%-2rem)]">
      <div className="mx-auto w-full max-w-170">
        <Navbar />
      </div>

      <main className="min-w-0 flex-1">{children}</main>

      <Footer />
    </div>
  );
}
