// RSS feed with both sections, so people (and readers like Feedly)
// can follow new posts without you having to announce them.
import rss from '@astrojs/rss';
import { SITE } from '../site';
import { getPosts, postUrl } from '../lib/posts';

export async function GET(context) {
  const articles = (await getPosts('articles')).map((p) => ({ p, s: 'articles' }));
  const thoughts = (await getPosts('thoughts')).map((p) => ({ p, s: 'thoughts' }));
  const items = [...articles, ...thoughts]
    .filter(({ p }) => !p.data.draft)
    .sort((a, b) => b.p.data.date.valueOf() - a.p.data.date.valueOf())
    .map(({ p, s }) => ({
      title: p.data.title,
      description: p.data.description,
      pubDate: p.data.date,
      link: postUrl(s, p.id),
    }));

  return rss({
    title: SITE.name,
    description: SITE.description,
    site: context.site,
    items,
  });
}
