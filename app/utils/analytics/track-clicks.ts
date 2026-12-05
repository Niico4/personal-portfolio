import posthog from 'posthog-js/dist/module.slim';

export const registerAnalyticsClicks = () => {
  document.addEventListener(
    'click',
    (event) => {
      if (!(event.target instanceof Element)) return;

      const element = event.target.closest<HTMLElement>(
        'a[data-analytics-event], button[data-analytics-event]',
      );

      if (!element) return;

      const { analyticsEvent, projectSlug, resource, platform } =
        element.dataset;

      if (!analyticsEvent) return;

      posthog.capture(analyticsEvent, {
        ...(projectSlug && { project_slug: projectSlug }),
        ...(resource && { resource }),
        ...(platform && { platform }),
      });
    },
    true,
  );
};
