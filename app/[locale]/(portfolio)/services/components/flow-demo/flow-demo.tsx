'use client';

import {
  IconAlertTriangle,
  IconArrowRight,
  IconBan,
  IconCheck,
  IconChecklist,
  IconCopy,
  IconDatabase,
  IconMail,
  IconMessageCircle,
  IconRepeat,
  IconTable,
} from '@tabler/icons-react';
import { useTranslations } from 'next-intl';
import { useEffect, useId, useState } from 'react';

import { Button } from '@/components/ui/button';
import { Switch } from '@/components/ui/switch';
import { cn } from '@/lib/utils';

import { DemoStage } from '../demo-stage';
import styles from './flow.module.css';

type Scenario = 'valid' | 'missing';
type Phase = 'idle' | 'receiving' | 'validating' | 'routing' | 'done';
type NodeStatus = 'idle' | 'active' | 'complete' | 'warning' | 'blocked';

const manualSteps = [
  {
    id: '01',
    Icon: IconCopy,
    key: 'copy',
  },
  {
    id: '02',
    Icon: IconChecklist,
    key: 'check',
  },
  {
    id: '03',
    Icon: IconTable,
    key: 'register',
  },
] as const;

const nodes = [
  {
    id: 'input',
    Icon: IconMail,
  },
  {
    id: 'validate',
    Icon: IconChecklist,
  },
  {
    id: 'destination',
    Icon: IconDatabase,
  },
  {
    id: 'human',
    Icon: IconMessageCircle,
  },
] as const;

const connections = [
  {
    id: 'intake',
    path: 'M16.7 25H50',
  },
  {
    id: 'success',
    path: 'M50 25H83.3',
  },
  {
    id: 'review',
    path: 'M50 25V75',
  },
] as const;

const transitions = {
  receiving: {
    next: 'validating',
    duration: 450,
  },
  validating: {
    next: 'routing',
    duration: 900,
  },
  routing: {
    next: 'done',
    duration: 900,
  },
} as const;

const noteIds = [
  'manual',
  'idle',
  'receiving',
  'validating',
  'saving',
  'requesting',
  'saved',
  'missing',
] as const;

const badges = [
  { id: 'manual', className: undefined },
  { id: 'idle', className: undefined },
  { id: 'running', className: 'text-primary' },
  { id: 'saved', className: 'text-primary' },
  { id: 'missing', className: styles.warningText },
] as const;

type NodeId = (typeof nodes)[number]['id'];
type ConnectionId = (typeof connections)[number]['id'];
type NoteId = (typeof noteIds)[number];
type BadgeId = (typeof badges)[number]['id'];

const getNodeStatus = (
  id: NodeId,
  phase: Phase,
  scenario: Scenario,
): NodeStatus => {
  if (phase === 'idle') return 'idle';

  if (id === 'input') {
    return phase === 'receiving' ? 'active' : 'complete';
  }

  if (id === 'validate') {
    if (phase === 'receiving') return 'idle';
    if (phase === 'validating') return 'active';

    return scenario === 'missing' ? 'warning' : 'complete';
  }

  if (phase !== 'routing' && phase !== 'done') {
    return 'idle';
  }

  if (id === 'destination') {
    if (scenario === 'missing') return 'blocked';

    return phase === 'done' ? 'complete' : 'idle';
  }

  return scenario === 'missing' && phase === 'done' ? 'warning' : 'idle';
};

const getConnectionStatus = (
  id: ConnectionId,
  phase: Phase,
  scenario: Scenario,
) => {
  if (id === 'intake') {
    if (phase === 'validating') return 'traveling';

    return phase === 'routing' || phase === 'done' ? 'complete' : 'idle';
  }

  if (phase !== 'routing' && phase !== 'done') {
    return 'idle';
  }

  const selected = scenario === 'valid' ? id === 'success' : id === 'review';

  if (!selected) return 'blocked';

  return phase === 'routing' ? 'traveling' : 'complete';
};

const NodeIndicator = ({ status }: { status: NodeStatus }) => (
  <span className={styles.signal} aria-hidden="true">
    {status === 'complete' ? (
      <IconCheck stroke={2} className="size-3" />
    ) : status === 'warning' ? (
      <IconAlertTriangle stroke={1.5} className="size-3" />
    ) : status === 'blocked' ? (
      <IconBan stroke={1.5} className="size-3" />
    ) : (
      <span className="block size-1.5 rounded-full bg-current" />
    )}
  </span>
);

const ManualPreview = () => {
  const t = useTranslations('ServicesDemos.flow');

  return (
    <div className="flex flex-1 flex-col justify-center gap-3 p-3 @md:p-5">
      <p className="font-mono text-[0.625rem] tracking-wide text-fg-muted uppercase">
        {t('manualTitle')}
      </p>

      <ol className="grid gap-2">
        {manualSteps.map(({ id, Icon, key }) => (
          <li
            key={id}
            className="flex items-center gap-3 rounded-lg border border-border bg-card p-3"
          >
            <span className="grid size-8 shrink-0 place-items-center rounded-md border border-border bg-background">
              <Icon
                aria-hidden="true"
                stroke={1.5}
                className="size-4 text-fg-secondary"
              />
            </span>

            <div className="grid min-w-0 flex-1 gap-0.5">
              <span className="font-mono text-[0.625rem] text-fg-muted">
                {t('step', { id })}
              </span>

              <strong className="text-xs font-medium text-foreground">
                {t(`manualSteps.${key}`)}
              </strong>
            </div>

            <IconRepeat
              aria-hidden="true"
              stroke={1.5}
              className="size-4 shrink-0 text-fg-muted"
            />
          </li>
        ))}
      </ol>

      <div className="flex items-start gap-2 text-xs leading-relaxed text-fg-secondary">
        <IconAlertTriangle
          aria-hidden="true"
          stroke={1.5}
          className={cn('mt-0.5 size-4 shrink-0', styles.warningText)}
        />

        <span>{t('warning')}</span>
      </div>
    </div>
  );
};

const FlowPreview = ({
  phase,
  scenario,
}: {
  phase: Phase;
  scenario: Scenario;
}) => {
  const t = useTranslations('ServicesDemos.flow');

  return (
    <>
      <p className="sr-only">{t('description')}</p>

      <div
        className="relative isolate grid min-h-56 flex-1 grid-cols-3 grid-rows-2 gap-x-3 gap-y-5 p-3 @md:gap-x-5 @md:p-5"
        aria-hidden="true"
      >
        <svg
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-10 size-full"
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
        >
          {connections.map(({ id, path }) => (
            <g
              key={id}
              className={styles.connection}
              data-tone={id === 'review' ? 'warning' : 'primary'}
              data-status={getConnectionStatus(id, phase, scenario)}
            >
              <path className={styles.wire} d={path} />

              <path className={styles.packet} d={path} pathLength={100} />
            </g>
          ))}
        </svg>

        {nodes.map(({ id, Icon }) => {
          const status = getNodeStatus(id, phase, scenario);

          return (
            <div
              key={id}
              data-node={id}
              data-status={status}
              className={cn(
                'relative z-20 grid min-w-0 content-center gap-1 self-center rounded-lg border border-border bg-card p-2 @md:p-3',
                styles.node,
                id === 'human' && 'col-start-2 row-start-2 border-dashed',
              )}
            >
              <div className="flex items-center justify-between gap-1.5">
                <Icon
                  stroke={1.5}
                  className={cn(
                    'size-4 shrink-0 text-fg-muted',
                    styles.nodeIcon,
                  )}
                />

                <NodeIndicator status={status} />
              </div>

              <small className="font-mono text-[0.55rem] leading-tight tracking-wide text-fg-muted uppercase">
                {t(`nodes.${id}Label`)}
              </small>

              <strong className="font-display text-xs leading-tight font-semibold tracking-tight @md:text-sm">
                {t(`nodes.${id}Title`)}
              </strong>

              <span className="hidden text-[0.625rem] leading-tight text-fg-secondary @sm:block">
                {t(`nodes.${id}Description`)}
              </span>
            </div>
          );
        })}
      </div>
    </>
  );
};

export const FlowDemo = () => {
  const t = useTranslations('ServicesDemos.flow');

  const [automated, setAutomated] = useState(true);
  const [scenario, setScenario] = useState<Scenario>('valid');
  const [phase, setPhase] = useState<Phase>('idle');

  const switchLabelId = useId();

  const running = phase !== 'idle' && phase !== 'done';

  const noteId: NoteId = !automated
    ? 'manual'
    : phase === 'done'
      ? scenario === 'valid'
        ? 'saved'
        : 'missing'
      : phase === 'routing'
        ? scenario === 'valid'
          ? 'saving'
          : 'requesting'
        : phase;

  const badgeId: BadgeId = !automated
    ? 'manual'
    : running
      ? 'running'
      : phase === 'done'
        ? scenario === 'valid'
          ? 'saved'
          : 'missing'
        : 'idle';

  useEffect(() => {
    if (phase === 'idle' || phase === 'done') return;

    const { next, duration } = transitions[phase];

    const timer = window.setTimeout(() => {
      setPhase(next);
    }, duration);

    return () => window.clearTimeout(timer);
  }, [phase]);

  const runSimulation = (nextScenario: Scenario) => {
    const reducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches;

    setScenario(nextScenario);
    setPhase(reducedMotion ? 'done' : 'receiving');
  };

  return (
    <DemoStage
      label={t('stageLabel')}
      controls={
        <div className="flex min-h-11 items-center gap-2.5">
          <span id={switchLabelId} className="text-xs text-fg-secondary">
            {t('automate')}
          </span>

          <Switch
            size="sm"
            checked={automated}
            aria-labelledby={switchLabelId}
            onCheckedChange={(checked) => {
              setAutomated(checked);
              setPhase('idle');
            }}
          />
        </div>
      }
      note={noteIds.map((id) => (
        <span
          key={id}
          className={styles.swap}
          data-visible={noteId === id}
          aria-hidden={noteId !== id}
        >
          {t(`notes.${id}`)}
        </span>
      ))}
      status={badges.map(({ id, className }) => (
        <span
          key={id}
          className={cn(styles.swap, className)}
          data-visible={badgeId === id}
          aria-hidden={badgeId !== id}
        >
          {t(`badges.${id}`)}
        </span>
      ))}
    >
      <p className="sr-only" role="status" aria-atomic="true">
        {t(`notes.${noteId}`)}
      </p>

      <div
        className={cn(
          'relative isolate grid min-h-72 flex-1 @md:min-h-80',
          styles.canvas,
        )}
      >
        <div
          className={cn(
            'col-start-1 row-start-1 flex min-w-0 flex-col',
            styles.preview,
          )}
          data-visible={!automated}
          aria-hidden={automated}
          inert={automated}
        >
          <ManualPreview />
        </div>

        <div
          className={cn(
            'col-start-1 row-start-1 flex min-w-0 flex-col',
            styles.preview,
          )}
          data-visible={automated}
          aria-hidden={!automated}
          inert={!automated}
        >
          <FlowPreview phase={phase} scenario={scenario} />

          <div className="flex flex-wrap items-center justify-center gap-2 px-3 pb-4 @md:px-5">
            <Button
              type="button"
              size="sm"
              radius="full"
              className="min-h-11"
              disabled={running}
              onClick={() => runSimulation('valid')}
            >
              {t('runValid')}

              <IconArrowRight
                aria-hidden="true"
                stroke={1.5}
                className="size-3.5"
              />
            </Button>

            <Button
              type="button"
              variant="outline"
              size="sm"
              radius="full"
              className="min-h-11"
              disabled={running}
              onClick={() => runSimulation('missing')}
            >
              {t('runMissing')}
            </Button>
          </div>
        </div>
      </div>
    </DemoStage>
  );
};
