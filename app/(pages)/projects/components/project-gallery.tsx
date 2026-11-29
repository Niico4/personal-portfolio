'use client';

import {
  IconChevronLeft,
  IconChevronRight,
  IconMaximize,
} from '@tabler/icons-react';
import Image from 'next/image';
import { useEffect, useState } from 'react';

import { Button } from '@/components/ui/button';
import {
  Carousel,
  type CarouselApi,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel';
import { Dialog, DialogContent, DialogTrigger } from '@/components/ui/dialog';
import { cn } from '@/lib/utils';
import type { ProjectType } from '@/sanity/lib/types/project.type';

import { ImageViewer, viewerDialogClass } from './image-viewer';

interface ProjectGalleryProps {
  title: string;
  images: ProjectType['media']['gallery'];
}

export const ProjectGallery = ({ title, images }: ProjectGalleryProps) => {
  const [api, setApi] = useState<CarouselApi>();
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    if (!api) return;

    const updateCurrent = () => {
      setCurrent(api.selectedScrollSnap());
    };

    updateCurrent();

    api.on('select', updateCurrent);
    api.on('reInit', updateCurrent);

    return () => {
      api.off('select', updateCurrent);
      api.off('reInit', updateCurrent);
    };
  }, [api]);

  const selectedImage = images[current] ?? images[0];

  if (!selectedImage) return null;

  const hasMultipleImages = images.length > 1;

  const counter = `${String(current + 1).padStart(2, '0')} / ${String(
    images.length,
  ).padStart(2, '0')}`;

  return (
    <Dialog>
      <figure className="flex min-w-0 flex-col gap-2">
        <Carousel
          setApi={setApi}
          aria-label={`Galería de ${title}`}
          opts={{
            align: 'start',
            loop: false,
            breakpoints: {
              '(prefers-reduced-motion: reduce)': {
                duration: 0,
              },
            },
          }}
          className="w-full"
        >
          <CarouselContent className="ml-0">
            {images.map((image) => (
              <CarouselItem key={image.id} className="basis-full pl-0">
                <div className="relative aspect-video overflow-hidden rounded-xl border border-border bg-muted">
                  <Image
                    src={image.url}
                    alt={image.alt}
                    fill
                    sizes="(min-width: 768px) 704px, calc(100vw - 40px)"
                    className="object-contain object-center"
                  />
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>

          <div className="mt-3 flex items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              {hasMultipleImages && (
                <CarouselPrevious
                  aria-label="Imagen anterior"
                  className="static size-8 translate-y-0 rounded-lg"
                />
              )}

              <span
                role="status"
                className="text-xs text-fg-muted tabular-nums"
              >
                {counter}
              </span>

              {hasMultipleImages && (
                <CarouselNext
                  aria-label="Imagen siguiente"
                  className="static size-8 translate-y-0 rounded-lg"
                />
              )}
            </div>

            <DialogTrigger
              render={
                <Button
                  variant="outline"
                  size="sm"
                  className="gap-2 rounded-lg font-normal text-fg-secondary"
                />
              }
            >
              <IconMaximize
                aria-hidden="true"
                stroke={1.5}
                className="size-4"
              />
              Ampliar
            </DialogTrigger>
          </div>
        </Carousel>

        {selectedImage.caption && (
          <figcaption className="text-xs leading-relaxed text-fg-muted">
            {selectedImage.caption}
          </figcaption>
        )}
      </figure>

      <DialogContent
        showCloseButton={false}
        overlayClassName="bg-background/94 supports-backdrop-filter:backdrop-blur-none"
        className={viewerDialogClass}
        onKeyDown={(event) => {
          if (
            event.target instanceof HTMLElement &&
            event.target.closest('section[tabindex]')
          )
            return;
          if (event.key === 'ArrowLeft') {
            event.preventDefault();
            api?.scrollPrev(true);
          }

          if (event.key === 'ArrowRight') {
            event.preventDefault();
            api?.scrollNext(true);
          }
        }}
      >
        <ImageViewer
          image={selectedImage}
          alt={selectedImage.alt}
          label={selectedImage.caption || title}
          navigation={
            hasMultipleImages && (
              <div className="flex max-w-full flex-wrap items-center gap-2">
                <Button
                  variant="outline"
                  size="icon"
                  aria-label="Imagen anterior"
                  disabled={!api || current === 0}
                  onClick={() => api?.scrollPrev(true)}
                  className="rounded-lg"
                >
                  <IconChevronLeft aria-hidden="true" stroke={1.5} />
                </Button>

                <div
                  role="status"
                  className="flex max-w-full flex-wrap items-center gap-2"
                >
                  <div className="flex max-w-full flex-wrap items-center gap-1.5">
                    {images.map((image, index) => (
                      <button
                        key={image.id}
                        type="button"
                        aria-label={`Ir a la imagen ${index + 1}`}
                        aria-current={index === current ? 'true' : undefined}
                        onClick={() => api?.scrollTo(index, true)}
                        className="flex h-6 items-center rounded-full px-0.5 focus-visible:outline-2 focus-visible:outline-ring"
                      >
                        <span
                          aria-hidden="true"
                          className={cn(
                            'h-1.5 rounded-full motion-safe:transition-[width,background-color] motion-safe:duration-200',
                            index === current
                              ? 'w-4 bg-fg-default'
                              : 'w-1.5 bg-fg-muted/40',
                          )}
                        />
                      </button>
                    ))}
                  </div>

                  <span className="text-xs text-fg-muted tabular-nums">
                    {counter}
                  </span>
                </div>

                <Button
                  variant="outline"
                  size="icon"
                  aria-label="Imagen siguiente"
                  disabled={!api || current >= images.length - 1}
                  onClick={() => api?.scrollNext(true)}
                  className="rounded-lg"
                >
                  <IconChevronRight aria-hidden="true" stroke={1.5} />
                </Button>
              </div>
            )
          }
        />
      </DialogContent>
    </Dialog>
  );
};
