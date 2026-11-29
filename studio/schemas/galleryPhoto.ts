import { defineType, defineField } from 'sanity';

export default defineType({
  name: 'galleryPhoto',
  title: 'Gallery Photograph',
  type: 'document',
  fields: [
    defineField({
      name: 'image',
      title: 'Photograph',
      type: 'image',
      options: {
        hotspot: true,
      },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'caption',
      title: 'Caption / Story',
      type: 'string',
    }),
    defineField({
      name: 'category',
      title: 'Category Tag',
      type: 'string',
      options: {
        list: [
          { title: 'Crew Runs', value: 'Crew Runs' },
          { title: '26.TRUE', value: '26.TRUE' },
          { title: 'Dear Summer', value: 'Dear Summer' },
          { title: 'Community', value: 'Community' },
          { title: 'Finish Line', value: 'Finish Line' },
        ],
      },
      initialValue: 'Crew Runs',
    }),
    defineField({
      name: 'neighborhood',
      title: 'Neighborhood Location',
      type: 'string',
      description: 'e.g. Dorchester, Roxbury, Jamaica Plain, Mattapan',
    }),
    defineField({
      name: 'year',
      title: 'Year Captured',
      type: 'string',
      initialValue: '2026',
    }),
    defineField({
      name: 'featuredOnHome',
      title: 'Feature in Homepage Photostrip',
      type: 'boolean',
      description: 'Toggle on to feature this photograph in the 6-photo homepage showcase grid.',
      initialValue: false,
    }),
    defineField({
      name: 'photographer',
      title: 'Photographer Credit',
      type: 'string',
      description: 'e.g. @chartumi_snaps, @ShotByEK, @franipac',
    }),
    defineField({
      name: 'order',
      title: 'Display Order',
      type: 'number',
      description: 'Controls order in gallery and priority in homepage photostrip.',
      initialValue: 10,
    }),
  ],
  preview: {
    select: {
      title: 'caption',
      media: 'image',
      featured: 'featuredOnHome',
      order: 'order',
      photographer: 'photographer',
    },
    prepare({ title, media, featured, order, photographer }) {
      const parts = [];
      if (featured) parts.push('Home');
      if (order !== undefined) parts.push(`Order: ${order}`);
      if (photographer) parts.push(`By ${photographer}`);
      return {
        title: title || 'Untitled Photograph',
        subtitle: parts.length > 0 ? parts.join(' • ') : undefined,
        media,
      };
    },
  },
  orderings: [
    {
      title: 'Display Order',
      name: 'orderAsc',
      by: [{ field: 'order', direction: 'asc' }],
    },
  ],
});
