import { IconArrowRight } from '@tabler/icons-react';
import { getLocale, getTranslations } from 'next-intl/server';

import { Toolbox } from '@/components/shared/toolbox';
import { Link } from '@/i18n/navigation';
import { getHomeContent } from '@/lib/get-home-content';

import { ProjectCard } from './components/project-card';
import { ProjectsCarousel } from './components/projects-carousel';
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

      <HeroSection contact={profile.contact} />

      <section
        aria-labelledby="work"
        className="mt-4 flex min-w-0 flex-col gap-4"
      >
        <div className="flex items-center justify-between">
          <h2 id="work" className="section-title">
            {t('projects.title')}
          </h2>

          <Link
            href="/projects"
            className="group/button inline-flex shrink-0 items-center gap-1.5 text-xs text-neutral-400 transition-colors hover:text-neutral-300 md:text-sm"
          >
            {t('projects.viewAll')}

            <IconArrowRight
              aria-hidden="true"
              stroke={1.2}
              className="size-4 shrink-0 button-icon-right"
            />
          </Link>
        </div>

        <ProjectsCarousel>
          {featuredProjects.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </ProjectsCarousel>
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
