import rss from '@astrojs/rss';
import { getCollection } from 'astro:content';
import type { APIRoute } from 'astro';

import MarkdownIt from 'markdown-it';
import sanitizeHtml from 'sanitize-html';

const parser = new MarkdownIt();

export const GET = (async ({ site }) => {
  const posts = await getCollection('posts');

  return rss({
    site: site!,
    stylesheet: '/rss/styles.xsl',
    xmlns: {
      media: 'http://search.yahoo.com/mrss/',
    },
    title: 'Astro Blog',
    description: 'A humble Astronaut’s guide to the stars',
    items: posts.map((post) => ({
      title: post.data.title,
      pubDate: post.data.date,
      description: post.data.description,
      link: `/posts/${post.id}/`,
      content: sanitizeHtml(parser.render(post.body!), {
        allowedTags: sanitizeHtml.defaults.allowedTags.concat(['img']),
      }),
      customData: `<media:content
        type="image/${post.data.image.format}"
        width="${post.data.image.width}"
        height="${post.data.image.height}"
        medium="image"
        url="${site + post.data.image.src}" />`,
    })),
    customData: `<language>en-us</language>`,
  });
}) satisfies APIRoute;
