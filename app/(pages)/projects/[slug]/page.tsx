import {
  IconArrowLeft,
  IconArrowRight,
  IconArrowUpRight,
} from '@tabler/icons-react';
import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';

import { ProjectSections } from '@/(pages)/projects/components/project-sections';
import { buttonVariants } from '@/components/ui/button';
import {
  getProjectDetailBySlug,
  getProjectList,
} from '@/sanity/lib/fetchers/project.fetcher';
import type { ProjectListItem } from '@/sanity/lib/types/project.type';
import { createPageMetadata } from '@/utils/seo/create-page-metadata';

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = await getProjectDetailBySlug(slug);

  if (!project) notFound();

  const path = `/projects/${encodeURIComponent(project.slug)}` as const;

  return createPageMetadata({
    title: project.title,
    description: project.shortDescription,
    path,
    image: {
      url: `${path}/opengraph-image`,
      alt: `Vista previa de ${project.title}`,
      width: 1200,
      height: 630,
      type: 'image/png',
    },
  });
}

export async function generateStaticParams() {
  const projects = await getProjectList();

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

  const [project, projects] = await Promise.all([
    getProjectDetailBySlug(slug),
    getProjectList(),
  ]);

  if (!project) notFound();

  const { title, shortDescription, media } = project;

  const { previousProject, nextProject } = getAdjacentProjects(projects, slug);

  const resources = [
    {
      label: 'Diseño en Figma',
      url: media.figmaUrl,
      type: 'figma',
    },
    {
      label: 'Repositorio',
      url: media.repositoryUrl,
      type: 'repository',
    },
    {
      label: 'Abrir demo',
      url: media.liveUrl,
      type: 'demo',
    },
  ];

  return (
    <article>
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
            aria-label="Recursos del proyecto"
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
          aria-label="Navegación entre proyectos"
          className="mt-8 border-t border-border pt-[1.2rem]"
        >
          <div className="grid gap-4 min-[541px]:grid-cols-2">
            {previousProject && (
              <Link
                href={`/projects/${previousProject.slug}`}
                className="group/button grid min-w-0 gap-1 focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-ring"
              >
                <small className="text-xs text-muted-foreground">
                  Proyecto anterior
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
                href={`/projects/${nextProject.slug}`}
                className="group/button grid min-w-0 gap-1 text-right focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-ring min-[541px]:col-start-2"
              >
                <small className="text-xs text-muted-foreground">
                  Siguiente proyecto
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
