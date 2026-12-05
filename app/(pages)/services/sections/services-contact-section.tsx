import {
  IconArrowUpRight,
  IconBrandLinkedin,
  IconCalendarEvent,
  IconMail,
} from '@tabler/icons-react';

import { buttonVariants } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { getProfile } from '@/sanity/lib/fetchers/profile.fetcher';

export const ServicesContactSection = async () => {
  const profile = await getProfile();

  const { bookingUrl, email, linkedinUrl } = profile?.contact ?? {};

  const emailHref = email ? `mailto:${email}` : undefined;
  const primaryHref = bookingUrl || emailHref || linkedinUrl;

  const primaryLabel = bookingUrl
    ? 'Agendar una conversación'
    : emailHref
      ? 'Escríbeme por correo'
      : 'Escríbeme por LinkedIn';

  const PrimaryIcon = bookingUrl
    ? IconCalendarEvent
    : emailHref
      ? IconMail
      : IconBrandLinkedin;

  return (
    <section
      id="conversacion"
      aria-labelledby="conversation-title"
      className="@container scroll-mt-8 border-t border-border pt-12 pb-4 sm:pt-16 sm:pb-6"
    >
      <div
        className={cn(
          'relative isolate grid overflow-hidden rounded-2xl border border-border bg-linear-to-br from-card to-background p-6 @md:p-8 @4xl:p-10',
          primaryHref &&
            'gap-8 @3xl:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] @3xl:items-center @3xl:gap-12',
        )}
      >
        <div
          className="pointer-events-none absolute -top-24 -right-24 -z-10 size-96 rounded-full bg-primary/10 blur-3xl"
          aria-hidden="true"
        />

        <div className="min-w-0">
          <p className="mb-4 font-mono text-xs tracking-widest text-primary uppercase">
            Siguiente paso
          </p>

          <h2
            id="conversation-title"
            className="max-w-[18ch] font-display text-[clamp(2rem,5vw,3.4rem)] leading-none font-bold tracking-tighter text-balance"
          >
            Cuéntame qué tienes en mente.
          </h2>

          <p className="mt-4 max-w-[44ch] leading-relaxed text-fg-secondary">
            No necesitas tenerlo todo definido. Cuéntame qué necesitas y vemos
            juntos por dónde empezar.
          </p>
        </div>

        {primaryHref && (
          <div className="grid min-w-0 gap-3 border-t border-border pt-6 @3xl:border-t-0 @3xl:border-l @3xl:pt-0 @3xl:pl-8">
            <p className="mb-1 font-display text-lg font-semibold tracking-tight">
              Hablemos directamente.
            </p>

            <a
              className={buttonVariants({
                size: 'lg',
                radius: 'full',
                className: 'min-h-12 w-full justify-between gap-3 px-4',
              })}
              href={primaryHref}
              data-analytics-event={
                bookingUrl ? 'meeting_link_clicked' : 'contact_clicked'
              }
            >
              <span className="inline-flex min-w-0 items-center gap-2">
                <PrimaryIcon
                  aria-hidden="true"
                  stroke={1.5}
                  className="size-4 shrink-0"
                />

                {primaryLabel}
              </span>

              <IconArrowUpRight
                aria-hidden="true"
                stroke={1.5}
                className="size-4 shrink-0"
              />
            </a>

            {bookingUrl && emailHref && (
              <a
                className={buttonVariants({
                  variant: 'outline',
                  size: 'lg',
                  radius: 'full',
                  className:
                    'min-h-12 w-full justify-between gap-3 px-4 text-fg-secondary',
                })}
                href={emailHref}
                data-analytics-event="contact_clicked"
              >
                <span className="inline-flex items-center gap-2">
                  <IconMail
                    aria-hidden="true"
                    stroke={1.5}
                    className="size-4 shrink-0"
                  />
                  Escríbeme por correo
                </span>

                <IconArrowUpRight
                  aria-hidden="true"
                  stroke={1.5}
                  className="size-4 shrink-0"
                />
              </a>
            )}

            <p className="mt-1 text-xs text-fg-muted">
              Sin formularios ni intermediarios.
            </p>
          </div>
        )}
      </div>
    </section>
  );
};
