import { defineType, defineField } from 'sanity';

export default defineType({
  name: 'announcementBanner',
  title: 'Top Announcement Banner',
  type: 'document',
  fields: [
    defineField({
      name: 'enabled',
      title: 'Enable Banner',
      type: 'boolean',
      initialValue: true,
      description: 'Turn on or off across the entire site',
    }),
    defineField({
      name: 'tag',
      title: 'Badge / Tag Text',
      type: 'string',
      initialValue: 'Weekly Run',
    }),
    defineField({
      name: 'message',
      title: 'Announcement Message',
      type: 'string',
      initialValue: 'Join us every Wednesday at 6:30 PM — 1, 3, or 5 miles. All faces, all paces.',
    }),
    defineField({
      name: 'linkText',
      title: 'Action Link Text',
      type: 'string',
      initialValue: 'View Events',
    }),
    defineField({
      name: 'linkUrl',
      title: 'Action Link URL',
      type: 'string',
      initialValue: '/events',
    }),
  ],
});
