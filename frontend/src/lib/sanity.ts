import { createClient } from '@sanity/client';
import { createImageUrlBuilder } from '@sanity/image-url';
import type { SanityImageSource } from '@sanity/image-url/lib/types/types';
import { crewData as localCrewData } from '../data/crewData';

export const projectId = import.meta.env.PUBLIC_SANITY_PROJECT_ID || 'ik803wa8';
export const dataset = import.meta.env.PUBLIC_SANITY_DATASET || 'production';
export const apiVersion = '2024-01-01';

export const isSanityConfigured = Boolean(projectId && projectId !== 'your-project-id');

export const sanityClient = isSanityConfigured
  ? createClient({
      projectId,
      dataset,
      apiVersion,
      useCdn: false,
    })
  : null;

const builder = isSanityConfigured && sanityClient ? createImageUrlBuilder(sanityClient) : null;

export function urlFor(source: SanityImageSource) {
  if (!builder) return null;
  return builder.image(source);
}

let cachedPromise: Promise<typeof localCrewData> | null = null;
let lastFetchTime = 0;
const DEV_CACHE_TTL_MS = 2000;

/**
 * Fetch crew data from Sanity if configured; otherwise gracefully return local static crewData.
 */
export async function getCrewData(): Promise<typeof localCrewData> {
  if (!isSanityConfigured || !sanityClient) {
    return localCrewData;
  }

  const now = Date.now();
  if (cachedPromise) {
    if (import.meta.env.PROD) {
      return cachedPromise;
    }
    if (now - lastFetchTime < DEV_CACHE_TTL_MS) {
      return cachedPromise;
    }
  }

  lastFetchTime = now;
  cachedPromise = (async () => {
    try {
      const [
        siteSettings,
        announcementBanner,
        crewEvents,
        leaders,
        pillars,
        milestones,
        testimonials,
        gallery,
        faqs,
      ] = await Promise.all([
        sanityClient.fetch(`*[_type == "siteSettings"][0]`),
        sanityClient.fetch(`*[_type == "announcementBanner"][0]`),
        sanityClient.fetch(`*[_type == "crewEvent"] | order(order asc)`),
        sanityClient.fetch(`*[_type == "leader"] | order(order asc)`),
        sanityClient.fetch(`*[_type == "pillar"] | order(number asc)`),
        sanityClient.fetch(`*[_type == "milestone"] | order(order asc)`),
        sanityClient.fetch(`*[_type == "testimonial"]`),
        sanityClient.fetch(`*[_type == "galleryPhoto"] | order(order asc)`),
        sanityClient.fetch(`*[_type == "faq"] | order(order asc, _createdAt asc)`),
      ]);

      return {
        ...localCrewData,
        general: siteSettings
          ? {
              ...localCrewData.general,
              name: siteSettings.name || localCrewData.general.name,
              shortName: siteSettings.shortName || localCrewData.general.shortName,
              tagline: siteSettings.tagline || localCrewData.general.tagline,
              description: siteSettings.description || localCrewData.general.description,
              foundedYear: siteSettings.foundedYear || localCrewData.general.foundedYear,
              location: siteSettings.location || localCrewData.general.location,
              weeklyRunDay: siteSettings.weeklyRunDay || localCrewData.general.weeklyRunDay,
              weeklyRunTime: siteSettings.weeklyRunTime || localCrewData.general.weeklyRunTime,
              weeklyRunLocation: siteSettings.weeklyRunLocation || localCrewData.general.weeklyRunLocation,
              weeklyRunDistances: siteSettings.weeklyRunDistances || localCrewData.general.weeklyRunDistances,
              contactEmail: siteSettings.contactEmail || localCrewData.general.contactEmail,
              partnershipsEmail: siteSettings.partnershipsEmail || localCrewData.general.partnershipsEmail,
              storeUrl: siteSettings.storeUrl || localCrewData.general.storeUrl,
              heyloUrl: siteSettings.heyloUrl || localCrewData.general.heyloUrl,
              instagramUrl: siteSettings.instagramUrl || localCrewData.general.instagramUrl,
              stravaClubUrl: siteSettings.stravaClubUrl || localCrewData.general.stravaClubUrl,
              twentySixTrueUrl: siteSettings.twentySixTrueUrl || localCrewData.general.twentySixTrueUrl,
              fiscalSponsorName: siteSettings.fiscalSponsorName || localCrewData.general.fiscalSponsorName,
              donationUrl: siteSettings.donationUrl || localCrewData.general.donationUrl,
              googleMapsEmbedUrl: siteSettings.googleMapsEmbedUrl || localCrewData.general.googleMapsEmbedUrl,
            }
          : localCrewData.general,

        announcement: announcementBanner
          ? {
              active: Boolean(announcementBanner.enabled),
              badge: announcementBanner.tag || localCrewData.announcement.badge,
              message: announcementBanner.message || localCrewData.announcement.message,
              linkText: announcementBanner.linkText || localCrewData.announcement.linkText,
              linkUrl: announcementBanner.linkUrl || localCrewData.announcement.linkUrl,
            }
          : localCrewData.announcement,

        events:
          crewEvents && crewEvents.length > 0
            ? crewEvents.map((ev: any, idx: number) => {
                const localMatch =
                  localCrewData.events.find((le) => le.title.toLowerCase() === (ev.title || '').toLowerCase()) ||
                  localCrewData.events[idx];
                return {
                  id: ev._id || `event-${idx + 1}`,
                  title: ev.title || 'Crew Event',
                  category: ev.category || 'Community',
                  scheduleLabel: ev.scheduleLabel || '',
                  location: ev.location || 'Boston, MA',
                  description: ev.description || '',
                  highlights: Array.isArray(ev.highlights) ? ev.highlights : [],
                  ctaLabel: ev.ctaLabel || 'Learn More',
                  ctaUrl: ev.ctaUrl || '/contact',
                  image:
                    builder && ev.image
                      ? builder.image(ev.image).width(1200).url()
                      : localMatch?.image,
                  photographer: ev.photographer || '',
                  logo: builder && ev.logo ? builder.image(ev.logo).width(600).url() : undefined,
                  featured: Boolean(ev.featured),
                  order: typeof ev.order === 'number' ? ev.order : idx + 1,
                };
              })
            : localCrewData.events,

        leaders:
          leaders && leaders.length > 0
            ? leaders.map((l: any, idx: number) => ({
                id: l._id || `leader-${idx + 1}`,
                name: l.name || 'Crew Leader',
                role: l.role || 'Captain',
                status: l.status === 'past' ? 'past' : 'current',
                tenure: l.tenure || '',
                bio: l.bio || '',
                image: builder && l.image ? builder.image(l.image).width(1000).url() : undefined,
                photographer: l.photographer || '',
                order: typeof l.order === 'number' ? l.order : idx + 1,
              }))
            : localCrewData.leaders,

        pillars:
          pillars && pillars.length > 0
            ? pillars.map((p: any) => ({
                number: p.number,
                title: p.title,
                description: p.description,
                linkUrl: p.linkUrl === 'custom' && p.customLinkUrl ? p.customLinkUrl : p.linkUrl || '/about',
                linkLabel: p.linkLabel || 'Learn more',
              }))
            : localCrewData.pillars,

        milestones: milestones && milestones.length > 0 ? milestones : localCrewData.milestones,
        testimonials: testimonials && testimonials.length > 0 ? testimonials : localCrewData.testimonials,
        faqs: faqs && faqs.length > 0 ? faqs : localCrewData.faqs,

        gallery:
          gallery && gallery.length > 0
            ? gallery.map((item: any, idx: number) => ({
                id: item._id || `photo-${idx + 1}`,
                src: builder && item.image ? builder.image(item.image).width(1600).url() : '',
                alt: item.caption || 'PIONEERS Run Crew Photo',
                caption: item.caption || '',
                year: item.year || '2026',
                category: item.category || 'Crew Runs',
                neighborhood: item.neighborhood || 'Boston',
                photographer: item.photographer || '',
                featuredOnHome: Boolean(item.featuredOnHome),
                order: typeof item.order === 'number' ? item.order : idx + 1,
              }))
            : localCrewData.gallery,
      };
    } catch (error) {
      console.warn('[Sanity] Failed to fetch CMS content, falling back to local crewData.ts:', error);
      return localCrewData;
    }
  })();

  return cachedPromise;
}
