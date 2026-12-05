import { z } from 'zod';

import { PublicEnvConfig } from './public-env.config';

const publicEnvSchema = z.object({
  site_url: z.url(),

  sanity: z.object({
    project_id: z.string().min(1),
    dataset: z.string().min(1),
    api_version: z.string().min(1),
  }),

  posthog: z.object({
    project_token: z.string(),
    host: z.url(),
  }),
});

export const validatePublicEnv = () => {
  publicEnvSchema.parse(PublicEnvConfig);
};
