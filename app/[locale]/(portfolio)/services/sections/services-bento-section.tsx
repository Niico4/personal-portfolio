import { getTranslations } from 'next-intl/server';

import { cn } from '@/lib/utils';

import { FlowDemo } from '../components/flow-demo/flow-demo';
import { InterfaceDemo } from '../components/interface-demo/interface-demo';
import { SoftwareDemo } from '../components/software-demo/software-demo';

export const ServicesBentoSection = async () => {
  const t = await getTranslations('Services');

  const services = [
    {
      id: 'interfaces',
      title: t('interfacesTitle'),
      description: t('interfacesDescription'),
      Demo: InterfaceDemo,
      fullWidth: true,
    },
    {
      id: 'software',
      title: t('softwareTitle'),
      description: t('softwareDescription'),
      Demo: SoftwareDemo,
      fullWidth: false,
    },
    {
      id: 'automatizacion',
      title: t('automationTitle'),
      description: t('automationDescription'),
      Demo: FlowDemo,
      fullWidth: false,
    },
  ] as const;

  return (
    <section
      className="mt-12 pb-14 sm:mt-16 sm:pb-20"
      aria-labelledby="services-title"
    >
      <header className="mb-6 max-w-2xl sm:mb-8">
        <p className="font-mono text-xs tracking-widest text-primary uppercase">
          {t('bentoEyebrow')}
        </p>

        <h2
          id="services-title"
          className="mt-3 font-display text-3xl leading-none font-bold tracking-tighter text-balance sm:text-4xl"
        >
          {t('bentoTitle')}
        </h2>

        <p className="mt-3 max-w-[58ch] text-sm leading-relaxed text-fg-secondary sm:text-base">
          {t('bentoDescription')}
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
};
