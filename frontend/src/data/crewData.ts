export interface CrewEvent {
  id: string;
  title: string;
  category: 'Weekly Run' | 'Signature Race' | 'Seasonal Series' | 'Community' | string;
  scheduleLabel: string;
  location: string;
  description: string;
  highlights: string[];
  ctaLabel: string;
  ctaUrl: string;
  image?: string;
  featured?: boolean;
  order?: number;
}

export interface Leader {
  id: string;
  name: string;
  role: string;
  status: 'current' | 'past';
  tenure: string;
  bio: string;
  image?: string;
  instagram?: string;
  order?: number;
}

export interface PillarItem {
  number?: number;
  title: string;
  description: string;
  linkUrl?: string;
  linkLabel?: string;
}

export interface MilestoneItem {
  year: string;
  date: string;
  stats: string;
  highlight: string;
  order?: number;
}

export interface Testimonial {
  quote: string;
  author: string;
  role: string;
  year?: string;
}

export interface GalleryImage {
  id: string;
  src: string;
  alt: string;
  caption: string;
  photographer?: string;
  neighborhood: string;
  year: string;
  category: string;
  featuredOnHome?: boolean;
  order?: number;
}

export interface FaqItem {
  question: string;
  answer: string;
  category: string;
  order?: number;
  showOnHome?: boolean;
}

export const crewData = {
  general: {
    name: 'PIONEERS Run Crew',
    shortName: 'PIONEERS',
    tagline: 'Explore. Motivate. Inspire.',
    description:
      "Boston's first Black and Brown-led running community. Founded in 2017 to make running equitable, accessible, and joyful for all faces and all paces.",
    foundedYear: '2017',
    location: 'Dorchester • Boston, MA',
    weeklyRunDay: 'Every Wednesday',
    weeklyRunTime: '6:30 PM EST',
    weeklyRunLocation: 'Dorchester & Boston Neighborhoods (Updates via Heylo)',
    weeklyRunDistances: '1, 3, or 5 Miles • All Paces & Walkers Welcome',
    contactEmail: 'crew@pioneersrc.com',
    partnershipsEmail: 'crew@pioneersrc.com',
    storeUrl: 'https://pynrs.com/pages/pioneers-run-crew',
    heyloUrl: 'https://www.heylo.com',
    instagramUrl: 'https://www.instagram.com/pioneersrc/',
    stravaClubUrl: 'https://www.strava.com',
    twentySixTrueUrl: 'https://26true.com',
    venmoHandle: '@runcrew',
    fiscalSponsorName: 'Dudley Street Neighborhood Initiative (DSNI)',
    donationUrl: 'https://www.zeffy.com/en-US/donation-form/support-26true-marathon-and-half-marathon',
    googleMapsEmbedUrl: '',
  },

  announcement: {
    active: true,
    badge: 'Weekly Run',
    message: 'Join us every Wednesday at 6:30 PM — 1, 3, or 5 miles. All faces, all paces.',
    linkText: 'See Events',
    linkUrl: '/events',
  },

  pillars: [
    {
      number: 1,
      title: 'Explore Our Neighborhoods',
      description:
        "We run through Dorchester, Roxbury, Mattapan, and Jamaica Plain to celebrate Boston's Black and Brown history, culture, and local community hubs.",
      linkUrl: '/about',
      linkLabel: 'Our story & mission',
    },
    {
      number: 2,
      title: 'All Faces. All Paces.',
      description:
        'Every Wednesday night offers 1, 3, and 5-mile options plus walking groups. Community connectedness always comes before pace or finish times.',
      linkUrl: '/events',
      linkLabel: 'View weekly runs',
    },
    {
      number: 3,
      title: 'Crewzer Cohort & Leadership',
      description:
        'Our 6-month Crewzer Cohort equips community members to step up as captains, pace leads, and organizers shaping Boston running culture.',
      linkUrl: '/leadership',
      linkLabel: 'Meet leadership',
    },
    {
      number: 4,
      title: '26.TRUE & Signature Events',
      description:
        'From the Dear Summer Tour and Anniversary 10K/Half to 26.TRUE — Boston’s untimed community marathon — we create spaces where everyone belongs.',
      linkUrl: '/give',
      linkLabel: 'Support the crew',
    },
  ] as PillarItem[],

  events: [
    {
      id: 'weekly-wednesday-run',
      title: 'Weekly Wednesday Crew Run',
      category: 'Weekly Run',
      scheduleLabel: 'Every Wednesday • 6:30 PM',
      location: 'Dorchester / Boston Neighborhoods',
      description:
        'Our foundational weekly meetup bringing together walkers, first-time runners, and marathoners alike. Show up, stretch with the crew, pick your distance, and connect before and after the miles.',
      highlights: ['1, 3, or 5 Mile Options', 'Walkers & All Paces Welcome', 'Bag Drop & Community Warmup'],
      ctaLabel: 'Join on Heylo / Contact',
      ctaUrl: '/contact',
      image: '/images/photos/web/562A6072.jpg',
      featured: true,
      order: 1,
    },
    {
      id: '26-true',
      title: '26.TRUE Marathon & Half Marathon',
      category: 'Signature Race',
      scheduleLabel: 'Spring • Boston, MA',
      location: '100% Inside Boston City Limits',
      description:
        "Created by PIONEERS Run Crew, 26.TRUE is Boston's untimed, community-first marathon and half marathon celebrating Dorchester, Roxbury, Mattapan, and Jamaica Plain — complete with reverse waves, neighborhood cheer zones, and a post-run block party.",
      highlights: ['26.2 & 13.1 Mile Distances', 'Untimed & Reverse Wave Start', 'Neighborhood Cheer Zones'],
      ctaLabel: 'Visit 26true.com',
      ctaUrl: 'https://26true.com',
      image: '/images/photos/web/1Q7A3679.jpg',
      featured: true,
      order: 2,
    },
    {
      id: 'dear-summer-tour',
      title: 'Dear Summer Tour',
      category: 'Seasonal Series',
      scheduleLabel: 'June – August • Weekly Takeovers',
      location: 'Parks & Neighborhoods Across Boston',
      description:
        'Our signature summer series taking the crew on the road to celebrate local parks, music, small businesses, and community landmarks across Boston — from Malcolm X Park in Roxbury to neighborhood pop-ups.',
      highlights: ['June – August Weekly Series', 'Community Park Takeovers', 'Music & Local Partners'],
      ctaLabel: 'Get Summer Updates',
      ctaUrl: '/contact',
      image: '/images/photos/web/1Q7A3259.jpg',
      featured: true,
      order: 3,
    },
    {
      id: 'anniversary-run',
      title: 'PRC Anniversary 10K & Half Marathon',
      category: 'Signature Race',
      scheduleLabel: 'Annual Crew Milestone',
      location: 'Boston, MA',
      description:
        'Each year we celebrate the founding of PIONEERS Run Crew with community 10K and Half Marathon routes honoring how far we have come together since 2017.',
      highlights: ['10K & Half Marathon', 'Community Celebration', 'All Paces Supported'],
      ctaLabel: 'Read Our History',
      ctaUrl: '/about',
      image: '/images/photos/web/562A8170.jpg',
      featured: false,
      order: 4,
    },
    {
      id: 'dot-day-5k',
      title: 'Dot Day 5K & Seasonal Long Runs',
      category: 'Community',
      scheduleLabel: 'Seasonal • Dorchester & Greater Boston',
      location: 'Dorchester, MA',
      description:
        'Neighborhood 5K celebrations, weekend long runs supporting marathon and half-marathon training blocks, and community cheer zones across Boston race weekends.',
      highlights: ['Neighborhood 5K', 'Weekend Long Runs', 'Crew Cheer Stations'],
      ctaLabel: 'Connect With Crew',
      ctaUrl: '/contact',
      image: '/images/photos/web/26true2026©CharlotteTuminelli-3075.jpg',
      featured: false,
      order: 5,
    },
  ] as CrewEvent[],

  leaders: [
    {
      id: 'sidney-baptista',
      name: 'Sidney Baptista',
      role: 'Founder',
      status: 'current',
      tenure: '2017 – Present',
      bio: 'Founded PIONEERS Run Crew in 2017 to make running equitable, accessible, and culturally rooted for Boston’s Black and Brown communities, and later launched the performance streetwear brand PYNRS.',
      instagram: '@sidbap',
      order: 1,
    },
    {
      id: 'aliese-lash',
      name: 'Aliese Lash',
      role: 'Crew Captain & Organizer',
      status: 'current',
      tenure: 'Current Leadership',
      bio: 'Helps guide weekly crew programming, community partnerships, and major events including 26.TRUE while ensuring every new runner feels welcomed on day one.',
      order: 2,
    },
    {
      id: 'barak-soreff',
      name: 'Barak Soreff',
      role: 'Crew Captain & Organizer',
      status: 'current',
      tenure: 'Current Leadership',
      bio: 'Leads route planning, logistics, and community operations across weekly runs and signature Boston events.',
      order: 3,
    },
    {
      id: 'frances-ramirez',
      name: 'Frances Ramirez',
      role: 'Crew Captain & Community Lead',
      status: 'current',
      tenure: 'Current Leadership',
      bio: 'Champions runner experience, storytelling, and inclusive programming across weekly meetups and seasonal series.',
      order: 4,
    },
    {
      id: 'jeremy-guevara',
      name: 'Jeremy Guevara',
      role: 'Crew Captain & Pace Lead',
      status: 'current',
      tenure: 'Current Leadership',
      bio: 'Supports pace groups, route safety, and weekly run coordination so runners and walkers of all speeds move together safely.',
      order: 5,
    },
    {
      id: 'imani-graham',
      name: 'Imani Graham',
      role: 'Crew Captain & Community Lead',
      status: 'current',
      tenure: 'Current Leadership',
      bio: 'Helps steward community onboarding, Crewzer Cohort engagement, and inclusive neighborhood programming.',
      order: 6,
    },
    {
      id: 'jessica-gimbel',
      name: 'Jessica Gimbel',
      role: 'Crew Captain & Organizer',
      status: 'current',
      tenure: 'Current Leadership',
      bio: 'Supports crew events, communications, and community initiatives throughout the Boston running calendar.',
      order: 7,
    },
    {
      id: 'sharon-lee',
      name: 'Sharon Lee',
      role: 'Crew Captain & Organizer',
      status: 'current',
      tenure: 'Current Leadership',
      bio: 'Coordinates volunteer support, event logistics, and community outreach for weekly runs and signature races.',
      order: 8,
    },
    {
      id: 'alumni-captains',
      name: 'Past Crew Captains & Founding Organizers',
      role: 'Alumni Leadership',
      status: 'past',
      tenure: '2017 – 2025',
      bio: 'Honoring the founding captains, pace leads, and Crewzer Cohort alumni whose dedication built PIONEERS Run Crew from a neighborhood meetup into a Boston institution. Manage individual past leader profiles anytime in Sanity Studio.',
      order: 100,
    },
  ] as Leader[],

  milestones: [
    {
      year: '2017',
      date: 'The Beginning',
      stats: 'Founded in Boston',
      highlight:
        "Sidney Baptista launches PIONEERS Run Crew as Boston's first Black and Brown-led running community, centered on Explore, Motivate, and Inspire.",
      order: 1,
    },
    {
      year: '2018–2019',
      date: 'Neighborhood Roots',
      stats: 'Weekly Wednesday Tradition & Dear Summer',
      highlight:
        'Weekly Wednesday 6:30 PM runs and summer park takeovers establish consistent community spaces across Dorchester, Roxbury, and Greater Boston.',
      order: 2,
    },
    {
      year: '2020',
      date: 'Culture Meets Apparel',
      stats: 'PYNRS Performance Streetwear Launches',
      highlight:
        'Born directly from the crew, PYNRS launches to unite technical running apparel with streetwear culture and inclusive representation.',
      order: 3,
    },
    {
      year: '2021',
      date: 'Our City. Our Way.',
      stats: 'Inaugural 26.TRUE Marathon',
      highlight:
        'PIONEERS debuts 26.TRUE, an untimed marathon weaving exclusively through Boston neighborhoods that have historically been overlooked.',
      order: 4,
    },
    {
      year: '2023–Present',
      date: 'Sustaining Leadership',
      stats: 'Crewzer Cohort & 900+ Community Members',
      highlight:
        'Through the 6-month Crewzer Cohort and expanding captain team, PIONEERS continues to cultivate new leaders and welcome hundreds of runners every season.',
      order: 5,
    },
  ] as MilestoneItem[],

  testimonials: [
    {
      quote:
        'Running with PIONEERS changed how I see Boston and how I see myself as a runner. Nobody leaves anyone behind—every Wednesday feels like family.',
      author: 'Wednesday Crew Regular',
      role: 'Dorchester Runner',
    },
    {
      quote:
        'From my very first 1-mile walk-jog to crossing the 26.TRUE finish line, PIONEERS made space for me when I never thought I belonged in distance running.',
      author: 'Crewzer Cohort Member',
      role: 'Boston Community Member',
    },
  ] as Testimonial[],

  gallery: [
    {
      id: 'photo-1',
      src: '/images/photos/web/562A6072.jpg',
      alt: 'PIONEERS Run Crew gathering together in Boston',
      caption: 'All faces, all paces — community huddle before miles in Boston.',
      photographer: 'PIONEERS Media',
      neighborhood: 'Dorchester',
      year: '2026',
      category: 'Crew Runs',
      featuredOnHome: true,
      order: 1,
    },
    {
      id: 'photo-2',
      src: '/images/photos/web/562A8170.jpg',
      alt: 'PIONEERS Run Crew runners moving together through Dorchester',
      caption: 'PIONEERS crew energy moving through the neighborhood.',
      photographer: 'PIONEERS Media',
      neighborhood: 'Dorchester',
      year: '2026',
      category: 'Community',
      featuredOnHome: true,
      order: 2,
    },
    {
      id: 'photo-3',
      src: '/images/photos/web/1Q7A3679.jpg',
      alt: 'Runners smiling along a Boston neighborhood corridor',
      caption: 'Exploring Boston streets together.',
      photographer: 'PIONEERS Media',
      neighborhood: 'Roxbury',
      year: '2026',
      category: '26.TRUE',
      featuredOnHome: true,
      order: 3,
    },
    {
      id: 'photo-4',
      src: '/images/photos/web/1Q7A3259.jpg',
      alt: 'Community cheer squad and celebration',
      caption: 'Neighborhood cheer energy and music on the course.',
      photographer: 'PIONEERS Media',
      neighborhood: 'Roxbury',
      year: '2026',
      category: 'Dear Summer',
      featuredOnHome: true,
      order: 4,
    },
    {
      id: 'photo-5',
      src: '/images/photos/web/26true2026©CharlotteTuminelli-3075.jpg',
      alt: 'Runners celebrating mid-run',
      caption: 'Joy and community connectedness over pace.',
      photographer: '@chartumi_snaps',
      neighborhood: 'Boston',
      year: '2026',
      category: '26.TRUE',
      featuredOnHome: true,
      order: 5,
    },
    {
      id: 'photo-6',
      src: '/images/photos/web/banner.jpg',
      alt: 'Panoramic shot of PIONEERS Run Crew and Boston runners',
      caption: 'Together we run Boston — Our City, Our Way.',
      photographer: '@chartumi_snaps',
      neighborhood: 'Boston',
      year: '2026',
      category: 'Finish Line',
      featuredOnHome: true,
      order: 6,
    },
    {
      id: 'photo-7',
      src: '/images/photos/web/20260418_26.True Marathon_@ShotByEK-187.JPG',
      alt: 'Runners crossing the finish celebration',
      caption: 'Finish line celebration with the crew.',
      photographer: '@ShotByEK',
      neighborhood: 'Boston',
      year: '2026',
      category: 'Finish Line',
      featuredOnHome: false,
      order: 7,
    },
  ] as GalleryImage[],

  faqs: [
    {
      question: 'Do I need to be a fast or experienced runner to join?',
      answer:
        'Not at all. PIONEERS Run Crew is built on **All Faces, All Paces**. Every Wednesday run includes **1-mile, 3-mile, and 5-mile** options, and walkers and first-time runners are always welcome. No one gets left behind.',
      category: 'Weekly Runs',
      showOnHome: true,
      order: 1,
    },
    {
      question: 'When and where does the Weekly Crew Run happen?',
      answer:
        'We meet **every Wednesday at 6:30 PM**. Specific weekly meetup spots, routes, and weather updates are posted on **Heylo** and **Instagram (@pioneersrc)** ahead of each run.',
      category: 'Weekly Runs',
      showOnHome: true,
      order: 2,
    },
    {
      question: 'Is there a cost to run with PIONEERS?',
      answer:
        'Weekly Wednesday runs and seasonal community meetups are **free** to join. Just show up ready to move and meet the crew.',
      category: 'Community & Mission',
      showOnHome: true,
      order: 3,
    },
    {
      question: 'How is PIONEERS Run Crew connected to PYNRS and 26.TRUE?',
      answer:
        '**PIONEERS Run Crew** (founded in 2017) is the Boston running community. **PYNRS** (launched in 2020) is our sister performance streetwear apparel brand, and **26.TRUE** is our annual untimed community marathon and half marathon held 100% within Boston.',
      category: 'Events & Races',
      showOnHome: true,
      order: 4,
    },
  ] as FaqItem[],

  give: {
    headline: 'Support PIONEERS Run Crew',
    subheadline: 'Fueling equitable, accessible running across Boston’s neighborhoods.',
    paragraphs: [
      'PIONEERS Run Crew is committed to keeping weekly programming, community events, and leadership development accessible to everyone in Boston.',
      'Your generosity helps cover community hydration, run-day essentials, Crewzer Cohort programming, and affordable entry fees for signature events like 26.TRUE and our annual celebrations.',
    ],
    venmoHandle: '@runcrew',
    fiscalSponsorName: 'Dudley Street Neighborhood Initiative (DSNI)',
    fiscalSponsorNote:
      'Tax-deductible contributions are processed through our fiscal sponsor, the Dudley Street Neighborhood Initiative (DSNI).',
  },
};
