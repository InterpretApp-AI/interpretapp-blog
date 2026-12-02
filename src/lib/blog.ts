import { getCollection, type CollectionEntry } from 'astro:content';
import { SITE_ORIGIN } from '../consts';

export type Post = CollectionEntry<'blog'>;

export async function getSortedPosts(): Promise<Post[]> {
	return (await getCollection('blog')).sort(
		(a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf(),
	);
}

export function readingTime(body?: string): number {
	const words = body?.trim().split(/\s+/).length ?? 0;
	return Math.max(1, Math.round(words / 200));
}

export function postHref(post: Post): string {
	return `/blog/${post.id}/`;
}

/**
 * The public URL path of the page being rendered.
 * Pages live under src/pages/blog/ and the site also has base '/blog', so
 * Astro reports paths like /blog/blog/foo/. The public path is /blog/foo/.
 */
export function publicPath(pathname: string): string {
	return pathname.replace(/^\/blog\/blog(\/|$)/, '/blog/');
}

export function absoluteUrl(path: string): string {
	return new URL(path, SITE_ORIGIN).toString();
}

/** Up to `count` posts: same topic first, then the most recent others. */
export function relatedPosts(current: Post, all: Post[], count = 3): Post[] {
	const others = all.filter((p) => p.id !== current.id);
	const same = others.filter((p) => current.data.category && p.data.category === current.data.category);
	const rest = others.filter((p) => !same.includes(p));
	return [...same, ...rest].slice(0, count);
}
