import { defineType, defineField } from 'sanity';

export default defineType({
  name: 'leader',
  title: 'Crew Leadership',
  type: 'document',
  fields: [
    defineField({
      name: 'name',
      title: 'Full Name',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'role',
      title: 'Title / Role',
      type: 'string',
      description: 'e.g. Founder, Captain, Community Organizer, Pace Lead',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'status',
      title: 'Leadership Status',
      type: 'string',
      options: {
        list: [
          { title: 'Current Leader', value: 'current' },
          { title: 'Past Leader', value: 'past' },
        ],
        layout: 'radio',
      },
      initialValue: 'current',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'tenure',
      title: 'Tenure / Years Active',
      type: 'string',
      description: 'e.g. "2017 – Present" or "2019 – 2023"',
    }),
    defineField({
      name: 'bio',
      title: 'Bio',
      type: 'text',
      rows: 4,
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'image',
      title: 'Portrait Photo',
      type: 'image',
      options: { hotspot: true },
    }),
    defineField({
      name: 'photographer',
      title: 'Portrait Photographer Credit (Optional)',
      type: 'string',
      description: 'e.g. @chartumi_snaps, @ShotByEK',
    }),
    defineField({
      name: 'order',
      title: 'Display Order',
      type: 'number',
      initialValue: 10,
    }),
  ],
  orderings: [
    {
      title: 'Display Order',
      name: 'orderAsc',
      by: [{ field: 'order', direction: 'asc' }],
    },
  ],
  preview: {
    select: {
      title: 'name',
      role: 'role',
      status: 'status',
      media: 'image',
      order: 'order',
    },
    prepare({ title, role, status, media, order }) {
      const badge = status === 'past' ? 'Past' : 'Current';
      return {
        title: `${order !== undefined ? `#${order} ` : ''}${title || 'Leader'}`,
        subtitle: `[${badge}] ${role || ''}`,
        media,
      };
    },
  },
});
