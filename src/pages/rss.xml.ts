import rss from '@astrojs/rss';
import { getCollection } from 'astro:content';
import type { APIRoute } from 'astro';

export const GET = (async ({ site }) => {
  const posts = await getCollection('posts');

  return rss({
    stylesheet: '/rss/styles.xsl',
    title: 'Astro Blog',
    description: 'A humble Astronaut’s guide to the stars',
    site: site ?? '',
    items: posts.map((post) => ({
      title: post.data.title,
      pubDate: post.data.date,
      description: post.data.description,
      link: `/posts/${post.id}/`,
    })),
    customData: `<language>en-us</language>`,
  });
}) satisfies APIRoute;
