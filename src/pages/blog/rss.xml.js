import rss from '@astrojs/rss';
import { getCollection } from 'astro:content';
import { sortDesc, isLive } from '../../lib/blog.js';

export async function GET(context) {
  const posts = sortDesc(isLive(await getCollection('blog'), import.meta.env.DEV)).slice(0, 20);
  return rss({
    title: 'Blog PPAI',
    description: 'Catatan praktis memakai AI untuk usaha kecil Indonesia.',
    site: context.site,
    items: posts.map((p) => ({
      title: p.data.title,
      description: p.data.description,
      pubDate: p.data.pubDate,
      link: `/blog/${p.id}/`,
      categories: [p.data.category],
    })),
    customData: '<language>id</language>',
  });
}
