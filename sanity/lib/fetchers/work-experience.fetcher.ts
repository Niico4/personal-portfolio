import 'server-only';

import { cache } from 'react';

import type { Locale } from '@/i18n/routing';

import { SANITY_TAGS, sanityFetch } from '../client';
import { WORK_EXPERIENCE_LIST_QUERY } from '../queries/work-experience.query';
import type { WorkExperienceType } from '../types/work-experience.type';

export const getWorkExperience = cache(
  (locale: Locale): Promise<WorkExperienceType[]> => {
    return sanityFetch({
      query: WORK_EXPERIENCE_LIST_QUERY,
      params: { locale },
      tags: [SANITY_TAGS.workExperience],
    });
  },
);
