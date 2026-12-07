import { getLocale, getTranslations } from 'next-intl/server';

import { getProjectList } from '@/sanity/lib/fetchers/project.fetcher';

import { ProjectIndexItem } from './components/project-index-item';

export const ProjectsView = async () => {
  const locale = await getLocale();

  const [projects, t, common] = await Promise.all([
    getProjectList(locale),
    getTranslations('Projects'),
    getTranslations('Common'),
  ]);

  const isEnglishComplete = projects.every(
    ({ isEnglishComplete }) => isEnglishComplete,
  );

  return (
    <>
      {locale === 'en' && !isEnglishComplete && (
        <p className="mt-6 rounded-lg border border-border bg-card px-4 py-3 text-sm text-fg-secondary">
          {common('fallbackNotice')}
        </p>
      )}

      <header className="pt-[clamp(2.4rem,6vw,4rem)] pb-[clamp(1.4rem,3vw,2rem)]">
        <h1 className="font-display text-[clamp(2rem,5vw,2.7rem)] leading-[1.08] font-semibold tracking-[-0.035em] text-balance">
          {t('title')}
        </h1>
      </header>

      {projects.length > 0 ? (
        <ul className="divide-y divide-border">
          {projects.map((project) => (
            <ProjectIndexItem key={project.id} project={project} />
          ))}
        </ul>
      ) : (
        <p className="text-sm text-fg-muted">{t('empty')}</p>
      )}
    </>
  );
};
