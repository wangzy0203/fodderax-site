import { defineConfig } from 'astro/config';
import { stageAssets, dual, cuts } from './scripts/site-assets.mjs';
import { readVideos } from './scripts/machine-videos.mjs';
import sitemap from '@astrojs/sitemap';
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const approvalFile = process.env.MACHINE_APPROVALS;
const approvals = approvalFile ? JSON.parse(await fs.readFile(approvalFile, 'utf8')) : {};
const films = await readVideos(process.env.MACHINE_PACKAGE, approvals);
const labels = JSON.parse(await fs.readFile(new URL('./scripts/machine-labels.json', import.meta.url), 'utf8'));
const ui = Object.fromEntries(Object.entries(labels).filter(([key]) => !key.startsWith('fx-')));
for (const film of Object.values(films)) {
  film.title = labels[film.key];
  film.ui = ui;
}
if (!approvalFile || Object.keys(films).length !== 8) throw new Error('Incomplete machine evidence');
console.log('production=' + Object.keys(films).length);
const rawBase = (process.env.BASE_PATH || '/').trim();
const normalizedBase =
  !rawBase || rawBase === '/' ? '/' : '/' + rawBase.replace(/^\/+|\/+$/g, '');
const siteUrl = (process.env.SITE_URL || 'https://www.fodderax.com')
  .trim()
  .replace(/\/+$/, '');

// A separate, server-only confirmation binds approval to the exact media
// directory. Never infer readiness from a local file or probe a host at build time.
export function videoBase(source, verified, base) {
  const clean = value => (value || '').trim().replace(/\/+$/, '');
  const url = clean(source);
  if (!url || url !== clean(verified)) return '';
  const validPath = value => value.split('/').slice(1).every(segment =>
    /^[a-zA-Z0-9._~-]+$/.test(segment) && segment !== '.' && segment !== '..');
  if (url.startsWith('/')) {
    if (!validPath(url)) return '';
    return base === '/' || url === base || url.startsWith(base + '/') ? url : base + url;
  }
  const absolute = /^https:\/\/[a-zA-Z0-9.-]+(?::\d+)?(\/.*)?$/.exec(url);
  if (!absolute || !validPath(absolute[1] || '')) return '';
  try {
    const parsed = new URL(url);
    const host = parsed.hostname.split('.');
    if (host.length < 2 || !host.every(label => /^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$/.test(label))) return '';
    return parsed.origin + (absolute[1] || '');
  } catch {
    return '';
  }
}

const mediaBase = videoBase(process.env.PUBLIC_VIDEO_BASE_URL, process.env.VERIFIED_VIDEO_BASE_URL, normalizedBase);

// Static builds normally copy the whole public directory, including ignored
// preview files. The media directory belongs exclusively to the media host.
function excludeLocalExplainers() {
  return {
    name: 'fodderax-external-media',
    hooks: {
      'astro:build:setup': async ({ target, vite, updateConfig }) => {
        if (target !== 'server' || !vite.build.copyPublicDir) return;
        const from = path.resolve(vite.publicDir);
        const excluded = new Set(["vendor/plant",".nojekyll","downloads/fodderax-catalogue-2026-en.pdf","images/company/heritage-red-gate-1973.webp","images/honors/board-01-iso-credit.webp","images/honors/board-02-patents.webp","images/honors/board-03-plaques.webp","images/panoramas/pano-01-heritage.webp","images/panoramas/thumb-01-heritage.webp",'media/explainers', 'media/machines', 'images/mill', 'downloads']);
        updateConfig({ build: { copyPublicDir: false } });
        await fs.cp(from, vite.build.outDir, {
          recursive: true,
          filter: file => !excluded.has(path.relative(from, file).split(path.sep).join('/')) && !/\.pdf$/i.test(file),
        });
        await stageAssets(from, vite.build.outDir);
      },
    },
  };
}

const KNOWN_PREFIXES =
  'images|fonts|media|downloads|vendor|products|solutions|cases|news|about|service|contact|distributor|privacy|terms|thank-you|api|lp|t00-global|sitemap-index\\.xml|es|fr|ar|ru|id|vi';

async function walkFiles(dir) {
  const entries = await fs.readdir(dir, { withFileTypes: true });
  const files = [];
  for (const e of entries) {
    const full = path.join(dir, e.name);
    if (e.isDirectory()) {
      files.push(...(await walkFiles(full)));
    } else if (e.isFile()) {
      files.push(full);
    }
  }
  return files;
}

function rewriteSubpath(content, ext, base) {
  const escBase = base.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  let out = content;

  if (ext === '.html') {
    // Resolve site-owned JSON-LD and social images within the Pages project.
    out = out.replace(/<script type="application\/ld\+json"[^>]*>[^<]*<\/script>/g,
      tag => tag.replaceAll('https://www.fodderax.com', siteUrl + base));
    out = out.replaceAll('content="' + siteUrl + '/images/', 'content="' + siteUrl + base + '/images/');
    // The language switcher on the subpath 404 page should return to the English home.
    out = out.replaceAll(`href="${base}/404/"`, `href="${base}/"`);
    // 1. Exact root href="/" or href="/#anchor"
    out = out.replace(
      /(\bhref=)(["'])\/((?:#[^"']*)?)\2/g,
      (_, attr, q, hash) => `${attr}${q}${base}/${hash}${q}`
    );

    // 2. HTML attributes pointing to root-relative routes/assets (not already prefixed)
    out = out.replaceAll('href="/llms.txt"', `href="${base}/llms.txt"`);
    const attrRe = new RegExp(
      `(\\b(?:href|src|action|poster|data-[a-z0-9-]+)=)(["'])\\/(?!${escBase.slice(1)}(?:\\/|["']))((?:${KNOWN_PREFIXES})(?:[\\/#?][^"']*)?)\\2`,
      'gi'
    );
    out = out.replace(attrRe, (_, attr, q, rest) => `${attr}${q}${base}/${rest}${q}`);
  }

  if (ext === '.html' || ext === '.css') {
    // 3. CSS url('/images/...') / url(/fonts/...)
    const cssUrlRe = new RegExp(
      `(url\\(\\s*)(["']?)\\/(?!${escBase.slice(1)}\\/)((?:images|fonts|vendor)\\/[^)"'\\s]+)(\\2\\s*\\))`,
      'gi'
    );
    out = out.replace(cssUrlRe, (_, pre, q, rest, suf) => `${pre}${q}${base}/${rest}${suf}`);
  }

  if (ext === '.html' || ext === '.js') {
    // 4. Inline / bundled JS root-relative string & template literals
    const jsStrRe = new RegExp(
      `(["'\`])\\/(?!${escBase.slice(1)}(?:\\/|["'\`]))((?:${KNOWN_PREFIXES})(?:[\\/#?]|(?=["'\`])))`,
      'g'
    );
    out = out.replace(jsStrRe, (_, q, rest) => `${q}${base}/${rest}`);
  }

  return out;
}

function subpathBaseIntegration(base) {
  return {
    name: 'fodderax-subpath-base',
    hooks: {
      'astro:build:done': async ({ dir }) => {
        if (base === '/') return;
        const distDir = fileURLToPath(dir);
        const files = await walkFiles(distDir);
        for (const file of files) {
          const ext = path.extname(file).toLowerCase();
          if (ext === '.txt' && /^(robots|llms|llms-full)\.txt$/.test(path.basename(file))) {
            let text = (await fs.readFile(file, 'utf8')).replaceAll('https://www.fodderax.com', siteUrl + base);
            if (path.basename(file) === 'robots.txt') text = text.replace(/^Disallow: \//gm, 'Disallow: ' + base + '/');
            await fs.writeFile(file, text);
          }
          if (ext !== '.html' && ext !== '.css' && ext !== '.js') continue;
          const orig = await fs.readFile(file, 'utf8');
          const next = rewriteSubpath(orig, ext, base);
          if (next !== orig) {
            await fs.writeFile(file, next, 'utf8');
          }
        }
      },
    },
  };
}

export default defineConfig({
  site: siteUrl,
  outDir: './dist',
  base: normalizedBase,
  output: 'static',
  trailingSlash: 'always',
  vite: {
    define: { 'import.meta.env.MACHINE_FILMS': JSON.stringify(films), 'import.meta.env.DUAL_BOOKS': JSON.stringify(dual), 'import.meta.env.FARM_CUTS': JSON.stringify(cuts), 'import.meta.env.EXPLAINER_BASE': JSON.stringify(mediaBase) },
  },
  integrations: [
    excludeLocalExplainers(),
    sitemap({
      filter: (page) =>
        !page.includes('/t00-global/') &&
        !page.includes('/thank-you/') &&
        !page.includes('/lp/'),
    }),
    subpathBaseIntegration(normalizedBase),
  ],
  build: {
    assets: '_assets',
  },
});
