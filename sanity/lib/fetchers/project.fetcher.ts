import 'server-only';

import { cache } from 'react';

import type { Locale } from '@/i18n/routing';

import { SANITY_TAGS, sanityFetch } from '../client';
import {
  PROJECT_DETAIL_QUERY,
  PROJECT_LIST_QUERY,
} from '../queries/project.query';
import type { ProjectDetailType, ProjectListItem } from '../types/project.type';

const PROJECT_TAGS = [SANITY_TAGS.project, SANITY_TAGS.technology];

export const getProjectList = cache(
  (locale: Locale): Promise<ProjectListItem[]> => {
    return sanityFetch({
      query: PROJECT_LIST_QUERY,
      params: { locale },
      tags: PROJECT_TAGS,
    });
  },
);

export const getProjectDetailBySlug = cache(
  (slug: string, locale: Locale): Promise<ProjectDetailType | null> => {
    return sanityFetch({
      query: PROJECT_DETAIL_QUERY,
      params: { slug, locale },
      tags: PROJECT_TAGS,
    });
  },
);
