import 'server-only';

import { cache } from 'react';

import type { Locale } from '@/i18n/routing';

import { SANITY_TAGS, sanityFetch } from '../client';
import { SKILLS_QUERY } from '../queries/skills.query';
import type { SkillGroupType } from '../types/skills';

export const getSkills = cache((locale: Locale): Promise<SkillGroupType[]> => {
  return sanityFetch({
    query: SKILLS_QUERY,
    params: { locale },
    tags: [SANITY_TAGS.skills, SANITY_TAGS.technology],
  });
});
