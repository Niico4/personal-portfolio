'use client';

import { IconCheck, IconCopy } from '@tabler/icons-react';
import { useEffect, useRef, useState } from 'react';

import { Button, type ButtonProps } from '@/components/ui/button';
import { cn } from '@/lib/utils';

type CopyButtonProps = Omit<
  ButtonProps,
  | 'children'
  | 'onClick'
  | 'type'
  | 'value'
  | 'render'
  | 'nativeButton'
  | 'role'
  | 'aria-labelledby'
> & {
  value: string;
  label?: string;
  copiedLabel?: string;
  errorMessage?: string;
};

type CopyFeedback = {
  status: 'copied' | 'error';
};

export const CopyButton = ({
  copiedLabel = 'Copiado',
  errorMessage = 'No se pudo copiar al portapapeles.',
  label = 'Copiar',
  value,
  'aria-label': ariaLabel = label,
  ...props
}: CopyButtonProps) => {
  const [feedback, setFeedback] = useState<CopyFeedback | null>(null);
  const isCopying = useRef(false);

  const isCopied = feedback?.status === 'copied';
  const hasError = feedback?.status === 'error';

  useEffect(() => {
    if (feedback?.status !== 'copied') return;

    const timeout = window.setTimeout(() => {
      setFeedback(null);
    }, 1800);

    return () => window.clearTimeout(timeout);
  }, [feedback]);

  const handleCopy = async () => {
    if (isCopying.current) return;

    isCopying.current = true;

    try {
      await navigator.clipboard.writeText(value);
      setFeedback({ status: 'copied' });
    } catch {
      setFeedback({ status: 'error' });
    } finally {
      isCopying.current = false;
    }
  };

  return (
    <>
      <Button
        {...props}
        aria-label={isCopied ? `${copiedLabel}. ${ariaLabel}` : ariaLabel}
        data-copied={isCopied ? '' : undefined}
        onClick={handleCopy}
        type="button"
      >
        <span
          aria-hidden="true"
          className="inline-grid place-items-center overflow-hidden"
        >
          <span
            className={cn(
              'col-start-1 row-start-1 inline-flex items-center gap-1.5 motion-safe:transition-[opacity,translate] motion-safe:ease-out',
              isCopied
                ? 'opacity-0 motion-safe:-translate-y-1 motion-safe:duration-100'
                : 'opacity-100 motion-safe:translate-y-0 motion-safe:delay-50 motion-safe:duration-180',
            )}
          >
            {label}
            <IconCopy className="size-3.5" stroke={1.5} />
          </span>

          <span
            className={cn(
              'col-start-1 row-start-1 inline-flex items-center gap-1.5 motion-safe:transition-[opacity,translate] motion-safe:ease-out',
              isCopied
                ? 'opacity-100 motion-safe:translate-y-0 motion-safe:delay-50 motion-safe:duration-180'
                : 'opacity-0 motion-safe:translate-y-1 motion-safe:duration-100',
            )}
          >
            {copiedLabel}
            <IconCheck className="size-3.5" stroke={1.5} />
          </span>
        </span>
      </Button>

      <span
        role="status"
        className={
          hasError
            ? 'block text-xs break-all text-fg-muted select-all'
            : 'sr-only'
        }
      >
        {isCopied && 'Copiado al portapapeles.'}
        {hasError && errorMessage}
      </span>
    </>
  );
};
