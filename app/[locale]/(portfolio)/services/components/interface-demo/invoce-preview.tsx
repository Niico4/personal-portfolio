'use client';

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
import { useFormatter, useTranslations } from 'next-intl';
import type { ReactNode } from 'react';

import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

import styles from './interface.module.css';

const navigation = [
  { key: 'overview', Icon: IconLayoutDashboard },
  { key: 'invoices', Icon: IconFileInvoice, active: true },
  { key: 'clients', Icon: IconUsers },
  { key: 'payments', Icon: IconCreditCard },
  { key: 'settings', Icon: IconSettings },
] as const;

const actions = [
  'edit',
  'duplicate',
  'send',
  'remind',
  'registerPayment',
  'archive',
] as const;

const invoiceRows = [
  {
    id: 'design',
    quantity: 1,
    unitPrice: 840,
  },
  {
    id: 'development',
    quantity: 1,
    unitPrice: 400,
  },
] as const;

const invoiceTotal = invoiceRows.reduce(
  (total, { quantity, unitPrice }) => total + quantity * unitPrice,
  0,
);

const currencyOptions = {
  style: 'currency',
  currency: 'EUR',
  minimumFractionDigits: 0,
  maximumFractionDigits: 0,
} as const;

const PreviewSidebar = () => {
  const t = useTranslations('ServicesDemos.invoice');

  return (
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
          {t('workspace')}
        </span>

        {navigation.map((item) => (
          <div
            key={item.key}
            className={cn(
              'flex items-center gap-2 rounded-md px-2 py-2 text-[0.625rem]',
              'active' in item && item.active
                ? 'bg-neutral-200 font-semibold text-neutral-950'
                : 'text-neutral-600',
            )}
          >
            <item.Icon stroke={1.5} className="size-3.5 shrink-0" />

            {t(`navigation.${item.key}`)}
          </div>
        ))}
      </div>

      <div className="mt-auto flex items-center justify-center gap-1.5 rounded-md bg-neutral-900 p-2 text-[0.625rem] text-neutral-50">
        <IconPlus stroke={1.5} className="size-3" />
        {t('newInvoice')}
      </div>
    </aside>
  );
};

const InvoiceShell = ({ children }: { children: ReactNode }) => (
  <div className="grid min-h-full min-w-0 grid-cols-1 bg-neutral-100 @2xl:grid-cols-[9rem_minmax(0,1fr)]">
    <PreviewSidebar />

    <div className="min-w-0 p-3 @md:p-5 @4xl:p-6">{children}</div>
  </div>
);

const InvoiceBreadcrumb = () => {
  const t = useTranslations('ServicesDemos.invoice');

  return (
    <div className="flex items-center gap-1.5 text-[0.625rem] text-neutral-500">
      <span>{t('navigation.invoices')}</span>

      <IconChevronRight aria-hidden="true" stroke={1.5} className="size-3" />

      <span className="font-medium text-neutral-900">#024</span>
    </div>
  );
};

const InvoiceStatus = ({ paid = false }: { paid?: boolean }) => {
  const t = useTranslations('ServicesDemos.invoice');

  return (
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

      {paid ? t('status.paid') : t('status.pending')}
    </span>
  );
};

const InvoiceItems = () => {
  const t = useTranslations('ServicesDemos.invoice');
  const format = useFormatter();

  return (
    <table className="w-full text-left text-[0.625rem] @md:text-xs">
      <thead className="text-neutral-500">
        <tr className="border-b border-neutral-200">
          <th scope="col" className="py-2 font-medium">
            {t('table.concept')}
          </th>

          <th scope="col" className="px-2 py-2 text-center font-medium">
            {t('table.quantity')}
          </th>

          <th scope="col" className="py-2 text-right font-medium">
            {t('table.amount')}
          </th>
        </tr>
      </thead>

      <tbody className="text-neutral-700">
        {invoiceRows.map(({ id, quantity, unitPrice }) => (
          <tr key={id} className="border-b border-neutral-200">
            <td className="py-3">{t(`rows.${id}`)}</td>

            <td className="px-2 py-3 text-center">{quantity}</td>

            <td className="py-3 text-right whitespace-nowrap tabular-nums">
              {format.number(quantity * unitPrice, currencyOptions)}
            </td>
          </tr>
        ))}
      </tbody>

      <tfoot>
        <tr className="font-semibold text-neutral-950">
          <td className="pt-3" colSpan={2}>
            {t('table.total')}
          </td>

          <td className="pt-3 text-right whitespace-nowrap tabular-nums">
            {format.number(invoiceTotal, currencyOptions)}
          </td>
        </tr>
      </tfoot>
    </table>
  );
};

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

export const BeforePreview = () => {
  const t = useTranslations('ServicesDemos.invoice');
  const format = useFormatter();

  const formattedTotal = format.number(invoiceTotal, currencyOptions);

  return (
    <InvoiceShell>
      <InvoiceBreadcrumb />

      <div className="mt-4 flex flex-wrap items-center gap-2">
        <h4 className="font-display text-xl font-bold tracking-tight text-neutral-950">
          {t('title')}
        </h4>

        <InvoiceStatus />
      </div>

      <div className="mt-3 grid gap-1 text-xs text-neutral-600">
        <span>{t('client')}</span>
        <span>{t('issued')}</span>
        <span>{t('due')}</span>
      </div>

      <div className="my-5 flex flex-wrap gap-1.5">
        {actions.map((action) => (
          <span
            key={action}
            className="rounded-md border border-neutral-300 bg-neutral-50 px-2.5 py-2 text-[0.625rem] font-medium text-neutral-700"
          >
            {t(`actions.${action}`)}
          </span>
        ))}
      </div>

      <div className="rounded-lg border border-neutral-200 bg-neutral-50 p-3 @md:p-4">
        <InvoiceItems />
      </div>

      <div className="mt-4 grid gap-2 text-xs text-neutral-600">
        <div className="flex justify-between">
          <span>{t('invoiceAmount')}</span>
          <span>{formattedTotal}</span>
        </div>

        <div className="flex justify-between">
          <span>{t('paymentsReceived')}</span>
          <span>{format.number(0, currencyOptions)}</span>
        </div>

        <div className="flex justify-between border-t border-neutral-300 pt-2 font-semibold text-neutral-950">
          <span>{t('pendingBalance')}</span>
          <span>{formattedTotal}</span>
        </div>
      </div>
    </InvoiceShell>
  );
};

const PaymentActivity = ({ paid }: { paid: boolean }) => {
  const t = useTranslations('ServicesDemos.invoice');

  return (
    <div className="rounded-xl border border-neutral-200 bg-neutral-50 p-3 @md:p-4">
      <p className="mb-3 text-xs font-semibold text-neutral-900">
        {t('activity')}
      </p>

      <div className="grid gap-3">
        <div className="flex items-center gap-2.5">
          <span className="grid size-7 shrink-0 place-items-center rounded-full bg-neutral-200 text-neutral-700">
            <IconMail aria-hidden="true" stroke={1.5} className="size-3.5" />
          </span>

          <div className="min-w-0 flex-1">
            <p className="text-[0.625rem] font-medium text-neutral-900">
              {t('invoiceSent')}
            </p>

            <p className="text-[0.55rem] text-neutral-500">
              {t('activityDate')}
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
              pending={t('waitingPayment')}
              complete={t('paymentRegistered')}
              className="text-[0.625rem] font-medium text-neutral-900"
            />

            <PaymentText
              paid={paid}
              pending={t('noMovements')}
              complete={t('nowPaid')}
              className="text-[0.55rem] text-neutral-500"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

interface AfterPreviewProps {
  paid: boolean;
  onPay: () => void;
}

export const AfterPreview = ({ paid, onPay }: AfterPreviewProps) => {
  const t = useTranslations('ServicesDemos.invoice');
  const format = useFormatter();

  return (
    <InvoiceShell>
      <InvoiceBreadcrumb />

      <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
        <div className="grid gap-1">
          <h4 className="font-display text-xl font-bold tracking-tight text-neutral-950 @md:text-2xl">
            {t('title')}
          </h4>

          <p className="text-xs text-neutral-500">{t('clientDue')}</p>
        </div>

        <InvoiceStatus paid={paid} />
      </div>

      <div className="mt-4 grid gap-3 @3xl:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
        <div className="order-2 grid content-start gap-3 @3xl:order-1">
          <div className="rounded-xl border border-neutral-200 bg-neutral-50 p-3 @md:p-4">
            <p className="mb-2 text-xs font-semibold text-neutral-900">
              {t('detail')}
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
              {t('paymentStatus')}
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
            pending={t('alreadyPaid')}
            complete={t('allUpToDate')}
            className="mt-4 font-display text-lg leading-tight font-bold tracking-tight text-neutral-950 @md:text-2xl"
          />

          <PaymentText
            paid={paid}
            pending={t('registerIncome')}
            complete={t('paidDescription')}
            className="mt-2 text-xs leading-relaxed text-neutral-600"
          />

          <div className="my-5 grid gap-1 border-y border-neutral-200 py-4">
            <span className="text-xs text-neutral-500">
              {t('pendingBalance')}
            </span>

            <PaymentText
              paid={paid}
              pending={format.number(invoiceTotal, currencyOptions)}
              complete={format.number(0, currencyOptions)}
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
            {paid ? t('paidButton') : t('registerPaymentButton')}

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
};
