import { IconArrowRight, IconInfinity } from '@tabler/icons-react';
import Image from 'next/image';
import { useFormatter, useTranslations } from 'next-intl';

import {
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import type { WorkExperienceType } from '@/sanity/lib/types/work-experience.type';

interface WorkExperienceItemProps {
  experience: WorkExperienceType;
}

export const WorkExperienceItem = ({ experience }: WorkExperienceItemProps) => {
  const t = useTranslations('Home.experience');
  const format = useFormatter();

  const {
    id,
    organizationName,
    organizationLogoURL,
    role,
    startDate,
    endDate,
    isCurrentPosition,
    isFreelance,
    features,
  } = experience;

  const formatDate = (date: string) => {
    const formatted = format
      .dateTime(new Date(date), {
        month: 'short',
        year: 'numeric',
        timeZone: 'UTC',
      })
      .replace('.', '');

    return formatted.charAt(0).toUpperCase() + formatted.slice(1);
  };

  return (
    <AccordionItem value={id}>
      <AccordionTrigger className="group/experience min-h-12 border-0 p-0 font-normal [-webkit-tap-highlight-color:transparent]">
        <span className="flex min-w-0 flex-1 items-center gap-3">
          <span className="relative size-9 shrink-0 motion-safe:transition-transform motion-safe:duration-250 motion-safe:ease-[cubic-bezier(0.22,0.72,0.24,1)] motion-safe:group-hover/experience:scale-[1.04] motion-safe:group-active/experience:scale-[0.97] sm:size-10">
            <Image
              src={organizationLogoURL}
              alt=""
              width={40}
              height={40}
              className="size-full rounded-lg object-contain"
            />

            {isCurrentPosition && (
              <span
                aria-hidden="true"
                className="absolute -top-0.5 -right-0.5 size-1.5"
              >
                <span className="absolute -inset-1 rounded-full bg-brand/50 motion-safe:animate-pulse" />
                <span className="absolute inset-0 rounded-full bg-brand ring-2 ring-background" />
              </span>
            )}
          </span>

          <span className="flex min-w-0 flex-col gap-0.5 text-left">
            <span className="flex flex-wrap items-baseline gap-x-1.5">
              <span className="text-sm font-medium text-neutral-300 group-hover/experience:text-neutral-100 group-focus-visible/experience:text-neutral-100 motion-safe:transition-colors motion-safe:duration-150 sm:text-base">
                {organizationName}
              </span>

              <span className="inline-flex items-center gap-1 text-xs text-neutral-500 sm:text-sm">
                <span>
                  / <time dateTime={startDate}>{formatDate(startDate)}</time>
                </span>

                <IconArrowRight
                  aria-hidden="true"
                  size={12}
                  stroke={1.5}
                  className="shrink-0"
                />
                <span className="sr-only">{t('until')}</span>

                {isCurrentPosition ? (
                  <span
                    className="inline-flex items-center"
                    title={t('present')}
                  >
                    <IconInfinity
                      aria-hidden="true"
                      size={16}
                      stroke={1.5}
                      className="shrink-0"
                    />
                    <span className="sr-only">{t('present')}</span>
                  </span>
                ) : (
                  <span>
                    {endDate ? (
                      <time dateTime={endDate}>{formatDate(endDate)}</time>
                    ) : (
                      '—'
                    )}
                  </span>
                )}
              </span>
            </span>

            <span className="text-xs leading-normal text-neutral-400 sm:text-sm">
              {role}
              {isFreelance && ' · Freelance'}
            </span>
          </span>
        </span>
      </AccordionTrigger>

      <AccordionContent>
        <ul className="ml-[clamp(0.35rem,3vw,2.25rem)] max-w-[62ch] list-disc space-y-2 pt-4 pb-1 pl-4 text-[13px] leading-normal font-normal text-neutral-400 marker:text-neutral-500 motion-safe:transition-transform motion-safe:duration-250 motion-safe:ease-[cubic-bezier(0.22,0.72,0.24,1)] motion-safe:group-data-ending-style/accordion-panel:-translate-y-0.75 motion-safe:group-data-starting-style/accordion-panel:-translate-y-0.75 sm:text-sm">
          {features.map((feature) => (
            <li key={feature}>{feature}</li>
          ))}
        </ul>
      </AccordionContent>
    </AccordionItem>
  );
};
