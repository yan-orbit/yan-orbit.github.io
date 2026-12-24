import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { getPosts } from '../data/posts';

export async function GET(context: APIContext) {
  return rss({
    title: 'Yan Zhang',
    description: 'Writing by Yan Zhang.',
    site: context.site!,
    items: (await getPosts()).map((p) => ({
      title: p.data.title, description: p.data.description, pubDate: p.data.date, link: `/blog/${p.id}/`,
    })),
  });
}
