import { IconArrowsMaximize, IconChevronDown } from '@tabler/icons-react';
import Image from 'next/image';

import { ImageZoom } from '@/(pages)/projects/components/image-zoom';
import { ProjectGallery } from '@/(pages)/projects/components/project-gallery';
import { ProjectShowcase } from '@/(pages)/projects/components/project-showcase';
import { PortableTextContent } from '@/components/common/portable-text-content';
import { cn } from '@/lib/utils';
import type {
  DetailCover as DetailCoverType,
  DetailSection,
  ProjectDetailType,
} from '@/sanity/lib/types/project.type';

import { DetailCover } from './detail-cover';
import { ProjectDiagram } from './diagram/project-diagram';

interface ProjectDetailSectionProps {
  section: DetailSection;
  project: ProjectDetailType;
}

interface ProjectTechnologiesProps {
  title?: string;
  groups: ProjectDetailType['technologyGroups'];
}

type ImageGroupSection = Extract<DetailSection, { _type: 'detailImageGroup' }>;

interface ProjectImageGroupProps {
  section: ImageGroupSection;
  projectTitle: string;
}

const DEFAULT_TITLES = {
  detailOverview: 'Sobre el proyecto',
  detailVideo: 'El producto en uso',
  detailGallery: 'Más vistas del producto',
  detailTechnologies: 'Tecnologías del proyecto',
} as const;

const sectionClassName = 'my-[clamp(2.6rem,6vw,4.2rem)]';

const sectionTitleClassName =
  'mb-[clamp(0.85rem,2vw,1.15rem)] font-display text-[clamp(1.4rem,3vw,1.8rem)] leading-[1.18] font-semibold tracking-[-0.035em] text-balance';

const proseClassName = 'max-w-[62ch] text-base text-pretty text-neutral-300';

const captionClassName =
  'mt-2 text-[clamp(0.72rem,2vw,0.86rem)] text-muted-foreground';

const getDetailCover = ({
  detailCover,
  media,
}: ProjectDetailType): DetailCoverType | null => {
  if (detailCover) return detailCover;

  const { coverURL, coverWidth, coverHeight } = media;

  if (
    !coverURL ||
    coverWidth === null ||
    coverHeight === null ||
    coverWidth <= 0 ||
    coverHeight <= 0
  ) {
    return null;
  }

  return {
    url: coverURL,
    width: coverWidth,
    height: coverHeight,
    crop: null,
    alt: null,
    caption: null,
  };
};

const ProjectImageGroup = ({
  section,
  projectTitle,
}: ProjectImageGroupProps) => {
  const title = section.title?.trim();

  const { images } = section;

  if (!images.length) return null;

  const hasMultipleImages = images.length > 1;

  return (
    <section className={sectionClassName}>
      {title && <h2 className={sectionTitleClassName}>{title}</h2>}

      <div
        className={cn(
          'grid grid-cols-1 items-start gap-[clamp(0.5rem,2vw,1.5rem)]',
          hasMultipleImages && 'min-[541px]:grid-cols-2',
        )}
      >
        {images.map((image, index) => {
          const caption = image.caption?.trim();
          const alt =
            image.alt?.trim() || `Imagen ${index + 1} de ${projectTitle}`;

          return (
            <figure key={image.id} className="min-w-0">
              <ImageZoom image={image} alt={alt} label={caption || alt}>
                <Image
                  src={image.url}
                  alt={alt}
                  width={image.width}
                  height={image.height}
                  sizes={
                    hasMultipleImages
                      ? '(min-width: 760px) 340px, (min-width: 541px) calc(50vw - 1.75rem), calc(100vw - 3rem)'
                      : '(min-width: 760px) 680px, calc(100vw - 3rem)'
                  }
                  className="h-auto w-full rounded-[0.4rem] [image-rendering:auto]"
                />

                <span className="pointer-events-none absolute right-[0.3rem] bottom-[0.3rem] grid size-[1.65rem] place-items-center rounded-sm bg-background text-foreground group-hover/zoom:text-primary group-focus-visible/zoom:text-primary group-active/zoom:text-primary">
                  <IconArrowsMaximize size={15} aria-hidden="true" />
                </span>
              </ImageZoom>

              {caption && (
                <figcaption className={captionClassName}>{caption}</figcaption>
              )}
            </figure>
          );
        })}
      </div>
    </section>
  );
};

const ProjectTechnologies = ({ title, groups }: ProjectTechnologiesProps) => {
  const availableGroups = groups
    .filter((group) => group?.id && group?.name)
    .map((group) => ({
      ...group,
      technologies: group.technologies.filter(
        (technology) => technology?.id && technology?.name,
      ),
    }))
    .filter(({ technologies }) => technologies.length > 0);

  if (!availableGroups.length) return null;

  return (
    <details className="group/stack border-t border-border">
      <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-3 text-base text-pretty hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-ring [&::-webkit-details-marker]:hidden">
        {title || DEFAULT_TITLES.detailTechnologies}

        <IconChevronDown
          size={17}
          aria-hidden="true"
          className="shrink-0 group-open/stack:rotate-180 motion-safe:transition-transform motion-safe:duration-160 motion-safe:ease-out"
        />
      </summary>

      <dl className="pb-4">
        {availableGroups.map(({ id, name, technologies }) => (
          <div
            key={id}
            className="my-[0.65rem] grid grid-cols-[minmax(7rem,25%)_minmax(0,1fr)] gap-3 text-[0.9rem] max-[521px]:grid-cols-1 max-[521px]:gap-[0.15rem]"
          >
            <dt className="text-muted-foreground">{name}</dt>

            <dd>{technologies.map(({ name }) => name).join(' · ')}</dd>
          </div>
        ))}
      </dl>
    </details>
  );
};

export const ProjectDetailSection = ({
  section,
  project,
}: ProjectDetailSectionProps) => {
  const title = section.title?.trim();

  switch (section._type) {
    case 'detailCover': {
      const cover = getDetailCover(project);

      if (!cover) return null;

      return (
        <div>
          {title && <h2 className={sectionTitleClassName}>{title}</h2>}

          <DetailCover title={project.title} image={cover} />
        </div>
      );
    }
    case 'detailOverview':
      if (!project.description.length) return null;

      return (
        <section className={sectionClassName}>
          <h2 className={sectionTitleClassName}>
            {title || DEFAULT_TITLES.detailOverview}
          </h2>

          <PortableTextContent
            className={proseClassName}
            value={project.description}
          />
        </section>
      );

    case 'detailText':
      if (!section.body.length) return null;

      return (
        <section className={sectionClassName}>
          {title && <h2 className={sectionTitleClassName}>{title}</h2>}

          <PortableTextContent
            className={proseClassName}
            value={section.body}
          />
        </section>
      );

    case 'detailImageGroup':
      return (
        <ProjectImageGroup section={section} projectTitle={project.title} />
      );

    case 'detailDiagram': {
      const caption = section.caption?.trim();

      return (
        <section className={sectionClassName}>
          {title && <h2 className={sectionTitleClassName}>{title}</h2>}

          <figure className="min-w-0">
            <ProjectDiagram
              source={section.source}
              label={title || caption || `Diagrama de ${project.title}`}
            />

            {caption && (
              <figcaption className={captionClassName}>{caption}</figcaption>
            )}
          </figure>
        </section>
      );
    }

    case 'detailVideo':
      if (!project.media.demoVideoURL) return null;

      return (
        <section
          className={cn(
            sectionClassName,
            '[&_video]:aspect-video [&_video]:w-full [&_video]:rounded-lg [&_video]:bg-card [&_video]:scheme-dark',
            '[&>figure>figcaption]:text-[0.8rem] [&>figure>figcaption]:text-muted-foreground',
          )}
        >
          <h2 className={sectionTitleClassName}>
            {title || DEFAULT_TITLES.detailVideo}
          </h2>

          <ProjectShowcase
            media={project.media}
            title={project.title}
            preload="none"
          />
        </section>
      );

    case 'detailGallery': {
      const { gallery } = project.media;

      if (!gallery.length) return null;

      return (
        <section className={sectionClassName}>
          <h2 className={sectionTitleClassName}>
            {title || DEFAULT_TITLES.detailGallery}
          </h2>

          <div className="[&_[data-slot=carousel-item]>div]:bg-background [&_button]:min-h-11 [&_button]:min-w-11 [&_figcaption]:text-[0.8rem] [&_figcaption]:text-muted-foreground">
            <ProjectGallery images={gallery} title={project.title} />
          </div>
        </section>
      );
    }

    case 'detailTechnologies':
      return (
        <ProjectTechnologies title={title} groups={project.technologyGroups} />
      );

    default:
      return null;
  }
};
