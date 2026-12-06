import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const slug = (process.argv[2] || '').trim();
if (!slug) {
  console.error('Usage: node verify-news-article.mjs <slug>');
  process.exit(1);
}

const scriptDir = path.dirname(fileURLToPath(import.meta.url));
const siteDir = path.resolve(scriptDir, '..');
const distDir = path.join(siteDir, 'dist');
const publicDir = path.join(siteDir, 'public');

const failures = [];

const decodeHtml = (s) =>
  s
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'");

const articleHtmlPath = path.join(distDir, 'news', slug, 'index.html');
if (!fs.existsSync(articleHtmlPath)) {
  failures.push(`Missing built HTML: ${articleHtmlPath}`);
}

const html = fs.existsSync(articleHtmlPath)
  ? fs.readFileSync(articleHtmlPath, 'utf8')
  : '';

let titleText = '';
let descText = '';
if (html) {
  const titleMatch = html.match(/<title[^>]*>([\s\S]*?)<\/title>/i);
  titleText = titleMatch ? decodeHtml(titleMatch[1].trim()) : '';
  if (!titleText) {
    failures.push('Missing <title> tag');
  } else if (titleText.length > 60) {
    failures.push(`<title> exceeds 60 chars (${titleText.length}): ${titleText}`);
  }

  const descMatch = html.match(
    /<meta\s+name=["']description["']\s+content=["']([\s\S]*?)["']\s*\/?>/i,
  ) ||
    html.match(
      /<meta\s+content=["']([\s\S]*?)["']\s+name=["']description["']\s*\/?>/i,
    );
  descText = descMatch ? decodeHtml(descMatch[1].trim()) : '';
  if (!descText) {
    failures.push('Missing meta description');
  } else if (descText.length > 160) {
    failures.push(`Meta description exceeds 160 chars (${descText.length})`);
  }

  if (!/<h1[\s>]/i.test(html)) {
    failures.push('Missing <h1> tag');
  }

  if (!html.includes('"@type":"Article"') && !html.includes('"@type": "Article"')) {
    failures.push('Missing Article JSON-LD');
  }
  if (
    !html.includes('"@type":"BreadcrumbList"') &&
    !html.includes('"@type": "BreadcrumbList"')
  ) {
    failures.push('Missing BreadcrumbList JSON-LD');
  }

  const urlRegex = /\b(?:href|src)=["'](\/[^"']*)["']/gi;
  const checkedPaths = new Set();
  const brokenRefs = [];
  for (const m of html.matchAll(urlRegex)) {
    const rawRef = m[1];
    if (rawRef.startsWith('//') || rawRef.startsWith('/api/')) continue;
    const cleanRef = rawRef.split('#')[0].split('?')[0];
    if (!cleanRef || checkedPaths.has(cleanRef)) continue;
    checkedPaths.add(cleanRef);

    const rel = cleanRef.replace(/^\/+/, '');
    if (!rel) {
      if (!fs.existsSync(path.join(distDir, 'index.html'))) {
        brokenRefs.push(cleanRef);
      }
      continue;
    }

    const asFile = path.join(distDir, rel);
    const asIndex = path.join(distDir, rel, 'index.html');
    const exists =
      (fs.existsSync(asFile) && fs.statSync(asFile).isFile()) ||
      (fs.existsSync(asIndex) && fs.statSync(asIndex).isFile());
    if (!exists) {
      brokenRefs.push(cleanRef);
    }
  }
  if (brokenRefs.length > 0) {
    failures.push(`Broken internal refs: ${brokenRefs.join(', ')}`);
  }
}

const ogRel = path.join('images', 'og', `news-${slug}.jpg`);
const publicOgPath = path.join(publicDir, ogRel);
const distOgPath = path.join(distDir, ogRel);
for (const [label, p] of [
  ['public OG image', publicOgPath],
  ['dist OG image', distOgPath],
]) {
  if (!fs.existsSync(p) || fs.statSync(p).size === 0) {
    failures.push(`Missing or empty ${label}: ${p}`);
  }
}

const sitemapPath = path.join(distDir, 'sitemap-0.xml');
const expectedUrl = `https://www.fodderax.com/news/${slug}/`;
if (!fs.existsSync(sitemapPath)) {
  failures.push(`Missing sitemap: ${sitemapPath}`);
} else {
  const sitemapXml = fs.readFileSync(sitemapPath, 'utf8');
  if (!sitemapXml.includes(expectedUrl)) {
    failures.push(`Sitemap missing URL: ${expectedUrl}`);
  }
}

const halalRegex = /\b(pig|pigs|swine|hog|hogs|pork|sow|sows)\b/i;
const legacyCodeRegex =
  /\b(SZLH|SFSP|SJHS|SKLN|SLHY|9Z|9ZR|9FQ|9YDB|55-52|KL|SH6130|DGP)\b/i;

const newsTsPath = path.join(siteDir, 'src', 'data', 'news.ts');
const newsTs = fs.existsSync(newsTsPath) ? fs.readFileSync(newsTsPath, 'utf8') : '';

for (const [label, text] of [
  ['built article HTML', html],
  ['src/data/news.ts', newsTs],
]) {
  if (!text) continue;
  const hm = text.match(halalRegex);
  if (hm) {
    failures.push(`Halal-forbidden term "${hm[0]}" found in ${label}`);
  }
  const lm = text.match(legacyCodeRegex);
  if (lm) {
    failures.push(`Legacy factory model code "${lm[0]}" found in ${label}`);
  }
}

const pdfPath = path.join(
  publicDir,
  'downloads',
  'fodderax-catalogue-2026-en.pdf',
);
const expectedPdfSize = 36759250;
if (!fs.existsSync(pdfPath)) {
  failures.push(`Missing catalogue PDF: ${pdfPath}`);
} else if (fs.statSync(pdfPath).size !== expectedPdfSize) {
  failures.push(
    `Catalogue PDF size mismatch: got ${fs.statSync(pdfPath).size}, expected ${expectedPdfSize}`,
  );
}

const summary = {
  slug,
  url: expectedUrl,
  titleLength: titleText.length,
  descLength: descText.length,
  ogBytes: fs.existsSync(distOgPath) ? fs.statSync(distOgPath).size : 0,
  pdfBytes: fs.existsSync(pdfPath) ? fs.statSync(pdfPath).size : 0,
  ok: failures.length === 0,
  failures,
};

console.log(JSON.stringify(summary, null, 2));
if (failures.length > 0) {
  process.exit(1);
}
