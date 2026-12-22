import { readFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';

const config = {
  host: 'www.fodderax.com',
  key: 'e5a9de6e8757d7a45e2b3da3b8a95fb3',
  keyLocation: 'https://www.fodderax.com/e5a9de6e8757d7a45e2b3da3b8a95fb3.txt',
};
const origin = 'https://' + config.host;
const excluded = new Set([
  '/service/', '/404/', '/thank-you/', '/ar/thank-you/', '/ru/thank-you/',
  '/lp/chaff-cutter/', '/t00-global/',
]);

function canonical(value) {
  let url, path;
  try {
    const raw = value.trim();
    if (!/^(?:https?:\/\/|\/(?!\/))/i.test(raw)) return;
    url = new URL(raw, origin);
    if (![config.host, 'fodderax.com'].includes(url.hostname) ||
        url.port || url.username || url.password) return;
    path = decodeURIComponent(url.pathname).replace(/\/+/g, '/').replace(/\/index\.html$/i, '/');
  } catch {
    return;
  }
  if (!path.endsWith('/')) path += '/';
  // Public pages have directory URLs. Reject files (verification, keys, assets)
  // and reserved namespaces, including 404.html and yandex_*.html.
  if (!/^\/(?:[a-z0-9-]+\/)*$/.test(path) || excluded.has(path) ||
      /^\/(?:service|api|lp|images|downloads|media|fonts|vendor)\//.test(path)) return;
  return origin + path;
}

// Read the site's URL set or its local Astro sitemap index. Never fetch a sitemap.
async function sitemap(file, allowIndex = true) {
  const xml = (await readFile(file, 'utf8')).replace(/<!--[\s\S]*?-->/g, '');
  const locations = Array.from(xml.matchAll(/<loc\b[^>]*>([\s\S]*?)<\/loc>/gi), match =>
    match[1].trim().replace(/^<!\[CDATA\[([\s\S]*)\]\]>$/, '$1').replaceAll('&amp;', '&'));
  if (/<urlset\b/i.test(xml)) return locations;
  if (!allowIndex || !/<sitemapindex\b/i.test(xml)) throw Error('Expected a local sitemap XML file');
  const urls = [];
  for (const loc of locations) {
    const part = new URL(loc, origin);
    if (part.origin !== origin || !/^\/sitemap-\d+\.xml$/.test(part.pathname)) {
      throw Error('Unexpected sitemap index entry');
    }
    urls.push(...await sitemap(join(dirname(file), part.pathname.slice(1)), false));
  }
  return urls;
}

async function main(args) {
  const dryRun = args.includes('--dry-run');
  args = args.filter(arg => arg !== '--dry-run');
  const fromFile = args[0] === '--from-sitemap';
  if (!args.length || (fromFile && args.length !== 2) ||
      args.slice(fromFile ? 1 : 0).some(value => value.startsWith('-'))) {
    throw Error('Usage: node scripts/push-indexnow.mjs [--dry-run] (URL... | --from-sitemap PATH)');
  }
  const urls = fromFile ? await sitemap(args[1]) : args;
  const urlList = [...new Set(urls.map(canonical).filter(Boolean))];
  const body = JSON.stringify({ ...config, urlList }, null, 2);
  if (dryRun) {
    console.log(body);
    return;
  }
  if (!urlList.length || urlList.length > 10000) throw Error('Expected 1 to 10000 eligible URLs');
  const result = await fetch('https://api.indexnow.org/indexnow', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
    body,
    redirect: 'error',
    signal: AbortSignal.timeout(30000),
  });
  const summary = (await result.text()).replace(/\s+/g, ' ').trim().slice(0, 512);
  console.log('HTTP', result.status, result.statusText, summary);
  if (!result.ok) process.exitCode = 1;
}

main(process.argv.slice(2)).catch(error => {
  console.error(error.message);
  process.exitCode = 1;
});
