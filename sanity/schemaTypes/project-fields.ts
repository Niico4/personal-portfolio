import { defineArrayMember, defineField } from 'sanity';

import { MAX_DIAGRAM_SOURCE_LENGTH } from '@/lib/diagram';

const validateDiagramSource = async (
  source?: string | null,
): Promise<true | string> => {
  if (source == null) return true;

  if (!source.trim()) {
    return 'Enter a Mermaid diagram.';
  }

  if (source.length > MAX_DIAGRAM_SOURCE_LENGTH) {
    return 'The diagram is too large. Simplify its content.';
  }

  const pele = await import('pele/lazy').catch(() => null);

  if (!pele) {
    return 'Could not validate the diagram. Try again.';
  }

  const { detectType, load, parse, PeleError } = pele;

  try {
    const type = detectType(source);

    if (!type || !(await load(type))) {
      return 'Use a supported Mermaid diagram type.';
    }

    parse(source, {
      limit: MAX_DIAGRAM_SOURCE_LENGTH,
    });

    return true;
  } catch (error) {
    if (error instanceof PeleError) {
      if (error.code === 'limit') {
        return 'Simplify the diagram.';
      }

      return error.line
        ? `Check the Mermaid syntax on line ${error.line}.`
        : 'Check the Mermaid syntax and diagram structure.';
    }

    return 'Could not validate the diagram. Try again.';
  }
};

interface AssetReference {
  asset?: {
    _ref?: string;
  };
}

interface ProjectStoryDocument {
  media?: {
    demoVideo?: AssetReference;
    gallery?: AssetReference[];
  };
  technologyGroups?: {
    technologies?: { _ref?: string }[];
  }[];
}

const SINGLETON_SECTIONS = new Set([
  'detailCover',
  'detailOverview',
  'detailVideo',
  'detailGallery',
  'detailTechnologies',
]);

const headingFields = (description: string) => [
  defineField({
    name: 'title',
    title: 'Heading (Spanish)',
    type: 'string',
    description,
    validation: (Rule) => Rule.max(80),
  }),

  defineField({
    name: 'titleEn',
    title: 'Heading (English)',
    type: 'string',
    description:
      'Optional English translation. Falls back to the Spanish heading when empty.',
    validation: (Rule) => Rule.max(80),
  }),
];

export const createProjectImageMember = () =>
  defineArrayMember({
    type: 'image',

    options: {
      hotspot: true,
    },

    fields: [
      defineField({
        name: 'alt',
        title: 'Alternative Text (Spanish)',
        type: 'string',
        description: 'Describe what the screenshot or design shows.',
        validation: (Rule) => Rule.required(),
      }),

      defineField({
        name: 'altEn',
        title: 'Alternative Text (English)',
        type: 'string',
        description:
          'Optional English alternative text. Falls back to the Spanish text when empty.',
      }),

      defineField({
        name: 'caption',
        title: 'Caption (Spanish)',
        type: 'string',
        description: 'Optional context about the screen or feature.',
      }),

      defineField({
        name: 'captionEn',
        title: 'Caption (English)',
        type: 'string',
        description:
          'Optional English caption. Falls back to the Spanish caption when empty.',
      }),
    ],

    validation: (Rule) => Rule.required().assetRequired(),
  });

export const projectDetailSections = defineField({
  name: 'detailSections',
  title: 'Detail Page Sections',
  type: 'array',
  group: 'story',
  description:
    'Customize the reading order of the project. Leave empty to use the default order. Existing resources that are not explicitly placed are appended automatically.',

  of: [
    defineArrayMember({
      name: 'detailOverview',
      title: 'Overview',
      type: 'object',
      description: 'Places the Project Description in the reading order.',

      fields: headingFields(
        'Optional. Uses the localized overview heading when empty.',
      ),

      preview: {
        select: {
          title: 'title',
        },

        prepare: ({ title }) => ({
          title: title || 'Overview',
          subtitle: 'Project Description',
        }),
      },
    }),

    defineArrayMember({
      name: 'detailText',
      title: 'Text',
      type: 'object',

      fields: [
        ...headingFields('Optional. The text can appear without a heading.'),

        defineField({
          name: 'body',
          title: 'Body (Spanish)',
          type: 'richText',
          validation: (Rule) => Rule.required().min(1),
        }),

        defineField({
          name: 'bodyEn',
          title: 'Body (English)',
          type: 'richText',
          description:
            'Optional English translation. Falls back to the Spanish body when empty.',
        }),
      ],

      preview: {
        select: {
          title: 'title',
        },

        prepare: ({ title }) => ({
          title: title || 'Text',
          subtitle: 'Rich text',
        }),
      },
    }),

    defineArrayMember({
      name: 'detailCover',
      title: 'Project Cover',
      type: 'object',

      fields: headingFields(
        'Optional. The cover can appear without a heading.',
      ),

      preview: {
        select: {
          title: 'title',
        },

        prepare: ({ title }) => ({
          title: title || 'Project Cover',
          subtitle: 'Project cover image',
        }),
      },
    }),

    defineArrayMember({
      name: 'detailDiagram',
      title: 'Diagram',
      type: 'object',
      description: 'A diagram written in Mermaid.',

      fields: [
        ...headingFields('Optional. The diagram can appear without a heading.'),

        defineField({
          name: 'source',
          title: 'Mermaid Source (Spanish)',
          type: 'text',
          rows: 10,
          description:
            'Paste Mermaid syntax without Markdown fences. Use accTitle and accDescr for accessibility. Links and external images are disabled.',
          validation: (Rule) => Rule.required().custom(validateDiagramSource),
        }),

        defineField({
          name: 'sourceEn',
          title: 'Mermaid Source (English)',
          type: 'text',
          rows: 10,
          description:
            'Optional English version of the diagram. Add it when the diagram contains visible labels or accessibility text that needs translation.',
          validation: (Rule) => Rule.custom(validateDiagramSource),
        }),

        defineField({
          name: 'caption',
          title: 'Caption (Spanish)',
          type: 'string',
          description: 'Optional context shown below the diagram.',
        }),

        defineField({
          name: 'captionEn',
          title: 'Caption (English)',
          type: 'string',
          description:
            'Optional English caption. Falls back to the Spanish caption when empty.',
        }),
      ],

      preview: {
        select: {
          title: 'title',
          caption: 'caption',
        },

        prepare: ({ title, caption }) => ({
          title: title?.trim() || 'Diagram',
          subtitle: caption?.trim() || 'Mermaid diagram',
        }),
      },
    }),

    defineArrayMember({
      name: 'detailImageGroup',
      title: 'Image Group',
      type: 'object',
      description: 'A sequence of related screenshots or design previews.',

      fields: [
        ...headingFields('Optional. Images can appear without a heading.'),

        defineField({
          name: 'images',
          title: 'Images',
          type: 'array',
          of: [createProjectImageMember()],
          validation: (Rule) => Rule.required().min(1),
        }),
      ],

      preview: {
        select: {
          title: 'title',
          images: 'images',
        },

        prepare: ({ title, images }) => ({
          title: title || 'Image Group',
          subtitle: `${images?.length ?? 0} images`,
        }),
      },
    }),

    defineArrayMember({
      name: 'detailVideo',
      title: 'Video Showcase',
      type: 'object',
      description: 'Places the Video Showcase in the reading order.',

      fields: headingFields(
        'Optional. Uses the localized video heading when empty.',
      ),

      preview: {
        select: {
          title: 'title',
        },

        prepare: ({ title }) => ({
          title: title || 'Video Showcase',
          subtitle: 'Media video',
        }),
      },

      validation: (Rule) =>
        Rule.custom((_, { document }) => {
          const project = document as ProjectStoryDocument | undefined;

          return project?.media?.demoVideo?.asset?._ref
            ? true
            : 'Add a Video Showcase in Media, or remove this section.';
        }).warning(),
    }),

    defineArrayMember({
      name: 'detailGallery',
      title: 'Image Gallery',
      type: 'object',
      description: 'Places the Image Gallery in the reading order.',

      fields: headingFields(
        'Optional. Uses the localized gallery heading when empty.',
      ),

      preview: {
        select: {
          title: 'title',
        },

        prepare: ({ title }) => ({
          title: title || 'Image Gallery',
          subtitle: 'Media gallery',
        }),
      },

      validation: (Rule) =>
        Rule.custom((_, { document }) => {
          const project = document as ProjectStoryDocument | undefined;

          const hasImages = project?.media?.gallery?.some(
            (image) => image?.asset?._ref,
          );

          return hasImages
            ? true
            : 'Add an Image Gallery in Media, or remove this section.';
        }).warning(),
    }),

    defineArrayMember({
      name: 'detailTechnologies',
      title: 'Technologies',
      type: 'object',
      description: 'Places the Technology Groups in the reading order.',

      fields: headingFields(
        'Optional. Uses the localized technologies heading when empty.',
      ),

      preview: {
        select: {
          title: 'title',
        },

        prepare: ({ title }) => ({
          title: title || 'Technologies',
          subtitle: 'Technology Groups',
        }),
      },

      validation: (Rule) =>
        Rule.custom((_, { document }) => {
          const project = document as ProjectStoryDocument | undefined;

          const hasTechnologies = project?.technologyGroups?.some((group) =>
            group?.technologies?.some((technology) => technology?._ref),
          );

          return hasTechnologies
            ? true
            : 'Add Technology Groups, or remove this section.';
        }).warning(),
    }),
  ],

  validation: (Rule) =>
    Rule.custom((sections) => {
      if (!Array.isArray(sections)) return true;

      const seen = new Set<string>();

      for (const section of sections) {
        if (
          !section ||
          typeof section !== 'object' ||
          !('_type' in section) ||
          typeof section._type !== 'string'
        ) {
          continue;
        }

        const type = section._type;

        if (!SINGLETON_SECTIONS.has(type)) continue;

        if (seen.has(type)) {
          return 'Each resource section can only appear once.';
        }

        seen.add(type);
      }

      return true;
    }),
});
