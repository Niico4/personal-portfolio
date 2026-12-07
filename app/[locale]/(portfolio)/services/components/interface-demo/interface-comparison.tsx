'use client';

import {
  IconChevronLeft,
  IconChevronRight,
  IconRefresh,
} from '@tabler/icons-react';
import { useTranslations } from 'next-intl';
import { type CSSProperties, useId, useState } from 'react';

import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

import styles from './interface.module.css';
import { AfterPreview, BeforePreview } from './invoce-preview';

const views = ['before', 'compare', 'after'] as const;

type View = (typeof views)[number];

const BrowserChrome = () => {
  const t = useTranslations('ServicesDemos.interface');

  return (
    <div
      className="flex items-center gap-2 border-b border-neutral-200 bg-neutral-50 px-3 py-2.5"
      aria-hidden="true"
    >
      <div className="flex shrink-0 items-center gap-1.5">
        <span className="size-2 rounded-full bg-neutral-300" />
        <span className="size-2 rounded-full bg-neutral-300" />
        <span className="size-2 rounded-full bg-neutral-300" />
      </div>

      <div className="mx-auto max-w-64 min-w-0 flex-1 truncate rounded-md border border-neutral-200 bg-neutral-100 px-3 py-1 text-center font-mono text-[0.625rem] text-neutral-500">
        {t('browserAddress')}
      </div>

      <span className="hidden font-mono text-[0.55rem] text-neutral-500 uppercase @md:block">
        {t('browserPreview')}
      </span>
    </div>
  );
};

export const InterfaceComparison = () => {
  const t = useTranslations('ServicesDemos.interface');

  const [view, setView] = useState<View>('compare');
  const [reveal, setReveal] = useState(50);
  const [paid, setPaid] = useState(false);

  const descriptionId = useId();

  const position = view === 'before' ? 100 : view === 'after' ? 0 : reveal;

  const changeView = (nextView: View) => {
    setView(nextView);

    if (nextView !== 'after') {
      setPaid(false);
    }
  };

  return (
    <div className="px-3 @md:px-5">
      <div
        className={cn(
          'relative isolate rounded-xl border border-border bg-background/40 p-2 @md:p-3',
          styles.canvas,
        )}
      >
        <div className="flex flex-wrap items-center justify-between gap-3 px-1 pb-3">
          <fieldset className="flex min-w-0 items-center gap-0.5 rounded-full border border-border bg-background p-0.5">
            <legend className="sr-only">{t('legend')}</legend>

            {views.map((id) => (
              <Button
                key={id}
                type="button"
                variant="ghost"
                size="sm"
                radius="full"
                aria-pressed={view === id}
                className={cn(
                  'min-h-9 px-3',
                  view === id
                    ? 'bg-muted text-foreground'
                    : 'text-fg-muted hover:text-foreground',
                )}
                onClick={() => changeView(id)}
              >
                {t(`views.${id}`)}
              </Button>
            ))}
          </fieldset>

          {view === 'after' ? (
            <Button
              type="button"
              variant="ghost"
              size="sm"
              radius="full"
              className="shrink-0 text-fg-muted hover:text-foreground"
              disabled={!paid}
              onClick={() => setPaid(false)}
            >
              <IconRefresh
                aria-hidden="true"
                stroke={1.5}
                className="size-3.5"
              />
              {t('reset')}
            </Button>
          ) : (
            <span className="hidden font-mono text-[0.625rem] tracking-wide text-fg-muted uppercase @md:block">
              {t('actions')}
            </span>
          )}
        </div>

        <p id={descriptionId} className="sr-only">
          {t('description')}
        </p>

        <div className="overflow-hidden rounded-lg border border-neutral-300 bg-neutral-100 text-neutral-950 shadow-xl">
          <BrowserChrome />

          <div
            className={cn(
              'relative isolate grid min-h-88 overflow-hidden',
              styles.surface,
            )}
            data-view={view}
            style={
              {
                '--reveal': `${position}%`,
              } as CSSProperties
            }
          >
            <div
              className="relative z-10 col-start-1 row-start-1 min-w-0"
              aria-hidden={view !== 'after'}
              inert={view !== 'after'}
            >
              <AfterPreview paid={paid} onPay={() => setPaid(true)} />
            </div>

            <div
              className={cn(
                'relative z-20 col-start-1 row-start-1 min-w-0 bg-neutral-100',
                styles.before,
              )}
              aria-hidden={view !== 'before'}
              inert={view !== 'before'}
            >
              <BeforePreview />
            </div>

            {view === 'compare' && (
              <>
                <div
                  className={cn(
                    'pointer-events-none absolute inset-y-0 z-30 w-px bg-primary',
                    styles.divider,
                  )}
                  aria-hidden="true"
                />

                <div
                  className={cn(
                    'pointer-events-none absolute z-30 flex h-10 items-center justify-center gap-0.5 rounded-full border-2 border-background bg-primary px-2 text-primary-foreground shadow-lg',
                    styles.handle,
                  )}
                  aria-hidden="true"
                >
                  <IconChevronLeft stroke={1.5} className="size-4" />
                  <IconChevronRight stroke={1.5} className="size-4" />
                </div>

                <input
                  className={cn(
                    'absolute inset-0 z-40 size-full cursor-ew-resize',
                    styles.range,
                  )}
                  type="range"
                  min={0}
                  max={100}
                  step={1}
                  value={reveal}
                  aria-label={t('compareLabel')}
                  aria-describedby={descriptionId}
                  aria-valuetext={t('compareValue', {
                    before: reveal,
                    after: 100 - reveal,
                  })}
                  onChange={(event) =>
                    setReveal(event.currentTarget.valueAsNumber)
                  }
                />
              </>
            )}
          </div>
        </div>

        <output className="sr-only" aria-live="polite" aria-atomic="true">
          {view === 'after'
            ? paid
              ? t('paidAnnouncement')
              : t('pendingAnnouncement')
            : ''}
        </output>
      </div>
    </div>
  );
};
