import 'server-only';

import { cache } from 'react';

import type { Locale } from '@/i18n/routing';
import { getProfile } from '@/sanity/lib/fetchers/profile.fetcher';
import { getProjectList } from '@/sanity/lib/fetchers/project.fetcher';
import { getSkills } from '@/sanity/lib/fetchers/skills.fetcher';
import { getWorkExperience } from '@/sanity/lib/fetchers/work-experience.fetcher';

export const getHomeContent = cache(async (locale: Locale) => {
  const [profile, projects, jobs, groups] = await Promise.all([
    getProfile(locale),
    getProjectList(locale),
    getWorkExperience(locale),
    getSkills(locale),
  ]);

  const featuredProjects = projects.slice(0, 2);

  const isEnglishComplete =
    profile?.isEnglishComplete === true &&
    featuredProjects.every(({ isEnglishComplete }) => isEnglishComplete) &&
    jobs.every(({ isEnglishComplete }) => isEnglishComplete) &&
    groups.every(({ isEnglishComplete }) => isEnglishComplete);

  return {
    profile,
    projects,
    featuredProjects,
    jobs,
    groups,
    isEnglishComplete,
  };
});
