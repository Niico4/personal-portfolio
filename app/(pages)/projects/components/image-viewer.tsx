'use client';

import Image from 'next/image';
import { type ReactNode, useLayoutEffect, useRef, useState } from 'react';

import { Button } from '@/components/ui/button';
import { DialogClose, DialogTitle } from '@/components/ui/dialog';
import type { ProjectImageSource } from '@/sanity/lib/types/project.type';

export const viewerDialogClass =
  'pointer-events-none h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] max-w-none grid-rows-[minmax(0,1fr)] gap-0 rounded-none bg-transparent p-0 text-foreground ring-0 sm:max-w-none motion-reduce:data-open:animate-none motion-reduce:data-closed:animate-none';

export function ImageViewer({
  image,
  alt,
  label,
  navigation,
}: {
  image: ProjectImageSource;
  alt: string;
  label: string;
  navigation?: ReactNode;
}) {
  const frame = useRef<HTMLDivElement>(null);
  const controls = useRef<HTMLDivElement>(null);
  const viewport = useRef<HTMLElement>(null);
  const [space, setSpace] = useState({ width: 0, height: 0 });
  const [detail, setDetail] = useState(false);

  useLayoutEffect(() => {
    const container = frame.current;
    const header = controls.current;
    if (!container || !header) return;
    const measure = () => {
      const width = container.clientWidth;
      const height = Math.max(1, container.clientHeight - header.offsetHeight);
      setSpace((previous) =>
        previous.width === width && previous.height === height
          ? previous
          : { width, height },
      );
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(container);
    observer.observe(header);
    return () => observer.disconnect();
  }, []);

  const ratio = image.width / image.height;
  const fit = Math.min(space.width, space.height * ratio);
  const width = detail ? Math.max(image.width, fit * 1.5) : fit;
  const visibleWidth = Math.min(width, space.width);

  return (
    <div
      ref={frame}
      className="flex min-h-0 flex-col items-center justify-center"
    >
      <div
        ref={controls}
        style={{ width: visibleWidth || '100%' }}
        className="pointer-events-auto flex max-h-full max-w-full min-w-min shrink-0 flex-wrap items-center justify-between gap-x-3 overflow-auto bg-background py-1"
      >
        <DialogTitle className="min-w-0 text-sm leading-snug font-normal wrap-anywhere">
          {label}
        </DialogTitle>
        {navigation}
        <div className="ml-auto flex">
          <Button
            variant="ghost"
            className="min-h-11"
            aria-pressed={detail}
            onClick={() => {
              viewport.current?.scrollTo(0, 0);
              setDetail(!detail);
            }}
          >
            {detail ? 'Ajustar' : 'Ver detalle'}
          </Button>
          <DialogClose render={<Button variant="ghost" className="min-h-11" />}>
            Cerrar
          </DialogClose>
        </div>
      </div>
      <section
        ref={viewport}
        aria-label="Imagen ampliada"
        tabIndex={detail ? 0 : undefined}
        style={{ width: visibleWidth, maxHeight: space.height }}
        className="pointer-events-auto min-h-0 overflow-auto overscroll-contain bg-background"
      >
        {fit > 0 && (
          <Image
            src={image.url}
            alt={alt}
            width={image.width}
            height={image.height}
            sizes={`${Math.ceil(width)}px`}
            style={{ width, aspectRatio: ratio }}
            className="block h-auto max-w-none"
          />
        )}
      </section>
    </div>
  );
}
