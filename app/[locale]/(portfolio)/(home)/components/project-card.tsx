import { IconArrowUpRight } from '@tabler/icons-react';
import Image from 'next/image';

import { Link } from '@/i18n/navigation';
import { cn } from '@/lib/utils';

import type { ProjectPreviewType } from '../../types/project-preview.type';

export const ProjectCard = ({ project }: ProjectPreviewType) => {
  const { title, media, shortDescription, slug } = project;

  return (
    <Link
      href={`/projects/${encodeURIComponent(slug)}`}
      className="group block min-w-0 rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
    >
      {media.coverURL && (
        <div className="relative aspect-11/8 overflow-hidden rounded-lg border border-neutral-850 bg-neutral-900 bg-[url('/patterns/project-cover.svg')] group-hover:border-neutral-700 motion-safe:transition-[scale,border-color] motion-safe:duration-220 motion-safe:group-active:scale-[0.985] motion-safe:group-active:duration-100">
          <div className="absolute inset-[16%_0_0_10%] overflow-hidden rounded-tl-lg">
            <Image
              src={media.coverURL}
              alt=""
              fill
              sizes="(min-width: 720px) 330px, 90vw"
              className="origin-top-left object-cover object-top-left [image-rendering:auto] motion-safe:transition-[scale] motion-safe:duration-320 motion-safe:ease-out motion-safe:group-hover:scale-[1.045] motion-safe:group-focus-visible:scale-[1.045]"
            />
          </div>
        </div>
      )}

      <div className="flex items-start justify-between gap-3 pt-[0.85rem] pb-[0.2rem]">
        <h3 className="min-w-0 font-display text-[clamp(1.2rem,3vw,1.45rem)] leading-tight font-semibold tracking-[-0.035em] wrap-anywhere">
          {title}
        </h3>

        <IconArrowUpRight
          size={18}
          aria-hidden="true"
          className={cn(
            'mt-1 shrink-0 text-muted-foreground',
            'group-hover:text-primary group-focus-visible:text-primary',
            'motion-safe:transition-[translate,color] motion-safe:duration-180 motion-safe:ease-out',
            'motion-safe:group-hover:translate-x-1 motion-safe:group-hover:-translate-y-1',
            'motion-safe:group-focus-visible:translate-x-1 motion-safe:group-focus-visible:-translate-y-1',
          )}
        />
      </div>

      <p className="line-clamp-2 max-w-[58ch] text-[0.94rem] leading-[1.55] text-pretty text-neutral-300">
        {shortDescription}
      </p>
    </Link>
  );
};
