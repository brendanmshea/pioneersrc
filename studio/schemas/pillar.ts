import { defineType, defineField } from 'sanity';

export default defineType({
  name: 'pillar',
  title: 'Crew Pillar / Highlight',
  type: 'document',
  fields: [
    defineField({
      name: 'number',
      title: 'Pillar Number',
      type: 'number',
      initialValue: 1,
    }),
    defineField({
      name: 'title',
      title: 'Pillar Title',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'description',
      title: 'Description',
      type: 'text',
      rows: 3,
    }),
    defineField({
      name: 'linkUrl',
      title: 'Link Destination Page',
      type: 'string',
      initialValue: '/about',
      options: {
        list: [
          { title: 'About PIONEERS (/about)', value: '/about' },
          { title: 'Events & Weekly Runs (/events)', value: '/events' },
          { title: 'Leadership (/leadership)', value: '/leadership' },
          { title: 'Photo Gallery (/gallery)', value: '/gallery' },
          { title: 'Give & Support (/give)', value: '/give' },
          { title: 'Contact (/contact)', value: '/contact' },
          { title: 'Custom URL / Path', value: 'custom' },
        ],
      },
    }),
    defineField({
      name: 'customLinkUrl',
      title: 'Custom Link URL / Path',
      type: 'string',
      hidden: ({ parent }) => parent?.linkUrl !== 'custom',
    }),
    defineField({
      name: 'linkLabel',
      title: 'Link Button Text',
      type: 'string',
    }),
  ],
  orderings: [
    {
      title: 'Number',
      name: 'numberAsc',
      by: [{ field: 'number', direction: 'asc' }],
    },
  ],
});
