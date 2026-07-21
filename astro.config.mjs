// @ts-check

import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
	site: 'https://interpretapp.ai',
	base: '/blog',
	integrations: [
		mdx(),
		// base:'/blog' + pages living under src/pages/blog/ double-prefixes
		// generated URLs; collapse to the real public path.
		sitemap({
			serialize(item) {
				item.url = item.url.replace('/blog/blog/', '/blog/');
				return item;
			},
		}),
	],
});
