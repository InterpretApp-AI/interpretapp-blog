// Public feed at https://interpretapp.ai/blog/rss.xml
import { blogFeed } from '../../lib/rss';
export const GET = (context) => blogFeed(context);
