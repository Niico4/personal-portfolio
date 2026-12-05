'use client';

import { Switch as SwitchPrimitive } from '@base-ui/react/switch';
import type { ComponentProps } from 'react';

import { cn } from '@/lib/utils';

type SwitchProps = Omit<
  ComponentProps<typeof SwitchPrimitive.Root>,
  'className' | 'children' | 'size'
> & {
  className?: string;
  size?: 'sm' | 'default' | 'lg';
};

export const Switch = ({
  className,
  size = 'default',
  ...props
}: SwitchProps) => (
  <SwitchPrimitive.Root
    {...props}
    data-slot="switch"
    data-size={size}
    className={cn(
      'group/switch relative inline-flex shrink-0 cursor-pointer items-center rounded-full border border-border bg-muted p-0.5 outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary data-checked:border-primary/50 data-checked:bg-primary/15 data-disabled:cursor-not-allowed data-disabled:opacity-50 data-readonly:cursor-default data-invalid:border-destructive aria-invalid:border-destructive motion-safe:transition-colors',
      'data-[size=sm]:h-6 data-[size=sm]:w-10 data-[size=sm]:[--switch-travel:1.125rem]',
      'data-[size=default]:h-7 data-[size=default]:w-12 data-[size=default]:[--switch-travel:1.375rem]',
      'data-[size=lg]:h-8 data-[size=lg]:w-14 data-[size=lg]:[--switch-travel:1.625rem]',
      className,
    )}
  >
    <SwitchPrimitive.Thumb
      data-slot="switch-thumb"
      className="pointer-events-none block rounded-full bg-fg-muted shadow-sm group-data-[size=sm]/switch:size-4 group-data-[size=default]/switch:size-5 group-data-[size=lg]/switch:size-6 data-checked:translate-x-(--switch-travel) data-checked:bg-primary motion-safe:transition-[translate,background-color] motion-safe:duration-200 motion-safe:ease-out rtl:data-checked:-translate-x-(--switch-travel)"
    />
  </SwitchPrimitive.Root>
);