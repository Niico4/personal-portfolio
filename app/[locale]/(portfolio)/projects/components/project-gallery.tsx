'use client';

import { IconMaximize } from '@tabler/icons-react';
import Image from 'next/image';
import { useTranslations } from 'next-intl';

import { Button } from '@/components/ui/button';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
  useCarousel,
} from '@/components/ui/carousel';
import { Dialog, DialogContent, DialogTrigger } from '@/components/ui/dialog';
import { cn } from '@/lib/utils';
import type { ProjectType } from '@/sanity/lib/types/project.type';

import { ImageViewer, viewerDialogClass } from './image-viewer';

interface ProjectGalleryProps {
  title: string;
  images: ProjectType['media']['gallery'];
}

const ProjectGalleryContent = ({ title, images }: ProjectGalleryProps) => {
  const t = useTranslations('Common');

  const { activeIndex, scrollTo, handleKeyDown } = useCarousel();

  const firstImage = images[0];

  if (!firstImage) return null;

  const selectedImage = images[activeIndex] ?? firstImage;
  const hasMultipleImages = images.length > 1;

  const galleryAspectRatio = `${firstImage.width} / ${firstImage.height}`;

  const counter = `${String(activeIndex + 1).padStart(2, '0')} / ${String(
    images.length,
  ).padStart(2, '0')}`;

  const accessibleCounter = t('imagePosition', {
    index: activeIndex + 1,
    count: images.length,
  });

  return (
    <Dialog
      onOpenChange={(open) => {
        if (open) {
          scrollTo(activeIndex, { instant: true });
        }
      }}
    >
      <figure className="grid min-w-0 grid-cols-[minmax(0,1fr)_auto] items-center gap-x-3 gap-y-2">
        <div className="relative col-span-2 min-w-0">
          <CarouselContent className="rounded-xl border border-border bg-background">
            {images.map((image, index) => (
              <CarouselItem key={image.id} index={index}>
                <div
                  style={{ aspectRatio: galleryAspectRatio }}
                  className="relative overflow-hidden"
                >
                  <Image
                    src={image.url}
                    alt={image.alt}
                    fill
                    draggable={false}
                    sizes="(min-width: 768px) 704px, calc(100vw - 40px)"
                    className="object-contain object-center"
                  />
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>

          <DialogTrigger
            aria-label={t('enlargeImage')}
            render={
              <Button
                variant="soft"
                size="icon-lg"
                radius="full"
                className="absolute right-2 bottom-2 z-10 size-11 bg-background text-foreground hover:bg-popover"
              />
            }
          >
            <IconMaximize aria-hidden="true" stroke={1.5} className="size-5" />
          </DialogTrigger>
        </div>

        {hasMultipleImages && (
          <div className="col-start-2 row-start-2 flex shrink-0 items-center gap-1">
            <CarouselPrevious
              aria-label={t('previousImage')}
              variant="ghost"
              size="icon-lg"
              radius="full"
              className="size-11 text-fg-secondary"
            />

            <span
              role="status"
              className="text-xs text-fg-secondary tabular-nums"
            >
              <span aria-hidden="true">{counter}</span>
              <span className="sr-only">{accessibleCounter}</span>
            </span>

            <CarouselNext
              aria-label={t('nextImage')}
              variant="ghost"
              size="icon-lg"
              radius="full"
              className="size-11 text-fg-secondary"
            />
          </div>
        )}

        {selectedImage.caption && (
          <figcaption
            className={cn(
              'min-w-0 text-xs leading-relaxed text-fg-secondary',
              hasMultipleImages ? 'col-start-1 row-start-2' : 'col-span-2',
            )}
          >
            {selectedImage.caption}
          </figcaption>
        )}
      </figure>

      <DialogContent
        showCloseButton={false}
        overlayClassName="bg-background/94 supports-backdrop-filter:backdrop-blur-none"
        className={viewerDialogClass}
        onKeyDown={(event) => handleKeyDown(event, { instant: true })}
      >
        <ImageViewer
          image={selectedImage}
          alt={selectedImage.alt}
          label={
            selectedImage.caption?.trim() || selectedImage.alt?.trim() || title
          }
          navigation={
            hasMultipleImages && (
              <div className="flex w-full max-w-[20rem] items-center justify-between gap-2">
                <CarouselPrevious
                  instant
                  aria-label={t('previousImage')}
                  variant="ghost"
                  size="icon-lg"
                  radius="full"
                  className="size-11 text-fg-secondary"
                />

                <div className="flex min-w-0 flex-wrap items-center justify-center gap-0.5">
                  {images.map((image, index) => (
                    <button
                      key={image.id}
                      type="button"
                      aria-label={t('goToImage', { index: index + 1 })}
                      aria-current={index === activeIndex ? 'true' : undefined}
                      onClick={() => scrollTo(index, { instant: true })}
                      className="group/dot grid size-7 shrink-0 cursor-pointer place-items-center rounded-full focus-visible:outline-2 focus-visible:outline-ring"
                    >
                      <span
                        aria-hidden="true"
                        className="col-start-1 row-start-1 size-1.5 rounded-full bg-fg-muted/50 group-aria-current/dot:opacity-0 motion-safe:transition-opacity motion-safe:duration-150"
                      />

                      <span
                        aria-hidden="true"
                        className="col-start-1 row-start-1 h-1.5 w-4 rounded-full bg-fg-default opacity-0 group-aria-current/dot:opacity-100 motion-safe:transition-opacity motion-safe:duration-150"
                      />
                    </button>
                  ))}
                </div>

                <span role="status" className="sr-only">
                  {accessibleCounter}
                </span>

                <CarouselNext
                  instant
                  aria-label={t('nextImage')}
                  variant="ghost"
                  size="icon-lg"
                  radius="full"
                  className="size-11 text-fg-secondary"
                />
              </div>
            )
          }
        />
      </DialogContent>
    </Dialog>
  );
};

export const ProjectGallery = (props: ProjectGalleryProps) => {
  const t = useTranslations('Common');

  const { title, images } = props;

  if (!images.length) return null;

  return (
    <Carousel
      itemCount={images.length}
      labels={{
        roleDescription: t('carouselRole'),
        itemRoleDescription: t('slide'),
        itemPosition: (index, count) => t('slidePosition', { index, count }),
      }}
      aria-label={t('galleryLabel', { title })}
      className="w-full"
    >
      <ProjectGalleryContent {...props} />
    </Carousel>
  );
};
