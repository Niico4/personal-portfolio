'use client';

import { IconChevronLeft, IconChevronRight } from '@tabler/icons-react';
import {
  type ComponentProps,
  createContext,
  type KeyboardEvent,
  type PointerEvent,
  type RefObject,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from 'react';

import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

interface CarouselScrollOptions {
  instant?: boolean;
}

interface MouseDragState {
  pointerId: number;
  startX: number;
  scrollLeft: number;
  index: number;
  step: number;
}

export interface CarouselLabels {
  roleDescription: string;
  itemRoleDescription: string;
  itemPosition: (index: number, count: number) => string;
}

interface CarouselContextValue {
  viewportRef: RefObject<HTMLDivElement | null>;
  activeIndex: number;
  itemCount: number;
  labels: CarouselLabels;
  canScrollPrev: boolean;
  canScrollNext: boolean;
  syncIndex: () => void;
  scrollTo: (index: number, options?: CarouselScrollOptions) => void;
  scrollPrev: (options?: CarouselScrollOptions) => void;
  scrollNext: (options?: CarouselScrollOptions) => void;
  handleKeyDown: (
    event: KeyboardEvent<HTMLElement>,
    options?: CarouselScrollOptions,
  ) => void;
}

export type CarouselProps = ComponentProps<'section'> & {
  itemCount: number;
  labels: CarouselLabels;
  'aria-label': string;
};

export type CarouselContentProps = Omit<ComponentProps<'div'>, 'ref'>;

export type CarouselItemProps = ComponentProps<'div'> & {
  index: number;
};

export type CarouselControlProps = Omit<
  ComponentProps<typeof Button>,
  'children' | 'onClick' | 'aria-label'
> & {
  instant?: boolean;
  'aria-label': string;
};

const CarouselContext = createContext<CarouselContextValue | null>(null);

const clampIndex = (index: number, itemCount: number) =>
  Math.max(0, Math.min(index, itemCount - 1));

const getScrollStep = (viewport: HTMLDivElement) => {
  const first = viewport.firstElementChild;
  const second = first?.nextElementSibling;

  if (!first || !second) {
    return viewport.clientWidth;
  }

  return (
    Math.abs(
      second.getBoundingClientRect().left -
        first.getBoundingClientRect().left,
    ) || viewport.clientWidth
  );
};

export const useCarousel = () => {
  const context = useContext(CarouselContext);

  if (!context) {
    throw new Error('useCarousel must be used within a <Carousel />');
  }

  return context;
};

export const Carousel = ({
  itemCount,
  labels,
  className,
  children,
  onKeyDown,
  ...props
}: CarouselProps) => {
  const viewportRef = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);

  const activeIndex = clampIndex(index, itemCount);

  const canScrollPrev = activeIndex > 0;
  const canScrollNext = activeIndex < itemCount - 1;

  const syncIndex = useCallback(() => {
    const viewport = viewportRef.current;

    if (
      !viewport?.clientWidth ||
      viewport.hasAttribute('data-dragging')
    ) {
      return;
    }

    const step = getScrollStep(viewport);

    setIndex(
      clampIndex(Math.round(viewport.scrollLeft / step), itemCount),
    );
  }, [itemCount]);

  useEffect(() => {
    const viewport = viewportRef.current;

    if (!viewport) return;

    const observer = new ResizeObserver(syncIndex);

    observer.observe(viewport);
    syncIndex();

    return () => observer.disconnect();
  }, [syncIndex]);

  const scrollTo = (
    index: number,
    { instant = false }: CarouselScrollOptions = {},
  ) => {
    const viewport = viewportRef.current;

    if (!viewport?.clientWidth || itemCount === 0) return;

    const targetIndex = clampIndex(index, itemCount);

    const reduceMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches;

    const immediate = instant || reduceMotion;

    viewport.scrollTo({
      left: targetIndex * getScrollStep(viewport),
      behavior: immediate ? 'instant' : 'smooth',
    });

    if (immediate) {
      setIndex(targetIndex);
    }
  };

  const scrollPrev = (options?: CarouselScrollOptions) =>
    scrollTo(activeIndex - 1, options);

  const scrollNext = (options?: CarouselScrollOptions) =>
    scrollTo(activeIndex + 1, options);

  const handleKeyDown = (
    event: KeyboardEvent<HTMLElement>,
    options?: CarouselScrollOptions,
  ) => {
    if (
      event.defaultPrevented ||
      event.altKey ||
      event.ctrlKey ||
      event.metaKey ||
      event.shiftKey
    ) {
      return;
    }

    if (
      event.target instanceof Element &&
      event.target.closest(
        'input, textarea, select, [contenteditable="true"]',
      )
    ) {
      return;
    }

    if (event.key === 'ArrowLeft') {
      event.preventDefault();
      scrollPrev(options);
    } else if (event.key === 'ArrowRight') {
      event.preventDefault();
      scrollNext(options);
    }
  };

  return (
    <CarouselContext.Provider
      value={{
        viewportRef,
        activeIndex,
        itemCount,
        labels,
        canScrollPrev,
        canScrollNext,
        syncIndex,
        scrollTo,
        scrollPrev,
        scrollNext,
        handleKeyDown,
      }}
    >
      <section
        {...props}
        data-slot="carousel"
        aria-roledescription={labels.roleDescription}
        className={cn('relative min-w-0', className)}
        onKeyDown={(event) => {
          onKeyDown?.(event);

          if (
            event.target instanceof Node &&
            event.currentTarget.contains(event.target)
          ) {
            handleKeyDown(event);
          }
        }}
      >
        {children}
      </section>
    </CarouselContext.Provider>
  );
};

export const CarouselContent = ({
  className,
  onScroll,
  onPointerDown,
  onPointerMove,
  onPointerUp,
  onPointerCancel,
  onLostPointerCapture,
  ...props
}: CarouselContentProps) => {
  const { viewportRef, syncIndex, scrollTo, itemCount } = useCarousel();

  const drag = useRef<MouseDragState | null>(null);

  const startDrag = (event: PointerEvent<HTMLDivElement>) => {
    const viewport = event.currentTarget;

    if (
      event.pointerType !== 'mouse' ||
      event.button !== 0 ||
      !event.isPrimary ||
      viewport.scrollWidth <= viewport.clientWidth
    ) {
      return;
    }

    if (
      event.target instanceof Element &&
      event.target.closest(
        'button, a, input, textarea, select, [contenteditable="true"]',
      )
    ) {
      return;
    }

    const step = getScrollStep(viewport);

    if (step <= 0) return;

    event.preventDefault();

    drag.current = {
      pointerId: event.pointerId,
      startX: event.clientX,
      scrollLeft: viewport.scrollLeft,
      index: clampIndex(
        Math.round(viewport.scrollLeft / step),
        itemCount,
      ),
      step,
    };

    viewport.setPointerCapture(event.pointerId);
    viewport.dataset.dragging = '';

    viewport.scrollTo({
      left: viewport.scrollLeft,
      behavior: 'instant',
    });
  };

  const moveDrag = (event: PointerEvent<HTMLDivElement>) => {
    const current = drag.current;

    if (!current || current.pointerId !== event.pointerId) return;

    const distance = current.startX - event.clientX;

    const min = Math.max(0, (current.index - 1) * current.step);

    const max = Math.min(
      (itemCount - 1) * current.step,
      (current.index + 1) * current.step,
    );

    event.currentTarget.scrollLeft = Math.max(
      min,
      Math.min(current.scrollLeft + distance, max),
    );
  };

  const endDrag = (event: PointerEvent<HTMLDivElement>) => {
    const current = drag.current;

    if (!current || current.pointerId !== event.pointerId) return;

    const viewport = event.currentTarget;
    const distance = viewport.scrollLeft - current.scrollLeft;
    const threshold = Math.min(current.step * 0.16, 72);

    const shouldNavigate =
      event.type === 'pointerup' &&
      Math.abs(distance) >= threshold;

    const target = shouldNavigate
      ? current.index + Math.sign(distance)
      : current.index;

    drag.current = null;

    delete viewport.dataset.dragging;

    if (viewport.hasPointerCapture(event.pointerId)) {
      viewport.releasePointerCapture(event.pointerId);
    }

    scrollTo(target);
    syncIndex();
  };

  return (
    <div
      {...props}
      ref={viewportRef}
      data-slot="carousel-content"
      className={cn(
        'flex min-w-0 snap-x snap-mandatory gap-3',
        'overflow-x-auto overscroll-x-contain',
        'scrollbar-none [&::-webkit-scrollbar]:hidden',
        itemCount > 1 && [
          'cursor-grab',
          'data-dragging:cursor-grabbing',
          'data-dragging:snap-none',
          'data-dragging:scroll-auto',
          'data-dragging:select-none',
        ],
        className,
      )}
      onScroll={(event) => {
        syncIndex();
        onScroll?.(event);
      }}
      onPointerDown={(event) => {
        onPointerDown?.(event);

        if (!event.defaultPrevented) {
          startDrag(event);
        }
      }}
      onPointerMove={(event) => {
        onPointerMove?.(event);
        moveDrag(event);
      }}
      onPointerUp={(event) => {
        onPointerUp?.(event);
        endDrag(event);
      }}
      onPointerCancel={(event) => {
        onPointerCancel?.(event);
        endDrag(event);
      }}
      onLostPointerCapture={(event) => {
        onLostPointerCapture?.(event);
        endDrag(event);
      }}
    />
  );
};

export const CarouselItem = ({
  index,
  className,
  ...props
}: CarouselItemProps) => {
  const { activeIndex, itemCount, labels } = useCarousel();

  const isActive = index === activeIndex;

  return (
    <div
      {...props}
      data-slot="carousel-item"
      role="group"
      aria-roledescription={labels.itemRoleDescription}
      aria-label={labels.itemPosition(index + 1, itemCount)}
      aria-hidden={!isActive}
      inert={!isActive}
      className={cn(
        'min-w-0 shrink-0 grow-0 basis-full',
        'snap-start snap-always',
        className,
      )}
    />
  );
};

const CarouselControl = ({
  direction,
  variant = 'outline',
  size = 'icon',
  radius = 'lg',
  disabled,
  instant = false,
  ...props
}: CarouselControlProps & {
  direction: 'previous' | 'next';
}) => {
  const {
    scrollPrev,
    scrollNext,
    canScrollPrev,
    canScrollNext,
  } = useCarousel();

  const isPrevious = direction === 'previous';

  const Icon = isPrevious ? IconChevronLeft : IconChevronRight;
  const scroll = isPrevious ? scrollPrev : scrollNext;
  const canScroll = isPrevious ? canScrollPrev : canScrollNext;

  return (
    <Button
      {...props}
      data-slot={`carousel-${direction}`}
      type="button"
      variant={variant}
      size={size}
      radius={radius}
      disabled={disabled || !canScroll}
      focusableWhenDisabled
      onClick={() => scroll({ instant })}
    >
      <Icon aria-hidden="true" stroke={1.5} />
    </Button>
  );
};

export const CarouselPrevious = (props: CarouselControlProps) => (
  <CarouselControl {...props} direction="previous" />
);

export const CarouselNext = (props: CarouselControlProps) => (
  <CarouselControl {...props} direction="next" />
);