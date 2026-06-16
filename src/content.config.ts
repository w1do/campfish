// Campfish Content Configuration
import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const locations = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/locations' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    image: z.string(),
    category: z.string(),
    rating: z.number().min(0).max(5),
    region: z.string(),
    coordinates: z
      .object({
        lat: z.number(),
        lng: z.number(),
      })
      .optional(),
    featured: z.boolean().default(false),
    fish: z.array(z.string()).default([]),
    tackle: z.array(z.string()).default([]),
    popularity: z.enum(['активное', 'менее активное', 'сверх популярное']).optional(),
    likes: z.number().default(0),
    water: z.array(z.string()).default([]),
  }),
});

const reports = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/reports' }),
  schema: z.object({
    title: z.string(),
    locationId: z.string(),
    author: z.string(),
    date: z.coerce.date(),
    image: z.string().optional(),
    fish: z.array(z.string()),
  }),
});

const events = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/events' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    shortDescription: z.string().optional(),
    date: z.coerce.date(),
    location: z.string(),
    image: z.string(),
    type: z.enum(['Соревнование', 'Выезд', 'Фестиваль', 'Поход', 'Рыбалка', 'Оффроуд']),
    views: z.number().default(0),
    icon: z.enum(['fire', 'fish', 'mountain', 'tree', 'maple-leaf']).optional(),
    cost: z.string().default('Бесплатно'),
  }),
});

const faq = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/faq' }),
  schema: z.object({
    question: z.string(),
    answer: z.string(),
    category: z.string(),
  }),
});

const market = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/market' }),
  schema: z.object({
    title: z.string(),
    price: z.number(),
    category: z.string(),
    city: z.string(),
    contact: z.string(),
    image: z.string().optional(),
  }),
});

const regions = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/regions' }),
  schema: z.object({
    id: z.string(),
    title: z.string(),
    pointsCount: z.number(),
    mainFish: z.array(z.string()),
    image: z.string(),
  }),
});

export const collections = {
  locations: locations,
  reports: reports,
  events: events,
  faq: faq,
  market: market,
  regions: regions,
};
