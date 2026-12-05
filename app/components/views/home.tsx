import { IconArrowRight } from '@tabler/icons-react';
import Link from 'next/link';

import { getProfile } from '@/sanity/lib/fetchers/profile.fetcher';
import { getProjectList } from '@/sanity/lib/fetchers/project.fetcher';
import { getSkills } from '@/sanity/lib/fetchers/skills.fetcher';
import { getWorkExperience } from '@/sanity/lib/fetchers/work-experience.fetcher';

import { ProjectCard } from '../../(pages)/(home)/components/project-card';
import { Toolbox } from '../shared/toolbox';
import { buttonVariants } from '../ui/button';
import { ContactSection } from './sections/home/contact-section';
import { ExperienceSection } from './sections/home/experience-section';
import { HeroSection } from './sections/home/hero-section';

export const HomeView = async () => {
  const [profile, projects, jobs, groups] = await Promise.all([
    getProfile(),
    getProjectList(),
    getWorkExperience(),
    getSkills(),
  ]);

  const { email, linkedinUrl, bookingUrl } = profile.contact;

  return (
    <>
      <HeroSection
        aboutMeDescription={profile.aboutMeDescription}
        professionalTitle={profile.professionalTitle}
        contact={profile.contact}
      />

      <section className="border-t border-border" aria-labelledby="work">
        <div className="flex flex-wrap items-center justify-between gap-3 py-[0.85rem] max-[360px]:grid max-[360px]:grid-cols-[minmax(0,1fr)_auto]">
          <h2
            id="work"
            className="font-display text-[1.55rem] font-semibold tracking-[-0.04em] max-[481px]:text-[1.22rem] max-[360px]:text-[1.15rem] max-[360px]:leading-[1.2] max-[360px]:text-balance"
          >
            Selección de proyectos
          </h2>

          <Link
            href="/projects"
            className={buttonVariants({
              variant: 'ghost',
              size: 'sm',
              radius: 'full',
              className: 'font-normal text-fg-secondary',
            })}
          >
            Ver archivo
            <IconArrowRight
              aria-hidden="true"
              stroke={1.5}
              className="size-3.5 button-icon-right"
            />
          </Link>
        </div>

        <div className="grid w-full grid-cols-1 gap-x-5 gap-y-[2.15rem] min-[720px]:grid-cols-2">
          {projects.slice(0, 2).map((project) => (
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
            Mi caja de herramientas
          </h2>

          <Toolbox groups={groups} />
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
