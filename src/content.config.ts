import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

/* ---------- shared reusable schemas ---------- */

const image = () =>
  z.object({
    src: z.string(),
    alt: z.string().default(''),
  });

const youtube = z.string().url().optional().or(z.literal('')).optional();

/* ---------- site settings (singleton) ---------- */

const siteSettings = defineCollection({
  loader: glob({ pattern: 'settings.{yml,yaml,json}', base: './src/content/site' }),
  schema: z.object({
    brandName: z.string().default('Access Green'),
    villaBrandName: z.string().default('Villa Access Green'),
    domain: z.string().default('https://villaaccessgreen.com'),
    phone: z.string(),
    officeTelephone: z.string().optional(),
    whatsapp: z.string(), // digits only, e.g. 94763711177
    email: z.string(),
    address: z.string(),
    sinhalaTagline: z.string(),
    sinhalaFooter: z.string(),
    social: z.object({
      facebook: z.string().optional(),
      instagram: z.string().optional(),
      tiktok: z.string().optional(),
      youtube: z.string().optional(),
    }).default({}),
    ratingBadges: z.object({
      show: z.boolean().default(false),
      tripadvisor: z.number().optional(),
      google: z.number().optional(),
      bookingcom: z.number().optional(),
      airbnb: z.number().optional(),
    }).default({ show: false }),
    web3formsKeyNote: z.string().optional(),
  }),
});

/* ---------- villa singleton content (sections of the /villa page) ---------- */

const villa = defineCollection({
  loader: glob({ pattern: '*.{yml,yaml,json}', base: './src/content/villa' }),
  schema: z.object({
    section: z.string(),
    data: z.any(),
  }),
});

/* ---------- tourism and construction promotions ---------- */

const advertisements = defineCollection({
  loader: glob({ pattern: '*.yml', base: './src/content/advertisements' }),
  schema: z.object({
    heading: z.string(),
    intro: z.string(),
    title: z.string(),
    items: z.array(z.object({
      image: image(),
      caption: z.string(),
    })),
  }),
});

/* ---------- tours ---------- */

const tours = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/tours' }),
  schema: z.object({
    title: z.string(),
    slug: z.string(),
    excerpt: z.string(),
    duration: z.string(),
    priceText: z.string(),
    heroImage: image(),
    gallery: z.array(image()).default([]),
    youtube: youtube,
    featured: z.boolean().default(false),
    order: z.number().default(0),
    placeholder: z.boolean().default(true),
    draft: z.boolean().default(false),
  }),
});

/* ---------- construction projects ---------- */

const projects = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    slug: z.string(),
    category: z.enum(['new-build', 'renovation', 'villa-hotel', 'interior-landscaping', 'project-management']),
    location: z.string(),
    year: z.string(),
    excerpt: z.string(),
    heroImage: image(),
    gallery: z.array(image()).default([]),
    youtube: youtube,
    featured: z.boolean().default(false),
    order: z.number().default(0),
    placeholder: z.boolean().default(true),
    draft: z.boolean().default(false),
  }),
});

/* ---------- construction + tourism services ---------- */

const services = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/services' }),
  schema: z.object({
    title: z.string(),
    group: z.enum(['tourism', 'construction']),
    icon: z.string().default('leaf'),
    summary: z.string(),
    order: z.number().default(0),
    placeholder: z.boolean().default(true),
  }),
});

/* ---------- reviews ---------- */

const reviews = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx,yml,yaml,json}', base: './src/content/reviews' }),
  schema: z.object({
    name: z.string(),
    source: z.enum(['Tripadvisor', 'Google', 'Booking.com', 'Airbnb', 'Direct']),
    rating: z.number().min(1).max(5),
    text: z.string(),
    date: z.coerce.date(),
    published: z.boolean().default(true),
  }),
});

/* ---------- gallery images (villa groups + tourism + construction) ---------- */

const gallery = defineCollection({
  loader: glob({ pattern: '**/*.{yml,yaml,json}', base: './src/content/gallery' }),
  schema: z.object({
    group: z.string(),
    category: z.enum(['villa', 'tourism', 'construction']),
    image: image(),
    order: z.number().default(0),
  }),
});

/* ---------- flat markdown pages (about / legal placeholders) ---------- */

const pages = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/pages' }),
  schema: z.object({
    title: z.string(),
    description: z.string().optional(),
  }),
});

export const collections = {
  site: siteSettings,
  villa,
  advertisements,
  tours,
  projects,
  services,
  reviews,
  gallery,
  pages,
};
