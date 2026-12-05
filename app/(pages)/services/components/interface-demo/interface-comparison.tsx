'use client';

import {
  IconChevronLeft,
  IconChevronRight,
  IconRefresh,
} from '@tabler/icons-react';
import { type CSSProperties, useId, useState } from 'react';

import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

import styles from './interface.module.css';
import { AfterPreview, BeforePreview } from './invoce-preview';

type View = 'before' | 'compare' | 'after';

const views = [
  { id: 'before', label: 'Antes' },
  { id: 'compare', label: 'Comparar' },
  { id: 'after', label: 'Después' },
] as const;

const BrowserChrome = () => (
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
      app.local/facturas/024
    </div>

    <span className="hidden font-mono text-[0.55rem] text-neutral-500 uppercase @md:block">
      Preview
    </span>
  </div>
);

export const InterfaceComparison = () => {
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
            <legend className="sr-only">Vista de la interfaz</legend>

            {views.map(({ id, label }) => (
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
                {label}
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
              Reiniciar
            </Button>
          ) : (
            <span className="hidden font-mono text-[0.625rem] tracking-wide text-fg-muted uppercase @md:block">
              6 acciones / 1 decisión
            </span>
          )}
        </div>

        <p id={descriptionId} className="sr-only">
          Compara dos versiones de una misma factura. En el diseño anterior,
          seis acciones compiten por la atención. En el rediseño, registrar el
          pago es la acción principal. Selecciona Después para probarla.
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
                  aria-label="Comparar las dos interfaces"
                  aria-describedby={descriptionId}
                  aria-valuetext={`${reveal}% antes, ${100 - reveal}% después`}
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
              ? 'Pago registrado. La factura está pagada y el saldo pendiente es cero euros.'
              : 'La factura tiene un saldo pendiente de mil doscientos cuarenta euros.'
            : ''}
        </output>
      </div>
    </div>
  );
};
