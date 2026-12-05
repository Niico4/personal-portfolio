'use client';

import { IconArrowUp } from '@tabler/icons-react';

import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';

export const Footer = () => {
  const handleScrollToTop = () => {
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches;

    window.scrollTo({
      top: 0,
      behavior: prefersReducedMotion ? 'instant' : 'smooth',
    });
  };

  return (
    <footer className="mt-11 space-y-5 pb-6">
      <Separator className="bg-border/50" />

      <div className="space-y-3">
        <p className="text-xs leading-relaxed text-fg-secondary">
          Diseñado y desarrollado por mí.
          <br />
          Probablemente vuelva a refactorizarlo.
        </p>

        <div className="flex flex-wrap items-end justify-between gap-3">
          <div className="text-xs leading-relaxed">
            <p className="text-fg-muted">otra vez :)</p>
            <p className="font-display font-medium text-fg-default">
              — nicoo 🐐
            </p>
          </div>

          <Button
            type="button"
            variant="soft"
            size="sm"
            radius="full"
            className="font-normal text-fg-secondary"
            onClick={handleScrollToTop}
          >
            Volver arriba
            <IconArrowUp
              aria-hidden="true"
              stroke={1.5}
              className="size-3.5 button-icon-up"
            />
          </Button>
        </div>
      </div>
    </footer>
  );
};
