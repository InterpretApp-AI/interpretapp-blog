// Legacy feed path (dist/rss.xml). The public feed is /blog/rss.xml.
import { blogFeed } from '../lib/rss';
export const GET = (context) => blogFeed(context);
