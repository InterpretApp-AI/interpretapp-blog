import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { CATEGORY_SLUGS } from './data/topics';

const blog = defineCollection({
	// Load Markdown and MDX files in the `src/content/blog/` directory.
	loader: glob({ base: './src/content/blog', pattern: '**/*.{md,mdx}' }),
	// Type-check frontmatter using a schema
	schema: ({ image }) =>
		z.object({
			title: z.string(),
			description: z.string(),
			// Transform string to Date object
			pubDate: z.coerce.date(),
			updatedDate: z.coerce.date().optional(),
			heroImage: z.optional(image()),
			// Describes the hero image for screen readers and image search.
			heroAlt: z.string().optional(),
			// One of the topics in src/data/topics.ts; drives browsing and related posts.
			category: z.enum(CATEGORY_SLUGS).optional(),
			author: z.string().optional(),
		}),
});

export const collections = { blog };
