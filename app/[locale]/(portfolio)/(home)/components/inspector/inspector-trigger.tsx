'use client';

import { useTranslations } from 'next-intl';
import { type ReactNode, useEffect, useRef, useState } from 'react';

import { cn } from '@/lib/utils';

import s from './inspector.module.css';

interface InspectorTriggerProps {
  children: ReactNode;
}

type InspectionState = 'idle' | 'running' | 'aligned';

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
      Number.isFinite(duration) && duration > 0 ? duration : 2600,
    );

    return () => window.clearTimeout(timeout);
  }, [state]);

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        className={cn(
          'group relative inline-flex cursor-pointer items-center border-b border-dotted border-primary align-baseline leading-tight text-foreground',
          'hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-ring active:text-primary',
          'after:absolute after:inset-x-0 after:inset-y-[-0.2rem] after:content-[""]',
          s.trigger,
        )}
        data-inspection={state}
        title={t('inspectorTitle')}
        onClick={() => setState('running')}
      >
        {children}{' '}
        <svg
          viewBox="0 0 18 18"
          width="24"
          height="24"
          aria-hidden="true"
          shapeRendering="crispEdges"
        >
          <path
            fill="currentColor"
            d="M4 4h1v1h1v1h1v1h1v1h1v1h1v1H8v1h1v2h1v1H8v-1H7v-2H6v-1H5v1H4Z"
          />

          <rect
            x="4"
            y="3"
            width="1"
            height="1"
            className="transform-[translateX(2px)] fill-primary motion-safe:transition-[translate] motion-safe:duration-150 motion-safe:ease-[cubic-bezier(0.23,1,0.32,1)] motion-safe:group-hover:translate-y-px motion-safe:group-focus-visible:translate-y-px"
          />
        </svg>
      </button>

      <span role="status" className="sr-only">
        {state === 'aligned' ? t('inspectorDone') : ''}
      </span>
    </>
  );
};
