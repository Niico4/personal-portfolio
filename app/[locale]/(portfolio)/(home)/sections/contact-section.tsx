import { IconBrandLinkedin, IconCalendarWeek } from '@tabler/icons-react';
import { getTranslations } from 'next-intl/server';

import { CopyButton } from '@/components/shared/copy-button';
import { buttonVariants } from '@/components/ui/button';
import type { ProfileType } from '@/sanity/lib/types/profile.type';

type ContactSectionProps = Pick<
  ProfileType['contact'],
  'bookingUrl' | 'email' | 'linkedinUrl'
>;

export const ContactSection = async ({
  bookingUrl,
  email,
  linkedinUrl,
}: ContactSectionProps) => {
  const [t, common] = await Promise.all([
    getTranslations('Home'),
    getTranslations('Common'),
  ]);

  return (
    <section
      aria-labelledby="contacto"
      className="mt-[clamp(2.75rem,6vw,4rem)] rounded-xl border border-border-subtle bg-neutral-900/50 bg-radial-[at_100%_0%] from-brand/15 to-transparent to-70% p-5 backdrop-blur-sm sm:p-6"
    >
      <h2
        id="contacto"
        className="font-display text-[clamp(1.22rem,3vw,1.55rem)] leading-tight font-semibold tracking-[-0.04em]"
      >
        {t('contactTitle')}
      </h2>

      <p className="mt-2 max-w-[52ch] text-[0.95rem] text-pretty text-fg-secondary">
        {t('contactDescription')}
      </p>

      <div className="mt-5 flex flex-col gap-2 sm:flex-row sm:flex-wrap sm:items-center">
        {bookingUrl ? (
          <a
            href={bookingUrl}
            target="_blank"
            rel="noopener noreferrer"
            data-analytics-event="meeting_link_clicked"
            className={buttonVariants({
              variant: 'default',
              size: 'lg',
              radius: 'full',
            })}
          >
            <IconCalendarWeek
              aria-hidden="true"
              stroke={1.5}
              className="size-4.5"
            />
            {t('bookCall')}
          </a>
        ) : email ? (
          <CopyButton
            value={email}
            label={t('copyEmail')}
            copiedLabel={common('copied')}
            copiedStatus={common('copiedStatus')}
            errorMessage={t('copyEmailError', { email })}
            variant="default"
            size="lg"
            radius="full"
            className="data-copied:bg-emerald-400 data-copied:text-neutral-950 data-copied:hover:bg-emerald-400/80"
            data-analytics-event="contact_clicked"
          />
        ) : null}

        {linkedinUrl && (
          <a
            href={linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            data-analytics-event="social_link_clicked"
            data-platform="linkedin"
            className={buttonVariants({
              variant: 'outline',
              size: 'lg',
              radius: 'full',
              className: 'border-fg-muted/25',
            })}
          >
            <IconBrandLinkedin
              aria-hidden="true"
              stroke={1.5}
              className="size-4.5"
            />
            {t('writeLinkedIn')}
          </a>
        )}
      </div>
    </section>
  );
};
