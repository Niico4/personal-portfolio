export const PublicEnvConfig = {
  site_url: process.env.NEXT_PUBLIC_SITE_URL ?? '',

  sanity: {
    project_id: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID ?? '',
    dataset: process.env.NEXT_PUBLIC_SANITY_DATASET ?? '',
    api_version: process.env.NEXT_PUBLIC_SANITY_API_VERSION ?? '2026-06-11',
  },

  posthog: {
    project_token: process.env.NEXT_PUBLIC_POSTHOG_PROJECT_TOKEN ?? '',
    host: process.env.NEXT_PUBLIC_POSTHOG_HOST ?? 'https://us.i.posthog.com',
  },
};

export type PublicEnvConfigType = typeof PublicEnvConfig;
