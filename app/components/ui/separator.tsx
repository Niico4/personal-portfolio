'use client';

import { Separator as SeparatorPrimitive } from '@base-ui/react/separator';

import { cn } from '@/lib/utils';

export type SeparatorProps = SeparatorPrimitive.Props;

export const Separator = ({
  className,
  orientation = 'horizontal',
  ...props
}: SeparatorProps) => {
  const styles = cn(
    'shrink-0 bg-border',
    orientation === 'horizontal'
      ? 'h-px w-full'
      : 'w-px self-stretch',
  );

  return (
    <SeparatorPrimitive
      {...props}
      data-slot="separator"
      orientation={orientation}
      className={
        typeof className === 'function'
          ? (state) => cn(styles, className(state))
          : cn(styles, className)
      }
    />
  );
};