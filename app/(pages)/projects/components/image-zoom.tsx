'use client';

import type { ReactNode } from 'react';

import { Dialog, DialogContent, DialogTrigger } from '@/components/ui/dialog';
import type { ProjectImageSource } from '@/sanity/lib/types/project.type';

import { ImageViewer, viewerDialogClass } from './image-viewer';

interface ImageZoomProps {
  image: ProjectImageSource;
  alt: string;
  label: string;
  children: ReactNode;
  caption?: string | null;
}

export const ImageZoom = ({
  image,
  alt,
  label,
  caption,
  children,
}: ImageZoomProps) => (
  <Dialog>
    <DialogTrigger
      aria-label={`Ampliar imagen: ${label}`}
      className="group/zoom relative block w-full cursor-zoom-in text-left focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-ring"
    >
      {children}
    </DialogTrigger>
    <DialogContent
      showCloseButton={false}
      overlayClassName="bg-background/94 supports-backdrop-filter:backdrop-blur-none motion-reduce:data-open:animate-none motion-reduce:data-closed:animate-none"
      className={viewerDialogClass}
    >
      <ImageViewer image={image} alt={alt} label={caption || label} />
    </DialogContent>
  </Dialog>
);
