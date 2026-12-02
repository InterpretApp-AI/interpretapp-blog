// Topics used to group blog posts on the index and to pick related posts.
// `guides` points at the matching section of the live translation guides hub.

export const CATEGORY_SLUGS = [
	'live-translation',
	'meetings',
	'churches-events',
	'legal',
	'product',
] as const;

export type CategorySlug = (typeof CATEGORY_SLUGS)[number];

export interface Topic {
	slug: CategorySlug;
	label: string;
	blurb: string;
	guides?: { label: string; href: string };
}

export const TOPICS: Topic[] = [
	{
		slug: 'live-translation',
		label: 'Live translation',
		blurb: 'Understand and be understood across languages, in real time.',
		guides: { label: 'Live translation guides by language', href: '/blog/guides/' },
	},
	{
		slug: 'meetings',
		label: 'Meetings & transcripts',
		blurb: 'Transcribe, translate, summarize and share what was said.',
		guides: { label: 'Guides for business meetings', href: '/blog/guides/#business-meetings' },
	},
	{
		slug: 'churches-events',
		label: 'Churches & events',
		blurb: 'Live captions and translation for an audience on their own phones.',
		guides: { label: 'Guides for church services', href: '/blog/guides/#church-services' },
	},
	{
		slug: 'legal',
		label: 'Legal',
		blurb: 'Transcription and translation for law firms and legal settings.',
		guides: { label: 'Guides for legal and court settings', href: '/blog/guides/#legal-and-court' },
	},
	{
		slug: 'product',
		label: 'Product updates',
		blurb: 'New features, apps and security news from Interpret AI.',
	},
];

export function topicFor(slug?: string): Topic | undefined {
	return TOPICS.find((t) => t.slug === slug);
}
