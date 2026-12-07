import {
  IconArrowLeft,
  IconArrowRight,
  IconArrowUpRight,
} from '@tabler/icons-react';
import type { Metadata } from 'next';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { getLocale, getTranslations } from 'next-intl/server';

import { buttonVariants } from '@/components/ui/button';
import { getPathname, Link } from '@/i18n/navigation';
import { routing } from '@/i18n/routing';
import {
  getProjectDetailBySlug,
  getProjectList,
} from '@/sanity/lib/fetchers/project.fetcher';
import type { ProjectListItem } from '@/sanity/lib/types/project.type';
import { createPageMetadata } from '@/utils/seo/create-page-metadata';

import { ProjectSections } from '../components/project-sections';

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const locale = await getLocale();

  const [project, t] = await Promise.all([
    getProjectDetailBySlug(slug, locale),
    getTranslations('ProjectDetail'),
  ]);

  if (!project) notFound();

  const path = `/projects/${encodeURIComponent(project.slug)}` as const;

  return createPageMetadata({
    locale,
    title: project.title,
    description: project.shortDescription,
    path,
    availableLocales: project.isDetailEnglishComplete
      ? routing.locales
      : [routing.defaultLocale],
    image: {
      url: getPathname({
        href: `${path}/opengraph-image`,
        locale,
      }),
      alt: t('imagePreviewAlt', { title: project.title }),
      width: 1200,
      height: 630,
      type: 'image/png',
    },
  });
}

export async function generateStaticParams() {
  const projects = await getProjectList(routing.defaultLocale);

  return projects.map(({ slug }) => ({ slug }));
}

const getAdjacentProjects = (projects: ProjectListItem[], slug: string) => {
  const index = projects.findIndex((project) => project.slug === slug);

  return {
    previousProject: index > 0 ? projects[index - 1] : null,
    nextProject: index >= 0 ? (projects[index + 1] ?? null) : null,
  };
};

export default async function ProjectDetailPage({ params }: Props) {
  const { slug } = await params;
  const locale = await getLocale();

  const [project, projects, t, common] = await Promise.all([
    getProjectDetailBySlug(slug, locale),
    getProjectList(routing.defaultLocale),
    getTranslations('ProjectDetail'),
    getTranslations('Common'),
  ]);

  if (!project) notFound();

  const { title, shortDescription, media } = project;

  const { previousProject, nextProject } = getAdjacentProjects(projects, slug);

  const resources = [
    {
      label: t('figma'),
      url: media.figmaUrl,
      type: 'figma',
    },
    {
      label: t('repository'),
      url: media.repositoryUrl,
      type: 'repository',
    },
    {
      label: t('demo'),
      url: media.liveUrl,
      type: 'demo',
    },
  ];

  return (
    <article>
      {locale === 'en' && !project.isDetailEnglishComplete && (
        <p className="mt-6 rounded-lg border border-border bg-card px-4 py-3 text-sm text-fg-secondary">
          {common('fallbackNotice')}
        </p>
      )}

      <header className="pt-[clamp(2.25rem,6vw,4.3rem)] pb-6">
        <div className="flex items-center gap-[0.9rem]">
          {media.iconURL && (
            <Image
              src={media.iconURL}
              alt=""
              width={52}
              height={52}
              className="size-12 shrink-0 object-contain"
            />
          )}

          <h1 className="font-display text-[clamp(2.2rem,5vw,3rem)] leading-[1.05] font-semibold tracking-[-0.035em] wrap-anywhere">
            {title}
          </h1>
        </div>

        <p className="mt-[1.2rem] max-w-[47ch] text-[clamp(1.12rem,2.4vw,1.4rem)] leading-[1.48] tracking-[-0.02em] text-pretty">
          {shortDescription}
        </p>

        {resources.some(({ url }) => url) && (
          <ul
            aria-label={t('resources')}
            className="mt-5 flex flex-wrap items-center gap-2"
          >
            {resources.map(
              ({ label, url, type }) =>
                url && (
                  <li key={type}>
                    <a
                      href={url}
                      target="_blank"
                      rel="noopener noreferrer"
                      data-analytics-event="project_resource_clicked"
                      data-project-slug={project.slug}
                      data-resource={type}
                      className={buttonVariants({
                        variant: type === 'demo' ? 'default' : 'soft',
                        size: 'sm',
                        radius: 'full',
                        className:
                          type === 'demo'
                            ? undefined
                            : 'font-normal text-fg-secondary',
                      })}
                    >
                      {label}

                      <IconArrowUpRight
                        aria-hidden="true"
                        stroke={1.5}
                        className="size-3.5 button-icon-up-right"
                      />
                    </a>
                  </li>
                ),
            )}
          </ul>
        )}
      </header>

      <ProjectSections project={project} />

      {(previousProject || nextProject) && (
        <nav
          aria-label={t('projectNav')}
          className="mt-8 border-t border-border pt-[1.2rem]"
        >
          <div className="grid gap-4 min-[541px]:grid-cols-2">
            {previousProject && (
              <Link
                href={`/projects/${encodeURIComponent(previousProject.slug)}`}
                className="group/button grid min-w-0 gap-1 focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-ring"
              >
                <small className="text-xs text-muted-foreground">
                  {t('previous')}
                </small>

                <span className="flex items-center gap-2 font-display text-[1.45rem] font-semibold tracking-[-0.035em] group-hover/button:text-primary">
                  <IconArrowLeft
                    aria-hidden="true"
                    size={20}
                    className="shrink-0 button-icon-left"
                  />

                  <span className="min-w-0 wrap-anywhere">
                    {previousProject.title}
                  </span>
                </span>
              </Link>
            )}

            {nextProject && (
              <Link
                href={`/projects/${encodeURIComponent(nextProject.slug)}`}
                className="group/button grid min-w-0 gap-1 text-right focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-ring min-[541px]:col-start-2"
              >
                <small className="text-xs text-muted-foreground">
                  {t('next')}
                </small>

                <span className="flex items-center justify-end gap-2 font-display text-[1.45rem] font-semibold tracking-[-0.035em] group-hover/button:text-primary">
                  <span className="min-w-0 wrap-anywhere">
                    {nextProject.title}
                  </span>

                  <IconArrowRight
                    aria-hidden="true"
                    size={20}
                    className="shrink-0 button-icon-right"
                  />
                </span>
              </Link>
            )}
          </div>
        </nav>
      )}
    </article>
  );
}
