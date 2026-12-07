import {
  IconArrowRight,
  IconCheck,
  IconCircleCheck,
  IconMessageCircle,
  IconPackage,
} from '@tabler/icons-react';
import { useTranslations } from 'next-intl';
import { getTranslations } from 'next-intl/server';
import type { ReactNode } from 'react';

import { Badge } from '@/components/ui/badge';

const ProcessArtifact = ({ children }: { children: ReactNode }) => (
  <div className="flex min-h-48 items-center justify-center rounded-xl border border-border bg-linear-to-b from-card to-background p-3">
    <div className="w-full min-w-0 motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:-translate-y-1">
      {children}
    </div>
  </div>
);

const BriefArtifact = () => {
  const t = useTranslations('ServicesDemos.processArtifacts');

  return (
    <div className="-rotate-2 rounded-lg bg-neutral-100 p-3 text-neutral-950 shadow-lg">
      <div className="flex items-center gap-2">
        <IconMessageCircle stroke={1.5} className="size-4 text-neutral-700" />

        <span className="font-mono text-[0.625rem] tracking-wide text-neutral-700 uppercase">
          {t('need')}
        </span>
      </div>

      <p className="mt-3 text-xs leading-relaxed font-medium">
        {t('needQuote')}
      </p>

      <div className="mt-3 border-t border-neutral-300 pt-2">
        <span className="text-[0.625rem] text-neutral-600">{t('goal')}</span>

        <p className="mt-1 text-xs font-medium text-neutral-950">
          {t('goalDescription')}
        </p>
      </div>
    </div>
  );
};

const DesignArtifact = () => {
  const t = useTranslations('ServicesDemos.processArtifacts');

  return (
    <div className="grid gap-2 rounded-lg border border-border bg-card p-3">
      <p className="font-display text-sm font-semibold text-foreground">
        {t('newOrder')}
      </p>

      <div className="grid gap-1 rounded-md border border-dashed border-border bg-background p-2">
        <span className="text-[0.625rem] text-fg-muted">{t('client')}</span>

        <div className="h-1.5 w-3/5 rounded-full bg-muted" />
      </div>

      <div className="grid gap-1 rounded-md border border-dashed border-border bg-background p-2">
        <span className="text-[0.625rem] text-fg-muted">{t('address')}</span>

        <div className="h-1.5 w-4/5 rounded-full bg-muted" />
      </div>

      <div className="flex items-center justify-between gap-2 rounded-md border border-primary/30 bg-primary/10 px-2 py-2 text-[0.625rem] text-primary">
        {t('confirmOrder')}

        <IconArrowRight stroke={1.5} className="size-3" />
      </div>
    </div>
  );
};

const BuildArtifact = () => {
  const t = useTranslations('ServicesDemos.processArtifacts');

  return (
    <div className="grid gap-3 rounded-lg border border-primary/25 bg-card p-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="flex items-center gap-1.5 font-mono text-[0.625rem] text-fg-muted">
          <IconPackage stroke={1.5} className="size-4 text-primary" />
          #048
        </span>

        <Badge
          variant="outline"
          className="border-primary/25 bg-primary/10 text-primary"
        >
          {t('validated')}
        </Badge>
      </div>

      <div>
        <p className="font-display text-lg font-semibold tracking-tight">
          {t('orderItem')}
        </p>

        <p className="mt-1 text-xs text-fg-secondary">{t('customer')}</p>
      </div>

      <div className="grid gap-2 border-t border-border pt-3">
        <div className="flex items-center" aria-hidden="true">
          <IconCircleCheck
            stroke={1.5}
            className="size-4 shrink-0 text-primary"
          />

          <span className="h-px flex-1 bg-primary/60" />

          <IconCircleCheck
            stroke={1.5}
            className="size-4 shrink-0 text-primary"
          />

          <span className="h-px flex-1 bg-border" />

          <span className="size-3 shrink-0 rounded-full border border-primary" />
        </div>

        <p className="text-xs text-fg-secondary">{t('preparing')}</p>
      </div>
    </div>
  );
};

const deliveryItems = ['reviewed', 'documented', 'working'] as const;

const DeliveryArtifact = () => {
  const t = useTranslations('ServicesDemos.processArtifacts');

  return (
    <div className="rotate-2 rounded-lg bg-neutral-100 p-3 text-neutral-950 shadow-lg">
      <IconCircleCheck stroke={1.5} className="size-7 text-emerald-700" />

      <p className="mt-2 font-display text-base font-semibold tracking-tight">
        {t('ready')}
      </p>

      <ul className="mt-3 grid gap-2 border-t border-neutral-300 pt-3">
        {deliveryItems.map((id) => (
          <li
            key={id}
            className="flex items-center gap-1.5 text-[0.625rem] text-neutral-700"
          >
            <IconCheck
              stroke={2}
              className="size-3.5 shrink-0 text-emerald-700"
            />

            {t(id)}
          </li>
        ))}
      </ul>
    </div>
  );
};

export const WorkProcessSection = async () => {
  const t = await getTranslations('Services');

  const steps = [
    {
      id: 'understand',
      phase: t('processUnderstandPhase'),
      title: t('processUnderstandTitle'),
      description: t('processUnderstandDescription'),
      Artifact: BriefArtifact,
    },
    {
      id: 'design',
      phase: t('processDesignPhase'),
      title: t('processDesignTitle'),
      description: t('processDesignDescription'),
      Artifact: DesignArtifact,
    },
    {
      id: 'build',
      phase: t('processBuildPhase'),
      title: t('processBuildTitle'),
      description: t('processBuildDescription'),
      Artifact: BuildArtifact,
    },
    {
      id: 'deliver',
      phase: t('processDeliverPhase'),
      title: t('processDeliverTitle'),
      description: t('processDeliverDescription'),
      Artifact: DeliveryArtifact,
    },
  ] as const;

  return (
    <section
      className="@container border-t border-border py-14 sm:py-20"
      aria-labelledby="process-title"
    >
      <div className="max-w-152">
        <p className="mb-3 font-mono text-xs tracking-widest text-primary uppercase">
          {t('processEyebrow')}
        </p>

        <h2
          id="process-title"
          className="font-display text-[clamp(1.85rem,5vw,2.75rem)] leading-none font-bold tracking-tighter text-balance"
        >
          {t('processTitle')}
        </h2>

        <p className="mt-4 leading-relaxed text-fg-secondary">
          {t('processDescription')}
        </p>
      </div>

      <ol className="mt-10 grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-border bg-border @xl:grid-cols-2 @4xl:grid-cols-4">
        {steps.map(({ id, phase, title, description, Artifact }, index) => (
          <li
            key={id}
            className="group flex min-w-0 flex-col gap-4 bg-background p-4 @md:p-5"
          >
            <div className="flex items-center justify-between gap-2">
              <span className="font-mono text-xs tracking-wide text-primary uppercase">
                {String(index + 1).padStart(2, '0')} / {phase}
              </span>

              {index < steps.length - 1 ? (
                <IconArrowRight
                  aria-hidden="true"
                  stroke={1.5}
                  className="hidden size-4 text-fg-muted @4xl:block"
                />
              ) : (
                <IconCheck
                  aria-hidden="true"
                  stroke={1.5}
                  className="size-4 text-primary"
                />
              )}
            </div>

            <div aria-hidden="true">
              <ProcessArtifact>
                <Artifact />
              </ProcessArtifact>
            </div>

            <div>
              <h3 className="font-display text-base leading-tight font-semibold tracking-tight">
                {title}
              </h3>

              <p className="mt-2 text-sm leading-relaxed text-fg-secondary">
                {description}
              </p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
};
