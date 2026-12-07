import type { ReactNode } from 'react';

import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';

interface DemoStageProps {
  className?: string;
  label: string;
  controls?: ReactNode;
  note: ReactNode;
  status?: ReactNode;
  children: ReactNode;
}

export const DemoStage = ({
  className,
  label,
  controls,
  note,
  status,
  children,
}: DemoStageProps) => (
  <div className={cn('flex min-w-0 flex-1 flex-col', className)}>
    <div className="flex flex-wrap items-center justify-between gap-3 px-5 pb-3">
      <p className="font-mono text-xs tracking-wide text-fg-muted uppercase">
        {label}
      </p>

      {controls}
    </div>

    {children}

    <div className="mt-auto grid items-center gap-2 px-5 pt-3 pb-5 @md:grid-cols-[minmax(0,1fr)_auto]">
      <p className="grid max-w-[54ch] min-w-0 text-xs leading-relaxed text-fg-secondary">
        {note}
      </p>

      {status && (
        <Badge
          variant="outline"
          className="grid h-auto w-fit place-items-center rounded-full px-2.5 py-1.5 font-mono text-[0.625rem] font-normal text-fg-muted"
        >
          {status}
        </Badge>
      )}
    </div>
  </div>
);
