import type { PortableTextComponents } from '@portabletext/react';
import { IconArrowUpRight } from '@tabler/icons-react';
import { getTranslations } from 'next-intl/server';

import { CopyButton } from '@/components/shared/copy-button';
import { RichTextContent } from '@/components/shared/rich-text-content';
import { buttonVariants } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import type { ProfileType } from '@/sanity/lib/types/profile.type';

import { Header } from '../components/header/header';
import inspector from '../components/inspector/inspector.module.css';
import { InspectorTrigger } from '../components/inspector/inspector-trigger';
import { HeroIntro } from '../components/intro/hero-intro';
import intro from '../components/intro/hero-intro.module.css';

type HeroSectionProps = Pick<
  ProfileType,
  'professionalTitle' | 'aboutMeDescription' | 'contact'
>;

const socialLinkClassName = buttonVariants({
  variant: 'ghost',
  size: 'sm',
  radius: 'full',
  className: 'max-sm:px-2',
});

const heroTextComponents = {
  block: {
    normal: ({ children }) => (
      <p className="first:text-[clamp(1.12rem,2.4vw,1.38rem)] first:leading-[1.45] first:tracking-[-0.02em] [&+p]:mt-[0.9rem] [&+p]:text-neutral-300">
        {children}
      </p>
    ),
  },

  marks: {
    underline: ({ children }) => (
      <InspectorTrigger>{children}</InspectorTrigger>
    ),
  },
} satisfies PortableTextComponents;

export const HeroSection = async ({
  professionalTitle,
  aboutMeDescription,
  contact,
}: HeroSectionProps) => {
  const [t, common] = await Promise.all([
    getTranslations('Home'),
    getTranslations('Common'),
  ]);

  const { email, githubUrl, linkedinUrl } = contact;

  const socialLinks = [
    {
      name: 'GitHub',
      platform: 'github',
      url: githubUrl,
    },
    {
      name: 'LinkedIn',
      platform: 'linkedin',
      url: linkedinUrl,
    },
  ];

  return (
    <section
      aria-labelledby="nombre"
      className={cn(
        'pt-[clamp(2.4rem,6vw,4.5rem)] pb-[clamp(2.75rem,6vw,4rem)]',
        inspector.inspector,
        intro.hero,
      )}
    >
      <HeroIntro />
      <Header professionalTitle={professionalTitle} />

      <RichTextContent
        value={aboutMeDescription}
        components={heroTextComponents}
        className={cn(
          'mb-5 max-w-[56ch] text-base leading-[1.65] text-pretty text-neutral-200',
          intro.description,
        )}
      />

      <ul
        aria-label={t('contactAria')}
        className="flex flex-wrap items-center gap-1 sm:gap-2"
      >
        {email && (
          <li>
            <CopyButton
              value={email}
              label={t('copyEmail')}
              copiedLabel={common('copied')}
              copiedStatus={common('copiedStatus')}
              errorMessage={t('copyEmailError', { email })}
              variant="soft"
              size="sm"
              radius="full"
              data-analytics-event="contact_clicked"
              className="data-copied:text-green-500 max-sm:px-2"
            />
          </li>
        )}

        {socialLinks.map(({ name, platform, url }) =>
          url ? (
            <li key={platform}>
              <a
                href={url}
                target="_blank"
                rel="noopener noreferrer"
                data-analytics-event="social_link_clicked"
                data-platform={platform}
                className={socialLinkClassName}
              >
                {name}
                <IconArrowUpRight
                  aria-hidden="true"
                  stroke={1.5}
                  className="size-3.5 button-icon-up-right"
                />
              </a>
            </li>
          ) : null,
        )}
      </ul>
    </section>
  );
};
