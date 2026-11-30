import { defineType, defineField } from 'sanity';

export default defineType({
  name: 'crewEvent',
  title: 'Crew Event / Programming',
  type: 'document',
  fields: [
    defineField({
      name: 'title',
      title: 'Event Title',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'category',
      title: 'Category',
      type: 'string',
      options: {
        list: [
          { title: 'Weekly Run', value: 'Weekly Run' },
          { title: 'Signature Race', value: 'Signature Race' },
          { title: 'Seasonal Series', value: 'Seasonal Series' },
          { title: 'Community', value: 'Community' },
        ],
      },
      initialValue: 'Signature Race',
    }),
    defineField({
      name: 'scheduleLabel',
      title: 'Date / Cadence Label',
      type: 'string',
      description: 'e.g. "Every Wednesday • 6:30 PM" or "June – August" or "Spring • Boston, MA"',
    }),
    defineField({
      name: 'eventDate',
      title: 'Specific Event Date (Optional ISO)',
      type: 'datetime',
    }),
    defineField({
      name: 'location',
      title: 'Location',
      type: 'string',
    }),
    defineField({
      name: 'description',
      title: 'Description',
      type: 'text',
      rows: 4,
    }),
    defineField({
      name: 'highlights',
      title: 'Event Highlights / Distances',
      type: 'array',
      of: [{ type: 'string' }],
    }),
    defineField({
      name: 'ctaLabel',
      title: 'Button Text',
      type: 'string',
      initialValue: 'Learn More',
    }),
    defineField({
      name: 'ctaUrl',
      title: 'Button URL',
      type: 'string',
      description: 'External URL (e.g. https://26true.com) or internal path (e.g. /contact)',
    }),
    defineField({
      name: 'image',
      title: 'Event Image',
      type: 'image',
      options: { hotspot: true },
    }),
    defineField({
      name: 'photographer',
      title: 'Event Photo Credit (Optional)',
      type: 'string',
      description: 'e.g. @chartumi_snaps, @ShotByEK',
    }),
    defineField({
      name: 'logo',
      title: 'Event Logo Image (Optional)',
      type: 'image',
      options: { hotspot: true },
      description: 'Optional event or series logo displayed alongside the event title.',
    }),
    defineField({
      name: 'featured',
      title: 'Feature on Events Hero / Homepage',
      type: 'boolean',
      initialValue: false,
    }),
    defineField({
      name: 'order',
      title: 'Display Order',
      type: 'number',
      initialValue: 1,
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
      title: 'title',
      subtitle: 'scheduleLabel',
      media: 'image',
      order: 'order',
    },
    prepare({ title, subtitle, media, order }) {
      return {
        title: `${order !== undefined ? `#${order} ` : ''}${title || 'Untitled Event'}`,
        subtitle,
        media,
      };
    },
  },
});
