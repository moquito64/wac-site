import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { getPosts } from '../../lib/posts';

export async function GET(context: APIContext) {
  // Only dated posts go in the feed; undated ones exist on previews only.
  const posts = (await getPosts()).filter((post) => post.data.date);
  return rss({
    title: 'Sebastian Javier Blanchette · Writings',
    description: 'Notes on home labs, self-hosting, automation and the tools I build.',
    site: context.site!,
    items: posts.map((post) => ({
      title: post.data.title,
      description: post.data.description,
      pubDate: post.data.date,
      categories: post.data.tags,
      link: `/blog/${post.id}/`,
    })),
  });
}
