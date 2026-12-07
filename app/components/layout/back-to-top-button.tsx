'use client';

import { IconArrowUp } from '@tabler/icons-react';

import { Button } from '@/components/ui/button';

interface BackToTopButtonProps {
  label: string;
}

export const BackToTopButton = ({ label }: BackToTopButtonProps) => {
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
    <Button
      type="button"
      variant="soft"
      size="sm"
      radius="full"
      className="font-normal text-fg-secondary"
      onClick={handleScrollToTop}
    >
      {label}

      <IconArrowUp
        aria-hidden="true"
        stroke={1.5}
        className="size-3.5 button-icon-up"
      />
    </Button>
  );
};
