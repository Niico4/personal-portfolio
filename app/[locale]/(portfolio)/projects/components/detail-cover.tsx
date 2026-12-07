import { IconArrowsMaximize } from '@tabler/icons-react';
import Image from 'next/image';
import { getTranslations } from 'next-intl/server';

import type { DetailCover as DetailCoverType } from '@/sanity/lib/types/project.type';

import { ImageZoom } from './image-zoom';

interface DetailCoverProps {
  title: string;
  image: DetailCoverType;
}

const getCroppedImage = (image: DetailCoverType): DetailCoverType => {
  const { crop } = image;

  if (!crop) return image;

  const x = Math.round(crop.left * image.width);
  const y = Math.round(crop.top * image.height);

  const endX = Math.round((1 - crop.right) * image.width);
  const endY = Math.round((1 - crop.bottom) * image.height);

  const width = endX - x;
  const height = endY - y;

  if (
    x < 0 ||
    y < 0 ||
    endX > image.width ||
    endY > image.height ||
    !(width > 0) ||
    !(height > 0)
  ) {
    return image;
  }

  if (x === 0 && y === 0 && width === image.width && height === image.height) {
    return image;
  }

  return {
    ...image,
    url: `${image.url}?rect=${x},${y},${width},${height}`,
    width,
    height,
  };
};

export const DetailCover = async ({ title, image }: DetailCoverProps) => {
  const t = await getTranslations('Common');

  const view = getCroppedImage(image);
  const alt = image.alt?.trim() || t('coverAlt', { title });
  const caption = image.caption?.trim();

  return (
    <ImageZoom image={image} alt={alt} label={t('coverLabel', { title })}>
      <Image
        src={view.url}
        width={view.width}
        height={view.height}
        alt={alt}
        className="h-auto w-full rounded-xl [image-rendering:auto]"
      />

      <span className="flex min-h-11 items-center justify-between gap-[0.65rem] text-[0.8rem] text-muted-foreground">
        {caption && (
          <span className="inline-flex items-center gap-[0.35rem]">
            {caption}
          </span>
        )}

        <span className="ml-auto inline-flex shrink-0 items-center gap-[0.35rem] group-hover/zoom:text-primary group-focus-visible/zoom:text-primary group-active/zoom:text-primary">
          <IconArrowsMaximize size={14} aria-hidden="true" />
          {t('enlargeImage')}
        </span>
      </span>
    </ImageZoom>
  );
};
