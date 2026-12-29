import type { APIRoute } from 'astro';
import { NEWS_ARTICLES } from '../data/news';

function xml(text: string) {
  return text.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;').replaceAll("'", '&apos;');
}

export const GET: APIRoute = ({ site }) => {
  const base = new URL(import.meta.env.BASE_URL.replace(/\/$/, '') + '/', site);
  const url = (path: string) => xml(new URL(path, base).href);
  const items = NEWS_ARTICLES.map(article => {
    const link = url(`news/${article.slug}/`);
    return `    <item>
      <title>${xml(article.title)}</title>
      <link>${link}</link>
      <guid isPermaLink="true">${link}</guid>
      <pubDate>${new Date(article.date).toUTCString()}</pubDate>
      <category>${xml(article.categoryLabel)}</category>
      <description>${xml(article.excerpt)}</description>
      <media:content url="${url(`images/og/news-${article.slug}.jpg`)}" type="image/jpeg" medium="image" />
    </item>`;
  });
  const feed = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom" xmlns:media="http://search.yahoo.com/mrss/">
  <channel>
    <title>Technical &amp; Buying Guides | Fodderax</title>
    <link>${url('news/')}</link>
    <description>Feed mill and ranch machinery buying guides, sizing checklists, voltage notes and equipment dispatch updates from Fodderax.</description>
    <language>en</language>
    <atom:link href="${url('rss.xml')}" rel="self" type="application/rss+xml" />
${items.join('\n')}
  </channel>
</rss>
`;
  return new Response(feed, { headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' } });
};
