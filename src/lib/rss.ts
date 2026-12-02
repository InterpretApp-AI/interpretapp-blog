import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { BLOG_URL, SITE_DESCRIPTION, SITE_TITLE } from '../consts';
import { topicFor } from '../data/topics';
import { getSortedPosts } from './blog';

export async function blogFeed(_context: APIContext) {
	const posts = await getSortedPosts();
	return rss({
		title: SITE_TITLE,
		description: SITE_DESCRIPTION,
		site: BLOG_URL,
		items: posts.map((post) => ({
			title: post.data.title,
			description: post.data.description,
			pubDate: post.data.pubDate,
			link: `${BLOG_URL}${post.id}/`,
			categories: topicFor(post.data.category) ? [topicFor(post.data.category)!.label] : undefined,
		})),
		customData: '<language>en-us</language>',
	});
}
