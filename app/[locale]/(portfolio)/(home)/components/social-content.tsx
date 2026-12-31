'use client';

import { useTranslations } from 'next-intl';

import GitHubIcon from '@/assets/icons/github.svg';
import LinkedInIcon from '@/assets/icons/linkedin.svg';
import { useCopyToClipboard } from '@/hooks/use-copy-to-clipboard';
import type { ProfileType } from '@/sanity/lib/types/profile.type';

type SocialContentProps = Pick<ProfileType, 'contact'>;

const socialLinkClassName =
  'inline-flex size-6 items-center justify-center rounded-sm transition-opacity hover:opacity-75';

export const SocialContent = ({ contact }: SocialContentProps) => {
  const t = useTranslations('Home');
  const common = useTranslations('Common');

  const { copy, isCopied, hasError } = useCopyToClipboard();

  if (!contact) return null;

  const { email, githubUrl, linkedinUrl } = contact;
  const hasSocialLinks = Boolean(githubUrl || linkedinUrl);

  if (!hasSocialLinks && !email) return null;

  const messageKey = hasSocialLinks
    ? email
      ? 'hero.contact.socialAndEmail'
      : 'hero.contact.socialOnly'
    : 'hero.contact.emailOnly';

  return (
    <>
      <p
        data-hero-contact=""
        className="flex flex-wrap items-center gap-x-1.5 text-base text-neutral-400 md:text-xl"
      >
        {t.rich(messageKey, {
          text: (chunks) => <span>{chunks}</span>,

          socials: (chunks) => (
            <span className="inline-flex shrink-0 items-center">
              <span className="inline-flex items-center gap-1">
                {githubUrl && (
                  <a
                    href={githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-analytics-event="social_link_clicked"
                    data-platform="github"
                    aria-label="GitHub"
                    className={socialLinkClassName}
                  >
                    <GitHubIcon
                      aria-hidden="true"
                      className="size-4.5 shrink-0"
                    />
                  </a>
                )}

                {linkedinUrl && (
                  <a
                    href={linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-analytics-event="social_link_clicked"
                    data-platform="linkedin"
                    aria-label="LinkedIn"
                    className={socialLinkClassName}
                  >
                    <LinkedInIcon
                      aria-hidden="true"
                      className="size-4.5 shrink-0"
                    />
                  </a>
                )}
              </span>

              {chunks}
            </span>
          ),

          email: (chunks) =>
            email ? (
              <button
                type="button"
                onClick={() => void copy(email)}
                aria-label={t('hero.contact.copyEmail')}
                data-analytics-event="contact_clicked"
                data-copied={isCopied ? '' : undefined}
                className="inline cursor-pointer text-neutral-300 underline decoration-1 underline-offset-2 transition-colors hover:text-neutral-100 data-copied:text-green-400"
              >
                {isCopied ? common('copied') : chunks}
              </button>
            ) : null,
        })}
      </p>

      <span
        role="status"
        className={
          hasError
            ? 'block text-xs break-all text-neutral-400 select-all'
            : 'sr-only'
        }
      >
        {isCopied && common('copiedStatus')}
        {hasError && email && t('hero.contact.copyEmailError', { email })}
      </span>
    </>
  );
};
