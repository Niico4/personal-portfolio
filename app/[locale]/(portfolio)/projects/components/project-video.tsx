import { IconMovie } from '@tabler/icons-react';
import { getTranslations } from 'next-intl/server';

import { urlFor } from '@/sanity/lib/image';

interface ProjectVideoProps {
  title: string;
  src: string;
  coverURL?: string | null;
}

export const ProjectVideo = async ({
  title,
  src,
  coverURL,
}: ProjectVideoProps) => {
  const t = await getTranslations('Common');

  const posterURL = coverURL
    ? urlFor(coverURL)
        .width(1408)
        .height(792)
        .fit('crop')
        .crop('center')
        .quality(85)
        .auto('format')
        .url()
    : undefined;

  return (
    <>
      {posterURL && (
        <link rel="preload" as="image" href={posterURL} fetchPriority="high" />
      )}

      <figure className="flex flex-col gap-2">
        <video
          src={src}
          poster={posterURL}
          aria-label={t('videoLabel', { title })}
          controls
          muted
          playsInline
          preload="none"
          className="block aspect-[auto_16/9] h-auto w-full rounded-xl border border-border bg-black object-contain"
        />

        <figcaption className="flex items-center justify-between text-xs text-fg-muted">
          {t('projectShowcase')}
          <IconMovie aria-hidden="true" stroke={1.5} className="size-4" />
        </figcaption>
      </figure>
    </>
  );
};
