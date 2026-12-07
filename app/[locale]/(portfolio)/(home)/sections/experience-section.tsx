import { IconArrowUpRight, IconDownload } from '@tabler/icons-react';
import { getTranslations } from 'next-intl/server';

import { Accordion } from '@/components/ui/accordion';
import { buttonVariants } from '@/components/ui/button';
import type { ProfileType } from '@/sanity/lib/types/profile.type';
import type { WorkExperienceType } from '@/sanity/lib/types/work-experience.type';

import { WorkExperienceItem } from '../components/work-experience-accordion';

interface ExperienceSectionProps {
  jobs: WorkExperienceType[];
  resume: ProfileType['resume'];
}

export const ExperienceSection = async ({
  jobs,
  resume,
}: ExperienceSectionProps) => {
  if (jobs.length === 0) return null;

  const t = await getTranslations('Home');

  const { fileUrl, externalUrl } = resume ?? {};
  const isResumeFile = Boolean(fileUrl);

  const resumeHref = fileUrl ? `${fileUrl}?dl=` : externalUrl;

  const ResumeIcon = isResumeFile ? IconDownload : IconArrowUpRight;

  return (
    <section
      aria-labelledby="experiencia"
      className="mt-[clamp(2.75rem,6vw,4rem)] border-t border-border pt-[1.45rem]"
    >
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
        <h2
          id="experiencia"
          className="font-display text-[clamp(1.22rem,3vw,1.55rem)] leading-tight font-semibold tracking-[-0.04em]"
        >
          {t('experienceTitle')}
        </h2>

        {resumeHref && (
          <a
            href={resumeHref}
            aria-label={isResumeFile ? t('downloadResume') : t('viewResume')}
            target={isResumeFile ? undefined : '_blank'}
            rel={isResumeFile ? undefined : 'noopener noreferrer'}
            data-analytics-event="resume_clicked"
            className={buttonVariants({
              variant: 'soft',
              size: 'sm',
              radius: 'full',
              className: 'font-normal text-fg-secondary',
            })}
          >
            {t('resume')}
            <ResumeIcon
              aria-hidden="true"
              stroke={1.5}
              className={
                isResumeFile ? 'size-3.5' : 'size-3.5 button-icon-up-right'
              }
            />
          </a>
        )}
      </div>

      <Accordion className="gap-3">
        {jobs.map((job) => (
          <WorkExperienceItem key={job.id} experience={job} />
        ))}
      </Accordion>
    </section>
  );
};
