import { BLOG_URL, SITE_ORIGIN } from '../consts';
import { absoluteUrl } from './blog';

export interface Crumb { name: string; href: string }

export const PUBLISHER = {
	'@type': 'Organization',
	name: 'Interpret AI',
	url: SITE_ORIGIN,
	logo: { '@type': 'ImageObject', url: `${SITE_ORIGIN}/blog/favicon.svg` },
};

/** Same-page anchor crumbs (e.g. a topic section) are left out of the structured data. */
export function breadcrumbJsonLd(crumbs: Crumb[]) {
	const items = crumbs.filter((c) => !c.href.includes('#'));
	return {
		'@context': 'https://schema.org',
		'@type': 'BreadcrumbList',
		itemListElement: items.map((c, i) => ({
			'@type': 'ListItem',
			position: i + 1,
			name: c.name,
			item: absoluteUrl(c.href),
		})),
	};
}

export const BLOG_CRUMB: Crumb = { name: 'Blog', href: '/blog/' };
export const BLOG_ID = `${BLOG_URL}#blog`;

/** Page title with the brand appended when it still fits in a search result. */
export function pageTitle(title: string, max = 65): string {
	const branded = `${title} | Interpret AI`;
	return branded.length <= max ? branded : title;
}
