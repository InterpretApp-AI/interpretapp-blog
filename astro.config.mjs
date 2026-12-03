// @ts-check

import { readdirSync, readFileSync } from 'node:fs';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import { defineConfig } from 'astro/config';

// Guide pairs without their own notes are noindex (see src/data/guideNotes.ts),
// so they stay out of the sitemap too. Keys look like 'church-services/spanish'.
const guideNotesSrc = readFileSync(new URL('./src/data/guideNotes.ts', import.meta.url), 'utf8');
const indexedGuides = new Set(
	[...guideNotesSrc.matchAll(/^\t'([a-z-]+)\/([a-z-]+)': \{/gm)].map(
		([, useCase, lang]) => `live-${lang}-translation-for-${useCase}`,
	),
);
const isUnindexedGuide = (page) => {
	const m = page.match(/\/guides\/(live-[a-z-]+)\/$/);
	return Boolean(m) && !indexedGuides.has(m[1]);
};

const SITE = 'https://interpretapp.ai';

// lastmod for each post, read from frontmatter (updatedDate, else pubDate).
const postDir = new URL('./src/content/blog/', import.meta.url);
const lastmod = new Map(
	readdirSync(postDir)
		.filter((f) => /\.mdx?$/.test(f))
		.map((f) => {
			const src = readFileSync(new URL(f, postDir), 'utf8');
			const date = (src.match(/^updatedDate:\s*"?([^"\n]+)"?/m) ?? src.match(/^pubDate:\s*"?([^"\n]+)"?/m))?.[1];
			return [`${SITE}/blog/${f.replace(/\.mdx?$/, '')}/`, date ? new Date(date).toISOString() : undefined];
		}),
);

// https://astro.build/config
export default defineConfig({
	site: SITE,
	base: '/blog',
	integrations: [
		mdx(),
		sitemap({
			// Leave out the root redirect (duplicates /blog/) and the unused
			// starter About page, which is not reachable at /blog/about/.
			filter: (page) =>
				page !== `${SITE}/blog/` && !page.startsWith(`${SITE}/blog/about`) && !isUnindexedGuide(page),
			// base:'/blog' + pages living under src/pages/blog/ double-prefixes
			// generated URLs; collapse to the real public path.
			serialize(item) {
				item.url = item.url.replace('/blog/blog/', '/blog/');
				const mod = lastmod.get(item.url);
				if (mod) item.lastmod = mod;
				return item;
			},
		}),
	],
});
