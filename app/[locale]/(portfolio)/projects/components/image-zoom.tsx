'use client';

import { useTranslations } from 'next-intl';
import type { ReactNode } from 'react';

import { Dialog, DialogContent, DialogTrigger } from '@/components/ui/dialog';
import type { ProjectImageSource } from '@/sanity/lib/types/project.type';

import { ImageViewer, viewerDialogClass } from './image-viewer';

interface ImageZoomProps {
  image: ProjectImageSource;
  alt: string;
  label: string;
  children: ReactNode;
}

export const ImageZoom = ({ image, alt, label, children }: ImageZoomProps) => {
  const t = useTranslations('Common');

  return (
    <Dialog>
      <DialogTrigger
        aria-label={t('enlargeImageLabel', { label })}
        className="group/zoom relative block w-full cursor-zoom-in text-left focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-ring"
      >
        {children}
      </DialogTrigger>

      <DialogContent
        className={viewerDialogClass}
        overlayClassName="bg-black/80 sm:bg-black/10"
        showCloseButton={false}
      >
        <ImageViewer image={image} alt={alt} label={label} />
      </DialogContent>
    </Dialog>
  );
};
