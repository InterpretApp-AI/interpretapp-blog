// Social-card and header images for guide pages, by use case.
import type { ImageMetadata } from 'astro';
import broadcast from '../assets/blog/hero-broadcast.png';
import churches from '../assets/blog/hero-churches.png';
import legal from '../assets/blog/hero-legal.png';
import liveTranslation from '../assets/blog/hero-live-translation.png';
import meeting from '../assets/blog/hero-meeting.png';
import students from '../assets/blog/hero-students.png';

export const GUIDE_IMAGES: Record<string, { src: ImageMetadata; alt: string }> = {
	'church-services': { src: churches, alt: 'Congregation seated in church pews, several people following along on phones' },
	'medical-appointments': { src: liveTranslation, alt: 'People around a laptop running Interpret AI' },
	'legal-and-court': { src: legal, alt: 'Laptop running Interpret AI on a desk beside law books' },
	'business-meetings': { src: meeting, alt: 'Laptop with Interpret AI open on a conference-room table' },
	'live-events': { src: broadcast, alt: 'Interpret AI broadcast session showing a live transcript with speaker labels' },
	classrooms: { src: students, alt: 'Students in a lecture hall using laptops and phones' },
	'community-organizations': { src: liveTranslation, alt: 'People around a laptop running Interpret AI' },
};
