import {
  IconArrowRight,
  IconCheck,
  IconCircleCheck,
  IconMessageCircle,
  IconPackage,
} from '@tabler/icons-react';
import type { ReactNode } from 'react';

import { Badge } from '@/components/ui/badge';

const ProcessArtifact = ({ children }: { children: ReactNode }) => (
  <div className="flex min-h-48 items-center justify-center rounded-xl border border-border bg-linear-to-b from-card to-background p-3">
    <div className="w-full min-w-0 motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:-translate-y-1">
      {children}
    </div>
  </div>
);

const BriefArtifact = () => (
  <div className="-rotate-2 rounded-lg bg-neutral-100 p-3 text-neutral-950 shadow-lg">
    <div className="flex items-center gap-2">
      <IconMessageCircle stroke={1.5} className="size-4 text-neutral-700" />

      <span className="font-mono text-[0.625rem] tracking-wide text-neutral-700 uppercase">
        Necesidad
      </span>
    </div>

    <p className="mt-3 text-xs leading-relaxed font-medium">
      «Algunos pedidos se pierden entre el correo y la hoja».
    </p>

    <div className="mt-3 border-t border-neutral-300 pt-2">
      <span className="text-[0.625rem] text-neutral-600">Objetivo</span>

      <p className="mt-1 text-xs font-medium text-neutral-950">
        Gestionarlos desde un solo lugar.
      </p>
    </div>
  </div>
);

const DesignArtifact = () => (
  <div className="grid gap-2 rounded-lg border border-border bg-card p-3">
    <p className="font-display text-sm font-semibold text-foreground">
      Nuevo pedido
    </p>

    <div className="grid gap-1 rounded-md border border-dashed border-border bg-background p-2">
      <span className="text-[0.625rem] text-fg-muted">Cliente</span>
      <div className="h-1.5 w-3/5 rounded-full bg-muted" />
    </div>

    <div className="grid gap-1 rounded-md border border-dashed border-border bg-background p-2">
      <span className="text-[0.625rem] text-fg-muted">Dirección</span>

      <div className="h-1.5 w-4/5 rounded-full bg-muted" />
    </div>

    <div className="flex items-center justify-between gap-2 rounded-md border border-primary/30 bg-primary/10 px-2 py-2 text-[0.625rem] text-primary">
      Confirmar pedido
      <IconArrowRight stroke={1.5} className="size-3" />
    </div>
  </div>
);

const BuildArtifact = () => (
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
        Validado
      </Badge>
    </div>

    <div>
      <p className="font-display text-lg font-semibold tracking-tight">
        2 × Café
      </p>

      <p className="mt-1 text-xs text-fg-secondary">Marta R. · Domicilio</p>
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

      <p className="text-xs text-fg-secondary">En preparación</p>
    </div>
  </div>
);

const deliveryItems = [
  'Revisado contigo',
  'Documentación incluida',
  'En funcionamiento',
] as const;

const DeliveryArtifact = () => (
  <div className="rotate-2 rounded-lg bg-neutral-100 p-3 text-neutral-950 shadow-lg">
    <IconCircleCheck stroke={1.5} className="size-7 text-emerald-700" />

    <p className="mt-2 font-display text-base font-semibold tracking-tight">
      Listo para usar.
    </p>

    <ul className="mt-3 grid gap-2 border-t border-neutral-300 pt-3">
      {deliveryItems.map((item) => (
        <li
          key={item}
          className="flex items-center gap-1.5 text-[0.625rem] text-neutral-700"
        >
          <IconCheck
            stroke={2}
            className="size-3.5 shrink-0 text-emerald-700"
          />

          {item}
        </li>
      ))}
    </ul>
  </div>
);

const steps = [
  {
    id: 'understand',
    phase: 'Entender',
    title: 'Entender qué necesitas.',
    description:
      'Identificamos qué problema quieres resolver, dónde se pierde tiempo y qué debería cambiar.',
    Artifact: BriefArtifact,
  },
  {
    id: 'design',
    phase: 'Diseñar',
    title: 'Diseñar el recorrido.',
    description:
      'Te muestro cómo se verá y cómo se utilizará antes de empezar a construirlo.',
    Artifact: DesignArtifact,
  },
  {
    id: 'build',
    phase: 'Construir',
    title: 'Construir y revisar.',
    description:
      'Desarrollo por partes, compartiendo avances que puedes revisar y probar.',
    Artifact: BuildArtifact,
  },
  {
    id: 'deliver',
    phase: 'Entregar',
    title: 'Dejarlo funcionando.',
    description:
      'Revisamos el resultado y te entrego lo necesario para utilizarlo y mantenerlo.',
    Artifact: DeliveryArtifact,
  },
] as const;

export const WorkProcessSection = () => (
  <section
    className="@container border-t border-border py-14 sm:py-20"
    aria-labelledby="process-title"
  >
    <div className="max-w-152">
      <p className="mb-3 font-mono text-xs tracking-widest text-primary uppercase">
        Cómo trabajo
      </p>

      <h2
        id="process-title"
        className="font-display text-[clamp(1.85rem,5vw,2.75rem)] leading-none font-bold tracking-tighter text-balance"
      >
        De una necesidad a algo que funciona.
      </h2>

      <p className="mt-4 leading-relaxed text-fg-secondary">
        No empiezo por la tecnología. Primero entendemos qué quieres mejorar y,
        a partir de ahí, construimos la solución.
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
