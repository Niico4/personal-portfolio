import 'server-only';

import { cache } from 'react';

import type { Locale } from '@/i18n/routing';

import { SANITY_TAGS, sanityFetch } from '../client';
import { PROFILE_QUERY } from '../queries/profile.query';
import type { ProfileType } from '../types/profile.type';

export const getProfile = cache(
  async (locale: Locale): Promise<ProfileType> => {
    const profile: ProfileType | null = await sanityFetch({
      query: PROFILE_QUERY,
      params: { locale },
      tags: [SANITY_TAGS.profile],
    });

    if (!profile) {
      throw new Error('Profile document not found.');
    }

    return profile;
  },
);
