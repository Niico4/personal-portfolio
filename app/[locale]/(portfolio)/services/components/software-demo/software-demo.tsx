'use client';

import {
  IconFileInvoice,
  IconPackage,
  IconShoppingCart,
  IconTruckDelivery,
  IconUser,
} from '@tabler/icons-react';
import { useTranslations } from 'next-intl';
import { useId } from 'react';

import { Switch } from '@/components/ui/switch';
import { cn } from '@/lib/utils';

import { DemoStage } from '../demo-stage';
import styles from './software.module.css';

const nodes = [
  {
    id: 'order',
    className: styles.order,
    Icon: IconShoppingCart,
  },
  {
    id: 'inventory',
    className: styles.inventory,
    Icon: IconPackage,
  },
  {
    id: 'delivery',
    className: styles.delivery,
    Icon: IconTruckDelivery,
  },
  {
    id: 'customer',
    className: styles.customer,
    Icon: IconUser,
  },
  {
    id: 'invoice',
    className: styles.invoice,
    Icon: IconFileInvoice,
  },
] as const;

const connections = [
  { id: 'inventory', path: 'M50 50H16.7' },
  { id: 'customer', path: 'M50 50V16.7' },
  { id: 'delivery', path: 'M50 50H83.3' },
  { id: 'invoice', path: 'M50 50V83.3' },
] as const;

export const SoftwareDemo = () => {
  const t = useTranslations('ServicesDemos.software');

  const switchId = useId();
  const descriptionId = `${switchId}-description`;

  return (
    <DemoStage
      className={styles.root}
      label={t('stageLabel')}
      controls={
        <label
          htmlFor={switchId}
          className="inline-flex min-h-11 cursor-pointer items-center gap-2.5 text-xs text-fg-secondary"
        >
          {t('connect')}

          <Switch
            id={switchId}
            aria-describedby={descriptionId}
            defaultChecked
            data-software-switch=""
          />
        </label>
      }
      note={
        <>
          <span className={styles.whenScattered}>{t('noteScattered')}</span>

          <span className={styles.whenConnected}>{t('noteConnected')}</span>
        </>
      }
      status={
        <>
          <span className={styles.whenScattered}>{t('statusScattered')}</span>

          <span className={cn('text-primary', styles.whenConnected)}>
            {t('statusConnected')}
          </span>
        </>
      }
    >
      <div id={descriptionId} hidden>
        <p>{t('scatteredDescription')}</p>
        <p>{t('connectedDescription')}</p>
      </div>

      <div
        className={cn(
          'relative isolate grid min-h-72 flex-1 grid-cols-3 grid-rows-3 gap-2 p-3 @md:min-h-80 @md:gap-5 @md:p-5',
          styles.diagram,
        )}
        aria-hidden="true"
      >
        <svg
          aria-hidden="true"
          className={cn(
            'pointer-events-none absolute inset-0 z-10 size-full',
            styles.wires,
          )}
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
        >
          {connections.map(({ id, path }) => (
            <g key={id} data-connection={id}>
              <path className={styles.wire} d={path} />

              <path className={styles.packet} d={path} pathLength={100} />
            </g>
          ))}
        </svg>

        {nodes.map(({ id, className, Icon }) => (
          <div
            key={id}
            className={cn(
              'relative z-20 grid w-full max-w-40 min-w-0 content-center gap-1 self-center justify-self-center rounded-lg border border-border bg-card p-1.5 @md:gap-1.5 @md:p-3',
              styles.node,
              className,
            )}
          >
            <div className="flex min-w-0 items-center gap-1.5">
              <Icon
                aria-hidden="true"
                stroke={1.5}
                className={cn('size-3.5 shrink-0 text-fg-muted', styles.icon)}
              />

              <small className="font-mono text-[0.55rem] leading-tight tracking-wide text-fg-secondary uppercase">
                {t(`nodes.${id}Label`)}
              </small>
            </div>

            <strong className="font-display text-xs leading-tight font-semibold tracking-tight @md:text-sm">
              {t(`nodes.${id}Value`)}
            </strong>

            <div className="hidden items-center gap-1.5 @sm:flex">
              <span
                className={cn(
                  'size-1.5 shrink-0 rounded-full bg-fg-muted',
                  styles.indicator,
                )}
              />

              <span className="text-[0.625rem] leading-tight text-fg-muted">
                {t(`nodes.${id}Description`)}
              </span>
            </div>
          </div>
        ))}
      </div>
    </DemoStage>
  );
};
