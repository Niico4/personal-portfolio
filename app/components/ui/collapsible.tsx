import { Collapsible as Primitive } from '@base-ui/react/collapsible';
import { IconChevronDown } from '@tabler/icons-react';
import type { ReactNode } from 'react';

import { cn } from '@/lib/utils';

interface CollapsibleProps {
  label: ReactNode;
  children: ReactNode;
  triggerClassName?: string;
  chevronSize?: number;
  chevronAtStart?: boolean;
}

export const Collapsible = ({
  label,
  children,
  triggerClassName,
  chevronSize = 16,
  chevronAtStart = false,
}: CollapsibleProps) => {
  const chevron = (
    <IconChevronDown
      aria-hidden="true"
      size={chevronSize}
      stroke={1.5}
      className={cn(
        'shrink-0 group-aria-expanded/disclosure:rotate-180',
        'motion-safe:transition-transform motion-safe:duration-250',
        'motion-safe:ease-[cubic-bezier(0.22,0.72,0.24,1)]',
      )}
    />
  );

  return (
    <Primitive.Root>
      <Primitive.Trigger
        type="button"
        className={cn(
          'group/disclosure flex cursor-pointer items-center text-left',

          // Interaction
          'aria-[expanded=false]:hover:text-primary',
          'aria-expanded:text-foreground active:text-foreground',
          'motion-safe:transition-colors motion-safe:duration-150 motion-safe:ease-out',

          // Accessibility
          'focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-ring',

          triggerClassName,
        )}
      >
        {chevronAtStart && chevron}
        {label}
        {!chevronAtStart && chevron}
      </Primitive.Trigger>

      <Primitive.Panel
        className={cn(
          'h-(--collapsible-panel-height) overflow-hidden',

          // Animation states
          'data-starting-style:h-0 data-starting-style:opacity-0',
          'data-ending-style:h-0 data-ending-style:opacity-0',

          // Motion
          'motion-safe:transition-[height,opacity] motion-safe:duration-250',
          'motion-safe:ease-[cubic-bezier(0.22,0.72,0.24,1)]',
        )}
      >
        {children}
      </Primitive.Panel>
    </Primitive.Root>
  );
};