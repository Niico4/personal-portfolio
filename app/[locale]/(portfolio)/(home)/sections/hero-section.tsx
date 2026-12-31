import { getTranslations } from 'next-intl/server';

import { cn } from '@/lib/utils';
import type { ProfileType } from '@/sanity/lib/types/profile.type';

import { Header } from '../components/header/header';
import inspector from '../components/inspector/inspector.module.css';
import { InspectorTrigger } from '../components/inspector/inspector-trigger';
import { HeroIntro } from '../components/intro/hero-intro';
import intro from '../components/intro/hero-intro.module.css';
import { SocialContent } from '../components/social-content';

type HeroSectionProps = Pick<ProfileType, 'contact'>;

export const HeroSection = async ({ contact }: HeroSectionProps) => {
  const t = await getTranslations('Home');

  return (
    <section
      aria-labelledby="nombre"
      className={cn(
        'flex flex-col gap-(--hero-gap) pt-[clamp(2.4rem,6vw,4.5rem)] pb-[clamp(2.75rem,6vw,4rem)] [--hero-gap:1rem] md:[--hero-gap:1.5rem]',
        inspector.inspector,
        intro.hero,
      )}
    >
      <HeroIntro />

      <Header />

      <div className={cn('flex flex-col gap-(--hero-gap)', intro.description)}>
        <h1 className="text-xl tracking-[-0.018em] text-neutral-400 md:text-3xl md:text-balance">
          {t.rich('hero.introduction', {
            highlight: (chunks) => (
              <span className="text-neutral-300">{chunks}</span>
            ),
          })}
        </h1>

        <p className="text-base text-neutral-400 md:text-xl">
          {t.rich('hero.description', {
            pixel: (chunks) => <InspectorTrigger>{chunks}</InspectorTrigger>,
          })}
        </p>
      </div>

      <SocialContent contact={contact} />
    </section>
  );
};
