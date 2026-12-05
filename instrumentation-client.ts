import {
  AnalyticsExtensions,
  ErrorTrackingExtensions,
} from 'posthog-js/dist/extension-bundles';
import posthog from 'posthog-js/dist/module.slim';

import { PublicEnvConfig } from '@/config/public-env.config';
import { registerAnalyticsClicks } from '@/utils/analytics/track-clicks';

const { host, project_token } = PublicEnvConfig.posthog;

if (project_token && host) {
  posthog.init(project_token, {
    api_host: host,
    defaults: '2026-08-30',

    __extensionClasses: {
      ...AnalyticsExtensions,
      ...ErrorTrackingExtensions,
    },

    person_profiles: 'never',
    cookieless_mode: 'always',

    capture_pageview: 'history_change',
    capture_pageleave: true,
    capture_exceptions: true,

    capture_performance: {
      web_vitals: true,
    },

    autocapture: false,
    enable_heatmaps: false,
    disable_session_recording: true,

    before_send: (event) => {
      const url = event?.properties?.$current_url;

      if (typeof url === 'string') {
        const { pathname } = new URL(url);

        if (pathname === '/studio' || pathname.startsWith('/studio/')) {
          return null;
        }
      }

      return event;
    },
  });

  registerAnalyticsClicks();
}
