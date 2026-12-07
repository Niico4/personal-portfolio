import { IconArrowDownRight } from '@tabler/icons-react';
import { getTranslations } from 'next-intl/server';

import { buttonVariants } from '@/components/ui/button';

export const ServicesIntroSection = async () => {
  const t = await getTranslations('Services');

  return (
    <section
      className="max-w-170 pt-10 sm:pt-16"
      aria-labelledby="servicios-title"
    >
      <h1
        id="servicios-title"
        className="font-display text-[clamp(2.55rem,8vw,4.35rem)] leading-none font-bold tracking-tighter text-balance"
      >
        {t('introTitle')}
      </h1>

      <p className="mt-5 max-w-[52ch] text-base leading-relaxed text-fg-secondary sm:text-lg">
        {t('introDescription')}
      </p>

      <a
        href="#conversacion"
        className={buttonVariants({
          variant: 'outline',
          size: 'lg',
          radius: 'full',
          className: 'mt-6 min-h-11',
        })}
      >
        {t('introCta')}
        <IconArrowDownRight
          aria-hidden="true"
          stroke={1.5}
          className="size-4"
        />
      </a>
    </section>
  );
};
