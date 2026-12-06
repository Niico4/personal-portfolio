import { cn } from '@/lib/utils';

import { FlowDemo } from '../components/flow-demo/flow-demo';
import { InterfaceDemo } from '../components/interface-demo/interface-demo';
import { SoftwareDemo } from '../components/software-demo/software-demo';

const services = [
  {
    id: 'interfaces',
    title: 'Diseño y desarrollo web',
    description:
      'Interfaces y sitios web pensados para las personas que los utilizan.',
    Demo: InterfaceDemo,
    fullWidth: true,
  },
  {
    id: 'software',
    title: 'Software a medida',
    description:
      'Aplicaciones que se adaptan a tus procesos y mantienen tu información organizada.',
    Demo: SoftwareDemo,
    fullWidth: false,
  },
  {
    id: 'automatizacion',
    title: 'Automatización e integración',
    description:
      'Conecto tus herramientas para reducir tareas manuales y evitar duplicar información.',
    Demo: FlowDemo,
    fullWidth: false,
  },
] as const;

export const ServicesBentoSection = () => (
  <section
    className="mt-12 pb-14 sm:mt-16 sm:pb-20"
    aria-labelledby="services-title"
  >
    <header className="mb-6 max-w-2xl sm:mb-8">
      <p className="font-mono text-xs tracking-widest text-primary uppercase">
        Servicios
      </p>

      <h2
        id="services-title"
        className="mt-3 font-display text-3xl leading-none font-bold tracking-tighter text-balance sm:text-4xl"
      >
        En qué puedo ayudarte.
      </h2>

      <p className="mt-3 max-w-[58ch] text-sm leading-relaxed text-fg-secondary sm:text-base">
        Tres formas de resolver problemas reales, con ejemplos que puedes
        explorar y probar.
      </p>
    </header>

    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
      {services.map(({ id, title, description, Demo, fullWidth }) => (
        <article
          key={id}
          id={id}
          aria-labelledby={`${id}-title`}
          className={cn(
            '@container flex min-w-0 scroll-mt-4 flex-col overflow-hidden rounded-2xl border border-border bg-linear-to-b from-card to-background',
            fullWidth && 'sm:col-span-2',
          )}
        >
          <div className="px-5 pt-5 pb-5">
            <h3
              id={`${id}-title`}
              className="font-display text-xl leading-tight font-semibold tracking-tight"
            >
              {title}
            </h3>

            <p className="mt-2 max-w-[52ch] text-sm leading-relaxed text-fg-secondary">
              {description}
            </p>
          </div>

          <Demo />
        </article>
      ))}
    </div>
  </section>
);
