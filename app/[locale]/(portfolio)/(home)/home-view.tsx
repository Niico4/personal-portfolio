import { IconArrowRight } from '@tabler/icons-react';
import { getLocale, getTranslations } from 'next-intl/server';

import { Toolbox } from '@/components/shared/toolbox';
import { buttonVariants } from '@/components/ui/button';
import { Link } from '@/i18n/navigation';
import { getHomeContent } from '@/lib/get-home-content';

import { ProjectCard } from './components/project-card';
import { ContactSection } from './sections/contact-section';
import { ExperienceSection } from './sections/experience-section';
import { HeroSection } from './sections/hero-section';

export const HomeView = async () => {
  const locale = await getLocale();

  const [t, common, content] = await Promise.all([
    getTranslations('Home'),
    getTranslations('Common'),
    getHomeContent(locale),
  ]);

  const { profile, featuredProjects, jobs, groups, isEnglishComplete } =
    content;

  const { email, linkedinUrl, bookingUrl } = profile.contact;

  return (
    <>
      {locale === 'en' && !isEnglishComplete && (
        <p className="mb-6 rounded-lg border border-border bg-card px-4 py-3 text-sm text-fg-secondary">
          {common('fallbackNotice')}
        </p>
      )}

      {featuredProjects.some(({ media }) => media.coverURL) && (
        <link
          rel="preload"
          as="image"
          href="/patterns/project-cover.svg"
          fetchPriority="high"
        />
      )}

      <HeroSection
        aboutMeDescription={profile.aboutMeDescription}
        professionalTitle={profile.professionalTitle}
        contact={profile.contact}
      />

      <section aria-labelledby="work" className="border-t border-border">
        <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-2 py-[0.85rem]">
          <h2
            id="work"
            className="font-display text-[clamp(1.22rem,3vw,1.55rem)] leading-tight font-semibold tracking-[-0.04em] text-balance"
          >
            {t('projectsTitle')}
          </h2>

          <Link
            href="/projects"
            className={buttonVariants({
              variant: 'ghost',
              size: 'sm',
              radius: 'full',
              className: '-mr-2 font-normal text-fg-secondary max-sm:px-2',
            })}
          >
            {t('viewArchive')}

            <IconArrowRight
              aria-hidden="true"
              stroke={1.5}
              className="size-3.5 button-icon-right"
            />
          </Link>
        </div>

        <div className="grid w-full grid-cols-1 gap-x-5 gap-y-[2.15rem] min-[720px]:grid-cols-2">
          {featuredProjects.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>
      </section>

      <ExperienceSection jobs={jobs} resume={profile.resume} />

      {groups.length > 0 && (
        <section
          aria-labelledby="herramientas"
          className="mt-[clamp(2.75rem,6vw,4rem)] border-t border-border pt-[1.45rem]"
        >
          <h2
            id="herramientas"
            className="mb-4 font-display text-[clamp(1.22rem,3vw,1.55rem)] leading-tight font-semibold tracking-[-0.04em]"
          >
            {t('toolboxTitle')}
          </h2>

          <Toolbox groups={groups} moreLabel={common('moreTools')} />
        </section>
      )}

      {(bookingUrl || email || linkedinUrl) && (
        <ContactSection
          email={email}
          linkedinUrl={linkedinUrl}
          bookingUrl={bookingUrl}
        />
      )}
    </>
  );
};
