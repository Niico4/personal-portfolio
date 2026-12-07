import type { Metadata } from 'next';
import { getTranslations } from 'next-intl/server';

import { RootShell } from '@/components/layout/root-shell';
import { NotFoundView } from '@/components/shared/not-found-view';
import { routing } from '@/i18n/routing';

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations({
    locale: routing.defaultLocale,
    namespace: 'NotFound',
  });

  return {
    title: t('badge'),
    robots: {
      index: false,
      follow: false,
    },
  };
}

export default function GlobalNotFound() {
  return (
    <RootShell lang="es-CO">
      <NotFoundView locale={routing.defaultLocale} />
    </RootShell>
  );
}
