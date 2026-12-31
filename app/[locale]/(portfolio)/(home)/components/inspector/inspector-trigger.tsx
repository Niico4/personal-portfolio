'use client';

import { useTranslations } from 'next-intl';
import { type ReactNode, useEffect, useRef, useState } from 'react';

import { cn } from '@/lib/utils';

import s from './inspector.module.css';

interface InspectorTriggerProps {
  children: ReactNode;
}

type InspectionState = 'idle' | 'running' | 'aligned';

const DEFAULT_INSPECTION_DURATION = 2600;

export const InspectorTrigger = ({ children }: InspectorTriggerProps) => {
  const t = useTranslations('Home');

  const [state, setState] = useState<InspectionState>('idle');

  const triggerRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (state !== 'running' || !triggerRef.current) return;

    const inspectionTime = getComputedStyle(triggerRef.current)
      .getPropertyValue('--inspection-time')
      .trim();

    const duration =
      Number.parseFloat(inspectionTime) *
      (inspectionTime.endsWith('ms') ? 1 : 1000);

    const timeout = window.setTimeout(
      () => setState('aligned'),
      Number.isFinite(duration) && duration > 0
        ? duration
        : DEFAULT_INSPECTION_DURATION,
    );

    return () => window.clearTimeout(timeout);
  }, [state]);

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        className={cn(
          'relative inline cursor-pointer rounded-sm align-baseline text-inherit',
          'underline decoration-neutral-400 decoration-dotted decoration-1 underline-offset-2',
          'transition-colors hover:text-neutral-100 focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-ring',
          'after:absolute after:inset-x-0 after:inset-y-[-0.2rem] after:content-[""]',
          s.trigger,
        )}
        data-inspection={state}
        title={t('inspectorTitle')}
        onClick={() => setState('running')}
      >
        {children}
      </button>

      <span role="status" className="sr-only">
        {state === 'aligned' ? t('inspectorDone') : ''}
      </span>
    </>
  );
};
