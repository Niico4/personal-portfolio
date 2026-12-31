import type { ProjectType } from '@/sanity/lib/types/project.type';

export interface ProjectPreviewType {
  project: Pick<
    ProjectType,
    'title' | 'slug' | 'shortDescription' | 'categoryLabel'
  > & {
    media: Pick<ProjectType['media'], 'coverURL'>;
  };
}
