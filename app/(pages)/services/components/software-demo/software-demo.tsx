import {
  IconFileInvoice,
  IconPackage,
  IconShoppingCart,
  IconTruckDelivery,
  IconUser,
} from '@tabler/icons-react';

import { Switch } from '@/components/ui/switch';
import { cn } from '@/lib/utils';

import { DemoStage } from '../demo-stage';
import styles from './software.module.css';

const states = [
  {
    id: 'scattered',
    label: 'Disperso',
    description: 'La información se mantiene en registros independientes.',
  },
  {
    id: 'connected',
    label: 'Conectado',
    description:
      'Un pedido conecta el inventario, el cliente, la entrega y la factura.',
  },
] as const;

const nodes = [
  {
    id: 'pedido',
    className: styles.order,
    Icon: IconShoppingCart,
    label: 'Pedido',
    value: '#048',
    description: 'En preparación',
  },
  {
    id: 'stock',
    className: styles.inventory,
    Icon: IconPackage,
    label: 'Inventario',
    value: '2 × Café',
    description: 'Stock reservado',
  },
  {
    id: 'entrega',
    className: styles.delivery,
    Icon: IconTruckDelivery,
    label: 'Entrega',
    value: 'Pendiente',
    description: 'Por asignar',
  },
  {
    id: 'cliente',
    className: styles.customer,
    Icon: IconUser,
    label: 'Cliente',
    value: 'Marta R.',
    description: 'Avisada',
  },
  {
    id: 'factura',
    className: styles.invoice,
    Icon: IconFileInvoice,
    label: 'Factura',
    value: 'Borrador',
    description: 'Al confirmar',
  },
] as const;

const connections = [
  { id: 'inventory', path: 'M50 50H16.7' },
  { id: 'customer', path: 'M50 50V16.7' },
  { id: 'delivery', path: 'M50 50H83.3' },
  { id: 'invoice', path: 'M50 50V83.3' },
] as const;

export const SoftwareDemo = () => (
  <DemoStage
    className={styles.root}
    label="Sistema de pedidos"
    controls={
      <label
        htmlFor="software-connected"
        className="inline-flex min-h-11 cursor-pointer items-center gap-2.5 text-xs text-fg-secondary"
      >
        Conectar módulos
        <Switch
          id="software-connected"
          defaultChecked
          data-software-switch=""
        />
      </label>
    }
    note={
      <>
        <span className={styles.whenScattered}>
          Cada registro se actualiza por separado.
        </span>

        <span className={styles.whenConnected}>
          Todos los módulos comparten una referencia.
        </span>
      </>
    }
    status={
      <>
        <span className={styles.whenScattered}>5 registros · 0 conexiones</span>

        <span className={cn('text-primary', styles.whenConnected)}>
          1 pedido · 4 conexiones
        </span>
      </>
    }
  >
    <div className="sr-only">
      {states.map(({ id, description }) => (
        <p key={id} id={`software-${id}-description`}>
          {description}
        </p>
      ))}
    </div>

    <div
      className={cn(
        'relative isolate grid min-h-72 flex-1 grid-cols-3 grid-rows-3 gap-2 p-3 @md:min-h-80 @md:gap-5 @md:p-5',
        styles.diagram,
      )}
      aria-hidden="true"
    >
      {/** biome-ignore lint/a11y/noSvgWithoutTitle: because yes */}
      <svg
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

      {nodes.map(({ id, className, Icon, label, value, description }) => (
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
              {label}
            </small>
          </div>

          <strong className="font-display text-xs leading-tight font-semibold tracking-tight @md:text-sm">
            {value}
          </strong>

          <div className="hidden items-center gap-1.5 @sm:flex">
            <span
              className={cn(
                'size-1.5 shrink-0 rounded-full bg-fg-muted',
                styles.indicator,
              )}
            />

            <span className="text-[0.625rem] leading-tight text-fg-muted">
              {description}
            </span>
          </div>
        </div>
      ))}
    </div>
  </DemoStage>
);
