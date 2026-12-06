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
    label: 'Copiar los datos del correo',
  },
  {
    id: '02',
    Icon: IconChecklist,
    label: 'Comprobar la información',
  },
  {
    id: '03',
    Icon: IconTable,
    label: 'Registrar el pedido',
  },
] as const;

const nodes = [
  {
    id: 'input',
    Icon: IconMail,
    label: 'Entrada',
    title: 'Solicitud',
    description: 'Desde el correo',
  },
  {
    id: 'validate',
    Icon: IconChecklist,
    label: 'Validación',
    title: 'Revisar datos',
    description: 'Dirección de entrega',
  },
  {
    id: 'destination',
    Icon: IconDatabase,
    label: 'Destino',
    title: 'Registrar pedido',
    description: 'En el sistema',
  },
  {
    id: 'human',
    Icon: IconMessageCircle,
    label: 'Excepción',
    title: 'Pedir el dato',
    description: 'Avisar a quien lo envió',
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

const notes = {
  manual: 'Cada solicitud obliga a repetir los mismos pasos.',
  idle: 'Prueba qué sucede cuando llega un pedido.',
  receiving: 'La solicitud acaba de llegar desde el correo.',
  validating: 'Comprobando que la información esté completa.',
  saving: 'Todo está correcto. Registrando el pedido.',
  requesting: 'Falta la dirección. Solicitando una corrección.',
  saved: 'Pedido registrado sin copiar ni introducir datos manualmente.',
  missing: 'El pedido no se registra hasta completar la información.',
} as const;

const badges = [
  {
    id: 'manual',
    label: '3 pasos manuales',
  },
  {
    id: 'idle',
    label: 'Flujo listo',
  },
  {
    id: 'running',
    label: 'Procesando',
    className: 'text-primary',
  },
  {
    id: 'saved',
    label: 'Registrado',
    className: 'text-primary',
  },
  {
    id: 'missing',
    label: 'Falta un dato',
    className: styles.warningText,
  },
] as const;

type NodeId = (typeof nodes)[number]['id'];
type ConnectionId = (typeof connections)[number]['id'];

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

const ManualPreview = () => (
  <div className="flex flex-1 flex-col justify-center gap-3 p-3 @md:p-5">
    <p className="font-mono text-[0.625rem] tracking-wide text-fg-muted uppercase">
      3 tareas por cada pedido
    </p>

    <ol className="grid gap-2">
      {manualSteps.map(({ id, Icon, label }) => (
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
              PASO {id}
            </span>

            <strong className="text-xs font-medium text-foreground">
              {label}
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

      <span>Si falta la dirección, toca volver al correo y pedirla.</span>
    </div>
  </div>
);

const FlowPreview = ({
  phase,
  scenario,
}: {
  phase: Phase;
  scenario: Scenario;
}) => (
  <>
    <p className="sr-only">
      El flujo recibe una solicitud y comprueba la dirección de entrega. Si es
      correcta, registra el pedido. Si falta, solicita el dato.
    </p>

    <div
      className="relative isolate grid min-h-56 flex-1 grid-cols-3 grid-rows-2 gap-x-3 gap-y-5 p-3 @md:gap-x-5 @md:p-5"
      aria-hidden="true"
    >
      {/** biome-ignore lint/a11y/noSvgWithoutTitle: because yes */}
      <svg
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

      {nodes.map(({ id, Icon, label, title, description }) => {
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
                className={cn('size-4 shrink-0 text-fg-muted', styles.nodeIcon)}
              />

              <NodeIndicator status={status} />
            </div>

            <small className="font-mono text-[0.55rem] leading-tight tracking-wide text-fg-muted uppercase">
              {label}
            </small>

            <strong className="font-display text-xs leading-tight font-semibold tracking-tight @md:text-sm">
              {title}
            </strong>

            <span className="hidden text-[0.625rem] leading-tight text-fg-secondary @sm:block">
              {description}
            </span>
          </div>
        );
      })}
    </div>
  </>
);

export const FlowDemo = () => {
  const [automated, setAutomated] = useState(true);
  const [scenario, setScenario] = useState<Scenario>('valid');
  const [phase, setPhase] = useState<Phase>('idle');

  const switchLabelId = useId();

  const running = phase !== 'idle' && phase !== 'done';

  const noteId = !automated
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

  const badgeId = !automated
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
      label="Gestión de pedidos"
      controls={
        <div className="flex min-h-11 items-center gap-2.5">
          <span id={switchLabelId} className="text-xs text-fg-secondary">
            Automatizar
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
      note={Object.entries(notes).map(([id, note]) => (
        <span
          key={id}
          className={styles.swap}
          data-visible={noteId === id}
          aria-hidden={noteId !== id}
        >
          {note}
        </span>
      ))}
      status={badges.map((badge) => (
        <span
          key={badge.id}
          className={cn(styles.swap, 'className' in badge && badge.className)}
          data-visible={badgeId === badge.id}
          aria-hidden={badgeId !== badge.id}
        >
          {badge.label}
        </span>
      ))}
    >
      <p className="sr-only" role="status" aria-atomic="true">
        {notes[noteId]}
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
              Probar pedido completo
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
              Solicitar dirección
            </Button>
          </div>
        </div>
      </div>
    </DemoStage>
  );
};
