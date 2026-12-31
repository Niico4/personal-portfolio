'use client';

import { useTranslations } from 'next-intl';
import {
  Children,
  isValidElement,
  type ReactNode,
  useRef,
  useState,
} from 'react';

import { cn } from '@/lib/utils';

interface ProjectsCarouselProps {
  children: ReactNode;
}

export const ProjectsCarousel = ({ children }: ProjectsCarouselProps) => {
  const t = useTranslations('Home.projects');

  const viewportRef = useRef<HTMLUListElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const slides = Children.toArray(children).filter(isValidElement);

  const getSlidePosition = (viewport: HTMLUListElement, index: number) => {
    const slide = viewport.children[index] as HTMLElement | undefined;
    const firstSlide = viewport.children[0] as HTMLElement | undefined;

    if (!slide || !firstSlide) return 0;

    return Math.min(
      slide.offsetLeft - firstSlide.offsetLeft,
      viewport.scrollWidth - viewport.clientWidth,
    );
  };

  const handleScroll = () => {
    const viewport = viewportRef.current;

    if (!viewport) return;

    let closestIndex = 0;
    let closestDistance = Infinity;

    slides.forEach((_, index) => {
      const distance = Math.abs(
        viewport.scrollLeft - getSlidePosition(viewport, index),
      );

      if (distance < closestDistance) {
        closestDistance = distance;
        closestIndex = index;
      }
    });

    setActiveIndex(closestIndex);
  };

  const scrollToSlide = (index: number) => {
    const viewport = viewportRef.current;

    if (!viewport) return;

    const reducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches;

    viewport.scrollTo({
      left: getSlidePosition(viewport, index),
      behavior: reducedMotion ? 'auto' : 'smooth',
    });
  };

  if (!slides.length) return null;

  return (
    <div className="flex min-w-0 flex-col gap-4">
      <ul
        ref={viewportRef}
        onScroll={handleScroll}
        className="relative -mr-6 flex snap-x snap-mandatory scrollbar-none gap-5 overflow-x-auto overscroll-x-contain pr-6 md:mr-0 md:grid md:snap-none md:grid-cols-2 md:overflow-visible md:pr-0 [&::-webkit-scrollbar]:hidden"
      >
        {slides.map((slide) => (
          <li
            key={slide.key}
            className={cn(
              'min-w-0 shrink-0 snap-start',
              slides.length > 1 ? 'basis-[88%]' : 'basis-full',
            )}
          >
            {slide}
          </li>
        ))}
      </ul>

      {slides.length > 1 && (
        <div className="flex items-center justify-center md:hidden">
          {slides.map((slide, index) => (
            <button
              key={slide.key}
              type="button"
              aria-label={t('slideLabel', {
                index: index + 1,
                total: slides.length,
              })}
              aria-current={activeIndex === index ? 'true' : undefined}
              onClick={() => scrollToSlide(index)}
              className="inline-flex h-6 items-center justify-center rounded-full px-1"
            >
              <span
                aria-hidden="true"
                className={cn(
                  'h-2 rounded-full motion-safe:transition-[width,background-color] motion-safe:duration-200',
                  activeIndex === index
                    ? 'w-5 bg-neutral-400'
                    : 'w-2 bg-neutral-600',
                )}
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
};
