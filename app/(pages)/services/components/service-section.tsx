import type { ReactNode } from 'react';

interface ServiceSectionProps {
  id: string;
  number: string;
  spineLabel: string;
  name: string;
  title: string;
  description: string;
  fromScratch: string;
  existing: string;
  children: ReactNode;
}

export const ServiceSection = ({
  id,
  number,
  spineLabel,
  name,
  title,
  description,
  fromScratch,
  existing,
  children,
}: ServiceSectionProps) => (
  <section
    id={id}
    aria-labelledby={`${id}-title`}
    className="relative grid scroll-mt-4 grid-cols-1 gap-3.5 border-t border-border py-14 sm:grid-cols-[4.5rem_minmax(0,1fr)] sm:gap-6 sm:py-20"
  >
    <div
      className="flex items-baseline gap-2.5 self-start pt-0.5 sm:sticky sm:top-6 sm:flex-col sm:items-center sm:gap-3"
      aria-hidden="true"
    >
      <span className="font-display text-4xl leading-none font-semibold tracking-tighter text-primary">
        {number}
      </span>

      <span className="font-mono text-xs tracking-widest text-fg-muted uppercase sm:rotate-180 sm:[writing-mode:vertical-rl]">
        {spineLabel}
      </span>
    </div>

    <div className="min-w-0">
      <p className="mb-2 font-mono text-xs tracking-widest text-primary uppercase">
        {name}
      </p>

      <h2
        id={`${id}-title`}
        className="font-display text-[clamp(1.85rem,5vw,2.75rem)] leading-[0.99] font-bold tracking-[-0.055em] text-balance sm:max-w-[15ch]"
      >
        {title}
      </h2>

      <p className="mt-4 max-w-[54ch] leading-relaxed text-fg-secondary">
        {description}
      </p>

      <ul className="mt-6 grid list-none gap-2 p-0">
        {[
          { id: 'new', label: 'Desde cero', description: fromScratch },
          {
            id: 'existing',
            label: 'Con algo en marcha',
            description: existing,
          },
        ].map(({ id, label, description }) => (
          <li
            key={id}
            className="grid grid-cols-1 gap-0.5 border-t border-border pt-2 text-sm leading-relaxed text-fg-secondary sm:grid-cols-[8.5rem_minmax(0,1fr)] sm:gap-3"
          >
            <span className="font-mono text-xs tracking-wide text-foreground uppercase">
              {label}
            </span>

            {description}
          </li>
        ))}
      </ul>

      {children}
    </div>
  </section>
);
