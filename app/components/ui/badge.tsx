'use client';

import { useRender } from '@base-ui/react/use-render';
import { cva, type VariantProps } from 'class-variance-authority';

import { cn } from '@/lib/utils';

const badgeStyles = cva(
  [
    'group/badge inline-flex h-5 w-fit shrink-0 items-center justify-center',
    'gap-1 overflow-hidden rounded-full border border-transparent px-2 py-0.5',
    'text-xs font-medium whitespace-nowrap',

    // Interaction
    '[&:is(a,button)]:cursor-pointer',
    'motion-safe:[&:is(a,button)]:transition-[background-color,color,border-color]',
    'motion-safe:duration-150 motion-safe:ease-out',

    // Accessibility
    'focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50',
    'aria-invalid:border-destructive aria-invalid:ring-destructive/20',
    'dark:aria-invalid:ring-destructive/40',

    // Icons
    'has-data-[icon=inline-end]:pr-1.5',
    'has-data-[icon=inline-start]:pl-1.5',
    '[&>svg]:pointer-events-none [&>svg]:shrink-0',
    "[&>svg:not([class*='size-'])]:size-3",
  ],
  {
    variants: {
      variant: {
        default:
          'bg-primary text-primary-foreground [&:is(a,button)]:hover:bg-primary/80',

        secondary:
          'bg-secondary text-secondary-foreground [&:is(a,button)]:hover:bg-secondary/80',

        destructive:
          'bg-destructive/10 text-destructive focus-visible:ring-destructive/20 dark:bg-destructive/20 dark:focus-visible:ring-destructive/40 [&:is(a,button)]:hover:bg-destructive/20',

        outline:
          'border-border bg-transparent text-foreground [&:is(a,button)]:hover:bg-muted [&:is(a,button)]:hover:text-muted-foreground',

        ghost:
          '[&:is(a,button)]:hover:bg-muted [&:is(a,button)]:hover:text-muted-foreground',

        link:
          'text-primary underline-offset-4 [&:is(a,button)]:hover:underline',
      },
    },

    defaultVariants: {
      variant: 'default',
    },
  },
);

export type BadgeVariant = NonNullable<
  VariantProps<typeof badgeStyles>['variant']
>;

export interface BadgeVariantProps {
  variant?: BadgeVariant;
}

interface BadgeVariantsOptions extends BadgeVariantProps {
  className?: string;
}

type BadgeState = {
  slot: 'badge';
  variant: BadgeVariant;
};

export type BadgeProps = useRender.ComponentProps<'span', BadgeState> &
  BadgeVariantProps;

export const badgeVariants = ({
  className,
  ...variants
}: BadgeVariantsOptions = {}) => {
  return cn(badgeStyles(variants), className);
};

export const Badge = ({
  className,
  variant = 'default',
  render,
  ...props
}: BadgeProps) => {
  const state: BadgeState = {
    slot: 'badge',
    variant,
  };

  return useRender({
    defaultTagName: 'span',
    render,
    state,
    props: {
      ...props,
      className: badgeVariants({ variant, className }),
    },
  });
};