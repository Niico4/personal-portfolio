import { IconLayoutList } from '@tabler/icons-react';
import { defineArrayMember, defineField, defineType } from 'sanity';

export const skillsType = defineType({
  name: 'skills',
  title: 'Skills',
  type: 'document',
  icon: IconLayoutList,

  fields: [
    defineField({
      name: 'groups',
      title: 'Skill Groups',
      type: 'array',
      description:
        'Organize the technologies and tools displayed on the portfolio homepage.',

      of: [
        defineArrayMember({
          name: 'skillGroup',
          title: 'Skill Group',
          type: 'object',

          fields: [
            defineField({
              name: 'name',
              title: 'Group Name (Spanish)',
              type: 'string',
              description:
                'Examples: Frontend, Backend y datos or Herramientas.',
              validation: (Rule) => Rule.required(),
            }),

            defineField({
              name: 'nameEn',
              title: 'Group Name (English)',
              type: 'string',
              description:
                'Optional English translation. Falls back to the Spanish group name when empty.',
            }),

            defineField({
              name: 'technologies',
              title: 'Technologies & Tools',
              type: 'array',
              of: [
                defineArrayMember({
                  type: 'reference',
                  to: [{ type: 'technology' }],
                }),
              ],
              validation: (Rule) => Rule.required().min(1).unique(),
            }),
          ],

          preview: {
            select: {
              title: 'name',
            },
          },
        }),
      ],

      validation: (Rule) => Rule.required().min(1),
    }),
  ],

  preview: {
    prepare() {
      return {
        title: 'Skills',
        subtitle: 'Portfolio technologies and tools',
      };
    },
  },
});
