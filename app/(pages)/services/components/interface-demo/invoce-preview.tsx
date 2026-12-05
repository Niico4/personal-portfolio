import {
  IconArrowRight,
  IconCheck,
  IconChevronRight,
  IconCreditCard,
  IconFileInvoice,
  IconLayoutDashboard,
  IconMail,
  IconPlus,
  IconSettings,
  IconUsers,
} from '@tabler/icons-react';
import type { ReactNode } from 'react';

import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

import styles from './interface.module.css';

const navigation = [
  { label: 'Resumen', Icon: IconLayoutDashboard },
  { label: 'Facturas', Icon: IconFileInvoice, active: true },
  { label: 'Clientes', Icon: IconUsers },
  { label: 'Pagos', Icon: IconCreditCard },
  { label: 'Ajustes', Icon: IconSettings },
] as const;

const actions = [
  'Editar',
  'Duplicar',
  'Enviar',
  'Recordar',
  'Registrar pago',
  'Archivar',
] as const;

const invoiceRows = [
  {
    id: 'design',
    label: 'Diseño de interfaces',
    quantity: 1,
    amount: '€ 840',
  },
  {
    id: 'development',
    label: 'Implementación',
    quantity: 1,
    amount: '€ 400',
  },
] as const;

const PreviewSidebar = () => (
  <aside
    className="hidden flex-col gap-5 border-r border-neutral-200 bg-neutral-50 p-3 @2xl:flex"
    aria-hidden="true"
  >
    <div className="flex items-center gap-2">
      <span className="grid size-7 shrink-0 place-items-center rounded-lg bg-neutral-900 font-display text-xs font-bold text-neutral-50">
        N
      </span>

      <span className="font-display text-xs font-bold tracking-tight text-neutral-900">
        north.
      </span>
    </div>

    <div className="grid gap-1">
      <span className="mb-1 px-2 font-mono text-[0.55rem] tracking-wide text-neutral-500 uppercase">
        Workspace
      </span>

      {navigation.map((item) => (
        <div
          key={item.label}
          className={cn(
            'flex items-center gap-2 rounded-md px-2 py-2 text-[0.625rem]',
            'active' in item && item.active
              ? 'bg-neutral-200 font-semibold text-neutral-950'
              : 'text-neutral-600',
          )}
        >
          <item.Icon stroke={1.5} className="size-3.5 shrink-0" />

          {item.label}
        </div>
      ))}
    </div>

    <div className="mt-auto flex items-center justify-center gap-1.5 rounded-md bg-neutral-900 p-2 text-[0.625rem] text-neutral-50">
      <IconPlus stroke={1.5} className="size-3" />
      Nueva factura
    </div>
  </aside>
);

const InvoiceShell = ({ children }: { children: ReactNode }) => (
  <div className="grid min-h-full min-w-0 grid-cols-1 bg-neutral-100 @2xl:grid-cols-[9rem_minmax(0,1fr)]">
    <PreviewSidebar />

    <div className="min-w-0 p-3 @md:p-5 @4xl:p-6">{children}</div>
  </div>
);

const InvoiceBreadcrumb = () => (
  <div className="flex items-center gap-1.5 text-[0.625rem] text-neutral-500">
    <span>Facturas</span>

    <IconChevronRight aria-hidden="true" stroke={1.5} className="size-3" />

    <span className="font-medium text-neutral-900">#024</span>
  </div>
);

const InvoiceStatus = ({ paid = false }: { paid?: boolean }) => (
  <span
    className={cn(
      'inline-flex w-fit items-center gap-1.5 rounded-full px-2.5 py-1 text-[0.625rem] font-medium',
      paid
        ? 'bg-primary/15 text-neutral-900'
        : 'bg-amber-400/20 text-amber-800',
    )}
  >
    {paid ? (
      <IconCheck aria-hidden="true" stroke={2} className="size-3" />
    ) : (
      <span aria-hidden="true" className="size-1.5 rounded-full bg-current" />
    )}

    {paid ? 'Pagada' : 'Pendiente'}
  </span>
);

const InvoiceItems = () => (
  <table className="w-full text-left text-[0.625rem] @md:text-xs">
    <thead className="text-neutral-500">
      <tr className="border-b border-neutral-200">
        <th scope="col" className="py-2 font-medium">
          Concepto
        </th>

        <th scope="col" className="px-2 py-2 text-center font-medium">
          Cant.
        </th>

        <th scope="col" className="py-2 text-right font-medium">
          Importe
        </th>
      </tr>
    </thead>

    <tbody className="text-neutral-700">
      {invoiceRows.map(({ id, label, quantity, amount }) => (
        <tr key={id} className="border-b border-neutral-200">
          <td className="py-3">{label}</td>
          <td className="px-2 py-3 text-center">{quantity}</td>

          <td className="py-3 text-right whitespace-nowrap tabular-nums">
            {amount}
          </td>
        </tr>
      ))}
    </tbody>

    <tfoot>
      <tr className="font-semibold text-neutral-950">
        <td className="pt-3" colSpan={2}>
          Total
        </td>

        <td className="pt-3 text-right whitespace-nowrap tabular-nums">
          € 1.240
        </td>
      </tr>
    </tfoot>
  </table>
);

const PaymentText = ({
  paid,
  pending,
  complete,
  className,
}: {
  paid: boolean;
  pending: string;
  complete: string;
  className?: string;
}) => (
  <span className={cn('grid', className)}>
    <span className={styles.swap} data-visible={!paid} aria-hidden={paid}>
      {pending}
    </span>

    <span className={styles.swap} data-visible={paid} aria-hidden={!paid}>
      {complete}
    </span>
  </span>
);

export const BeforePreview = () => (
  <InvoiceShell>
    <InvoiceBreadcrumb />

    <div className="mt-4 flex flex-wrap items-center gap-2">
      <h4 className="font-display text-xl font-bold tracking-tight text-neutral-950">
        Factura #024
      </h4>

      <InvoiceStatus />
    </div>

    <div className="mt-3 grid gap-1 text-xs text-neutral-600">
      <span>Cliente: Estudio Norte</span>
      <span>Fecha de emisión: 12 nov.</span>
      <span>Vencimiento: 30 nov.</span>
    </div>

    <div className="my-5 flex flex-wrap gap-1.5">
      {actions.map((action) => (
        <span
          key={action}
          className="rounded-md border border-neutral-300 bg-neutral-50 px-2.5 py-2 text-[0.625rem] font-medium text-neutral-700"
        >
          {action}
        </span>
      ))}
    </div>

    <div className="rounded-lg border border-neutral-200 bg-neutral-50 p-3 @md:p-4">
      <InvoiceItems />
    </div>

    <div className="mt-4 grid gap-2 text-xs text-neutral-600">
      <div className="flex justify-between">
        <span>Importe de la factura</span>
        <span>€ 1.240</span>
      </div>

      <div className="flex justify-between">
        <span>Pagos recibidos</span>
        <span>€ 0</span>
      </div>

      <div className="flex justify-between border-t border-neutral-300 pt-2 font-semibold text-neutral-950">
        <span>Saldo pendiente</span>
        <span>€ 1.240</span>
      </div>
    </div>
  </InvoiceShell>
);

const PaymentActivity = ({ paid }: { paid: boolean }) => (
  <div className="rounded-xl border border-neutral-200 bg-neutral-50 p-3 @md:p-4">
    <p className="mb-3 text-xs font-semibold text-neutral-900">Actividad</p>

    <div className="grid gap-3">
      <div className="flex items-center gap-2.5">
        <span className="grid size-7 shrink-0 place-items-center rounded-full bg-neutral-200 text-neutral-700">
          <IconMail aria-hidden="true" stroke={1.5} className="size-3.5" />
        </span>

        <div className="min-w-0 flex-1">
          <p className="text-[0.625rem] font-medium text-neutral-900">
            Factura enviada
          </p>

          <p className="text-[0.55rem] text-neutral-500">
            12 nov. · Estudio Norte
          </p>
        </div>
      </div>

      <div className="flex items-center gap-2.5">
        <span
          className={cn(
            'grid size-7 shrink-0 place-items-center rounded-full motion-safe:transition-colors',
            paid
              ? 'bg-primary/15 text-neutral-950'
              : 'border border-dashed border-neutral-300 text-neutral-400',
          )}
        >
          <IconCheck aria-hidden="true" stroke={1.5} className="size-3.5" />
        </span>

        <div className="min-w-0 flex-1">
          <PaymentText
            paid={paid}
            pending="Esperando el pago"
            complete="Pago registrado"
            className="text-[0.625rem] font-medium text-neutral-900"
          />

          <PaymentText
            paid={paid}
            pending="Sin movimientos"
            complete="Ahora · € 1.240"
            className="text-[0.55rem] text-neutral-500"
          />
        </div>
      </div>
    </div>
  </div>
);

interface AfterPreviewProps {
  paid: boolean;
  onPay: () => void;
}

export const AfterPreview = ({ paid, onPay }: AfterPreviewProps) => (
  <InvoiceShell>
    <InvoiceBreadcrumb />

    <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
      <div className="grid gap-1">
        <h4 className="font-display text-xl font-bold tracking-tight text-neutral-950 @md:text-2xl">
          Factura #024
        </h4>

        <p className="text-xs text-neutral-500">
          Estudio Norte · Vence el 30 nov.
        </p>
      </div>

      <InvoiceStatus paid={paid} />
    </div>

    <div className="mt-4 grid gap-3 @3xl:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
      <div className="order-2 grid content-start gap-3 @3xl:order-1">
        <div className="rounded-xl border border-neutral-200 bg-neutral-50 p-3 @md:p-4">
          <p className="mb-2 text-xs font-semibold text-neutral-900">
            Detalle de la factura
          </p>

          <InvoiceItems />
        </div>

        <PaymentActivity paid={paid} />
      </div>

      <div
        className={cn(
          'order-1 flex flex-col self-start rounded-xl border border-neutral-200 bg-neutral-50 p-4 @md:p-5 @3xl:order-2',
          styles.paymentCard,
        )}
        data-paid={paid}
      >
        <div className="flex items-center justify-between">
          <span className="font-mono text-[0.55rem] tracking-wider text-neutral-500 uppercase">
            Estado del pago
          </span>

          <span
            className={cn(
              'grid size-8 place-items-center rounded-full text-neutral-700',
              styles.paymentIcon,
              paid ? 'bg-primary/15' : 'bg-neutral-200',
            )}
          >
            {paid ? (
              <IconCheck stroke={2} className="size-4" />
            ) : (
              <IconCreditCard stroke={1.5} className="size-4" />
            )}
          </span>
        </div>

        <PaymentText
          paid={paid}
          pending="¿Ya recibiste el pago?"
          complete="¡Todo al día!"
          className="mt-4 font-display text-lg leading-tight font-bold tracking-tight text-neutral-950 @md:text-2xl"
        />

        <PaymentText
          paid={paid}
          pending="Registra el ingreso sin salir de esta pantalla."
          complete="La factura está pagada y el saldo se ha actualizado."
          className="mt-2 text-xs leading-relaxed text-neutral-600"
        />

        <div className="my-5 grid gap-1 border-y border-neutral-200 py-4">
          <span className="text-xs text-neutral-500">Saldo pendiente</span>

          <PaymentText
            paid={paid}
            pending="€ 1.240"
            complete="€ 0"
            className="font-display text-3xl leading-none font-bold tracking-tight text-neutral-950 tabular-nums @md:text-4xl"
          />
        </div>

        <Button
          type="button"
          size="sm"
          radius="full"
          aria-disabled={paid}
          className={cn(
            'min-h-11 w-full justify-between px-3 text-xs',
            paid
              ? 'cursor-default bg-primary/15 text-neutral-950 hover:bg-primary/15 hover:text-neutral-950'
              : 'bg-neutral-900 text-neutral-50 hover:bg-neutral-700 hover:text-neutral-50',
          )}
          onClick={() => {
            if (!paid) onPay();
          }}
        >
          {paid ? 'Pago registrado' : 'Registrar pago'}

          {paid ? (
            <IconCheck aria-hidden="true" stroke={2} className="size-4" />
          ) : (
            <IconArrowRight
              aria-hidden="true"
              stroke={1.5}
              className="size-4"
            />
          )}
        </Button>
      </div>
    </div>
  </InvoiceShell>
);
