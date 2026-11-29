import posthog from 'posthog-js';

export function registerAnalyticsClicks() {
  document.addEventListener(
    'click',
    (event) => {
      if (!(event.target instanceof Element)) return;

      const link = event.target.closest<HTMLAnchorElement>(
        'a[data-analytics-event]',
      );

      if (!link) return;

      const { analyticsEvent, projectSlug, resource, platform } = link.dataset;

      if (!analyticsEvent) return;

      posthog.capture(analyticsEvent, {
        ...(projectSlug && { project_slug: projectSlug }),
        ...(resource && { resource }),
        ...(platform && { platform }),
      });
    },
    true,
  );
}
