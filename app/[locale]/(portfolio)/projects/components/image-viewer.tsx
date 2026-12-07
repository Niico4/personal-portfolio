'use client';

import { IconX } from '@tabler/icons-react';
import Image from 'next/image';
import { useTranslations } from 'next-intl';
import type { ReactNode } from 'react';

import { Button } from '@/components/ui/button';
import { DialogClose, DialogTitle } from '@/components/ui/dialog';
import { cn } from '@/lib/utils';
import type { ProjectImageSource } from '@/sanity/lib/types/project.type';

export const viewerDialogClass = cn(
  'w-[calc(100%_-_1rem)] max-w-none',
  'sm:w-fit sm:max-w-[min(56rem,calc(100%_-_2rem))]',
  'max-h-[calc(100dvh_-_2rem)] overflow-auto',
  'gap-0 p-0',
);

interface ImageViewerProps {
  image: ProjectImageSource;
  alt: string;
  label: string;
  navigation?: ReactNode;
}

export const ImageViewer = ({
  image,
  alt,
  label,
  navigation,
}: ImageViewerProps) => {
  const t = useTranslations('Common');

  return (
    <div className="flex min-w-0 flex-col items-center">
      <DialogTitle className="sr-only">{label}</DialogTitle>

      <div className="relative w-full max-w-full sm:w-auto">
        <Image
          key={image.url}
          src={image.url}
          alt={alt}
          width={image.width}
          height={image.height}
          draggable={false}
          sizes="(min-width: 928px) 896px, calc(100vw - 1rem)"
          className={cn(
            'block h-auto w-full max-w-full object-contain sm:w-auto',
            'motion-safe:animate-fade-in',
            navigation
              ? 'max-h-[calc(100dvh-6rem)]'
              : 'max-h-[calc(100dvh-2rem)]',
          )}
        />

        <DialogClose
          aria-label={t('closeViewer')}
          render={
            <Button
              variant="soft"
              size="icon-lg"
              radius="full"
              className={cn(
                'absolute top-2 right-2 z-10 size-11',
                'bg-background text-foreground hover:bg-popover',
              )}
            />
          }
        >
          <IconX aria-hidden="true" stroke={1.5} className="size-5" />
        </DialogClose>
      </div>

      {navigation && (
        <div className="flex w-full items-center justify-center border-t border-border/50 bg-background px-2 py-1">
          {navigation}
        </div>
      )}
    </div>
  );
};
