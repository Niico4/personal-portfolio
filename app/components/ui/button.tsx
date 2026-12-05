import { Button as ButtonPrimitive } from '@base-ui/react/button';
import { cva, type VariantProps } from 'class-variance-authority';

import { cn } from '@/lib/utils';

const buttonStyles = cva(
  [
    'group/button inline-flex shrink-0 cursor-pointer items-center justify-center',
    'gap-1.5 border bg-clip-padding',
    'text-sm font-medium whitespace-nowrap select-none outline-hidden',

    // Interaction
    'motion-safe:transition-[translate,background-color,color]',
    'motion-safe:duration-150 motion-safe:ease-out',
    'motion-safe:active:duration-100',
    'motion-safe:active:not-aria-[haspopup]:translate-y-px',

    // Accessibility
    'focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50',
    'disabled:pointer-events-none disabled:opacity-50',
    'data-disabled:pointer-events-none data-disabled:opacity-50',
    'aria-invalid:border-destructive/50',
    'aria-invalid:ring-3 aria-invalid:ring-destructive/40',

    // Icons
    '[&_svg]:pointer-events-none [&_svg]:shrink-0',
    "[&_svg:not([class*='size-'])]:size-4",
  ],
  {
    variants: {
      variant: {
        default:
          'border-transparent bg-primary text-primary-foreground hover:bg-primary/80',

        outline:
          'border-border bg-transparent text-fg-default hover:bg-muted/50 hover:text-foreground aria-expanded:bg-muted/50 aria-expanded:text-foreground',

        secondary:
          'border-transparent bg-secondary text-secondary-foreground hover:bg-[color-mix(in_oklch,var(--secondary),var(--foreground)_5%)] aria-expanded:bg-secondary aria-expanded:text-secondary-foreground',

        soft:
          'border-transparent bg-muted/50 text-fg-default hover:bg-muted/80 hover:text-foreground aria-expanded:bg-muted aria-expanded:text-foreground',

        ghost:
          'border-transparent hover:bg-muted/50 hover:text-foreground aria-expanded:bg-muted aria-expanded:text-foreground',

        destructive:
          'border-transparent bg-destructive/20 text-destructive hover:bg-destructive/30 focus-visible:border-destructive/40 focus-visible:ring-destructive/40',

        link:
          'border-transparent text-primary underline-offset-4 hover:underline',
      },

      size: {
        default: 'h-8 px-4',
        xs: "h-6 gap-1 px-2 text-xs [&_svg:not([class*='size-'])]:size-3",
        sm: "h-7 gap-1 px-3 text-[0.8rem] [&_svg:not([class*='size-'])]:size-3.5",
        lg: 'h-9 px-5',

        icon: 'size-8',
        'icon-xs': "size-6 [&_svg:not([class*='size-'])]:size-3",
        'icon-sm': "size-7 [&_svg:not([class*='size-'])]:size-3.5",
        'icon-lg': 'size-9',
      },

      radius: {
        none: 'rounded-none',
        sm: 'rounded-sm',
        md: 'rounded-md',
        lg: 'rounded-lg',
        xl: 'rounded-xl',
        full: 'rounded-full',
      },
    },

    defaultVariants: {
      variant: 'default',
      size: 'default',
      radius: 'lg',
    },
  },
);

type ButtonStyleVariants = VariantProps<typeof buttonStyles>;

export type ButtonVariant = NonNullable<ButtonStyleVariants['variant']>;
export type ButtonSize = NonNullable<ButtonStyleVariants['size']>;
export type ButtonRadius = NonNullable<ButtonStyleVariants['radius']>;

export interface ButtonVariantProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  radius?: ButtonRadius;
}

interface ButtonVariantsOptions extends ButtonVariantProps {
  className?: string;
}

export type ButtonProps = Omit<
  ButtonPrimitive.Props,
  keyof ButtonVariantProps
> &
  ButtonVariantProps;

export function buttonVariants({
  className,
  ...variants
}: ButtonVariantsOptions = {}) {
  return cn(buttonStyles(variants), className);
}

export const Button =({
  className,
  variant,
  size,
  radius,
  ...props
}: ButtonProps) => {
  const variants = { variant, size, radius };

  const resolvedClassName: ButtonPrimitive.Props['className'] =
    typeof className === 'function'
      ? (state) =>
          buttonVariants({
            ...variants,
            className: className(state),
          })
      : buttonVariants({
          ...variants,
          className,
        });

  return (
    <ButtonPrimitive
      {...props}
      data-slot="button"
      className={resolvedClassName}
    />
  );
}