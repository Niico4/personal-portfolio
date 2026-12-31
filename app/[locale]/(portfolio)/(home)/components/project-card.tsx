import { IconArrowUpRight } from '@tabler/icons-react';
import Image from 'next/image';

import { Link } from '@/i18n/navigation';

import type { ProjectPreviewType } from '../../types/project-preview.type';

export const ProjectCard = ({ project }: ProjectPreviewType) => {
  const { title, media, categoryLabel, slug } = project;

  return (
    <Link
      href={`/projects/${encodeURIComponent(slug)}`}
      className="group block min-w-0 rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
    >
      {media.coverURL && (
        <div className="relative aspect-video overflow-hidden rounded-lg bg-neutral-900 motion-safe:transition-transform motion-safe:duration-200 motion-safe:group-active:scale-[0.985]">
          <Image
            src={media.coverURL}
            alt=""
            fill
            sizes="(min-width: 768px) 50vw, 85vw"
            className="object-cover motion-safe:transition-transform motion-safe:duration-300 motion-safe:ease-out motion-safe:group-hover:scale-[1.025]"
          />
        </div>
      )}

      <div className="mt-2 flex items-center justify-between gap-2">
        <div className="flex min-w-0 items-center gap-1.5">
          <h3 className="min-w-0 truncate font-display text-sm font-semibold tracking-[-0.035em] text-neutral-300">
            {title}
          </h3>

          <IconArrowUpRight
            aria-hidden="true"
            stroke={1.5}
            className="size-3.5 shrink-0 text-neutral-400 transition-colors group-hover:text-neutral-300"
          />
        </div>

        {categoryLabel && (
          <span className="min-w-0 truncate text-right text-xs text-neutral-400">
            {categoryLabel}
          </span>
        )}
      </div>
    </Link>
  );
};
