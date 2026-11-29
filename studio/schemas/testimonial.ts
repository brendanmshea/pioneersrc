import { defineType, defineField } from 'sanity';

export default defineType({
  name: 'testimonial',
  title: 'Crew Member Voice / Quote',
  type: 'document',
  fields: [
    defineField({
      name: 'quote',
      title: 'Quote',
      type: 'text',
      rows: 3,
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'author',
      title: 'Author Name',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'role',
      title: 'Role / Bio',
      type: 'string',
      description: 'e.g. Wednesday Regular, Crewzer Cohort, 26.TRUE Finisher',
    }),
    defineField({
      name: 'year',
      title: 'Year',
      type: 'string',
      initialValue: '2026',
    }),
  ],
});
