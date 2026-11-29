import { defineType, defineField } from 'sanity';

export default defineType({
  name: 'siteSettings',
  title: 'Site Settings & Crew Info',
  type: 'document',
  fields: [
    defineField({
      name: 'name',
      title: 'Crew Name',
      type: 'string',
      initialValue: 'PIONEERS Run Crew',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'shortName',
      title: 'Short Name',
      type: 'string',
      initialValue: 'PIONEERS',
    }),
    defineField({
      name: 'tagline',
      title: 'Tagline',
      type: 'string',
      initialValue: 'Explore. Motivate. Inspire.',
    }),
    defineField({
      name: 'description',
      title: 'Site Description / Mission Summary',
      type: 'text',
      rows: 3,
      initialValue:
        "Boston's first Black and Brown-led running community. Founded in 2017 to make running equitable, accessible, and joyful for all faces and all paces.",
    }),
    defineField({
      name: 'foundedYear',
      title: 'Founded Year',
      type: 'string',
      initialValue: '2017',
    }),
    defineField({
      name: 'location',
      title: 'Home Base / Location',
      type: 'string',
      initialValue: 'Dorchester • Boston, MA',
    }),
    defineField({
      name: 'weeklyRunDay',
      title: 'Weekly Run Day',
      type: 'string',
      initialValue: 'Every Wednesday',
    }),
    defineField({
      name: 'weeklyRunTime',
      title: 'Weekly Run Time',
      type: 'string',
      initialValue: '6:30 PM EST',
    }),
    defineField({
      name: 'weeklyRunLocation',
      title: 'Weekly Run Meetup Spot',
      type: 'string',
      initialValue: 'Dorchester, Boston (Check Heylo / IG for weekly spot)',
    }),
    defineField({
      name: 'weeklyRunDistances',
      title: 'Weekly Run Distance Options',
      type: 'string',
      initialValue: '1, 3, or 5 Miles • All Paces & Walkers Welcome',
    }),
    defineField({
      name: 'contactEmail',
      title: 'General Contact Email',
      type: 'string',
      initialValue: 'crew@pioneersrc.com',
    }),
    defineField({
      name: 'partnershipsEmail',
      title: 'Partnerships & Press Email',
      type: 'string',
      initialValue: 'crew@pioneersrc.com',
    }),
    defineField({
      name: 'storeUrl',
      title: 'PYNRS Store URL',
      type: 'url',
      initialValue: 'https://pynrs.com/pages/pioneers-run-crew',
    }),
    defineField({
      name: 'heyloUrl',
      title: 'Heylo Community URL',
      type: 'url',
      initialValue: 'https://www.heylo.com',
    }),
    defineField({
      name: 'instagramUrl',
      title: 'Instagram URL',
      type: 'url',
      initialValue: 'https://www.instagram.com/pioneersrc/',
    }),
    defineField({
      name: 'stravaClubUrl',
      title: 'Strava Club URL',
      type: 'url',
    }),
    defineField({
      name: 'twentySixTrueUrl',
      title: '26.TRUE Website URL',
      type: 'url',
      initialValue: 'https://26true.com',
    }),
    defineField({
      name: 'venmoHandle',
      title: 'Venmo Handle',
      type: 'string',
      initialValue: '@runcrew',
    }),
    defineField({
      name: 'fiscalSponsorName',
      title: 'Fiscal Sponsor Name',
      type: 'string',
      initialValue: 'Dudley Street Neighborhood Initiative (DSNI)',
    }),
    defineField({
      name: 'donationUrl',
      title: 'Direct Tax-Deductible Donation URL',
      type: 'url',
    }),
    defineField({
      name: 'googleMapsEmbedUrl',
      title: 'Google Maps Embed URL (Contact / Meetup Map)',
      type: 'url',
    }),
  ],
});
