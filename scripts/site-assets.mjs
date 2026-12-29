import { createHash } from 'node:crypto';
import { readFile, mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';
import { scheduleCutaway } from './schedule-cutaway.mjs';

const legacy = '79c8e5037f1cf6c26bed8bd75227f83b469ab87ba887d238764a9a8d350d89e2';
// Fill in both digests only after page, rights and content review.
const approved = { feed: 'b277a4a89f1aeeab4d110266697b01e422896de19f714fdad5da08a3143ee475', ranch: '934248cdb4f4eb19a461d4600e0aa53634e7310bc74fe486cac9d09623af4377', rb: '80978f6f915ae51245a2631d6200bda361f6ba149ba0795d588fa3a430732986', tv: 'e91aac3334becd8c6bd9f2ba2dc0a40a039644c744c36a18718e23c2ad899fd7' };
export const dual = Boolean(approved.feed && approved.ranch);
export const cuts = Boolean(approved.rb && approved.tv);
export const oldPath = 'downloads/fodderax-catalogue-2026-en.pdf';
export const feedPath = 'downloads/fodderax-feed-mills-en.pdf';

export async function stageAssets(publicDir, output) {
  const supplied = {
    "images/brand/catalogue-cover.webp": "a1ea3812c214be368224983a388acc01596b5869a79015303e22d9dec999d933",
    "images/brand/feed-mills-cover.webp": "ca7971c9ba76c745c49852612412a88f531a0343bb8082f543b52fdd6a4f9be1",
    "images/cases/case-indonesia-compact.webp": "6051acf67801a8464bbbad656e8aef2872f9555644971241e08580a679adb8c8",
    "images/company/aerial-campus-east.webp": "b6d5872d1f450a3953b8c9c4d83a6ddf3d35cd299c67525d7cbe10bae0dc32a8",
    "images/company/aerial-campus-west.webp": "edb18d684db712fa561ae6a041e8596d0a56ff118f69c96e6287f6553bdfad47",
    "images/cutaway/horizon.webp": "b85afae217ce19066e1b6fd042922b64b5899519836daaf4b9fbc5a948eff2f9",
    "images/cutaway/land-mark.webp": "541a442bd0eb3d304bb9063839afee378d6d5b08d9ef870b6e851b4bd4c20ea9",
    "images/cutaway/land-wall.webp": "762a9af1f41e2e39590aa378f39543f5dc5efbf4889f351d3873d9433849dab2",
    "images/cutaway/land.webp": "29c6e7d7d4a3e2fc36a309aa66150d93c19ecb165e30dbd1b7978c2795f9f987",
    "images/cutaway/portrait-mark.webp": "a96dbc7b3e21394dc1021558287cd4ce8de20d1701080bb8186a275669f02dcb",
    "images/cutaway/portrait-wall.webp": "10b8164572652eafc7527be47f2fc9460f2804b9e93fa93d69238d71c5cd8c83",
    "images/cutaway/portrait.webp": "7923b46f2a159908fcc94058478c58702ba358574d42b1e2a6aba4ea1d9e6b19",
    "images/cutaway/sky.webp": "22ce5efbd5e116870403779b870b23c652127c6abc03c30b2db02f5aaefa895f",
    "images/og/case-indonesia-poultry-feed-mill.jpg": "2612745f4183f1c12116cc1178914a346950597c9068d506c88470dfba833ec1",
    "images/og/news-on-farm-poultry-feed-workshop-economics.jpg": "2612745f4183f1c12116cc1178914a346950597c9068d506c88470dfba833ec1",
    "vendor/cutaway/flat-p.webp": "3dc9e328843951069900b7be87765d1223b1951d9c078da9d516c7dc7ebd19b0",
    "vendor/cutaway/flat.webp": "ecd2e5d2d60521e76ce4ef5624da8cffd486559c3c7a72ceaffa815c13409f57",
    "vendor/cutaway/index.js": "29fdb433321edc0c4c80eedf43b807123edfcb47c47e0436bb0b56e356c62471",
    "vendor/cutaway/mark.png": "ad9b0196f93c5c89683fe15ffc237b4ec1c475a0b33d883664ee4462f91b8afc",
    "vendor/cutaway/press-p.webp": "d685d6d684d9ce5971c5aea60eb8a9d3720c1af191db55cf8d1edb9b615e3a3d",
    "vendor/cutaway/press.webp": "bc5e971801ecdd8913dc7be6fe25bf7e4daab387610d0739de1333deb7025d26",
    "vendor/cutaway/tower-p.webp": "29da5f54970f7a18e650bcff499b32026d30ef8a45e7d6501b5f48a6f2c4c3e5",
    "vendor/cutaway/tower.webp": "5c210723e3768ca5e3b6bd03ce229db18d2cda039deb43ea5dafca429607be7f"
};
  for (const [name, digest] of Object.entries(supplied)) {
    const bytes = await readFile(path.join(publicDir, name));
    if (createHash('sha256').update(bytes).digest('hex') !== digest) throw Error('Unexpected public file: ' + name);
  }
  const module = await readFile(path.join(publicDir, 'vendor/cutaway/index.js'), 'utf8');
  await writeFile(path.join(output, 'vendor/cutaway/scheduled-v1.js'), scheduleCutaway(module));
  // Preserve old image URLs for bookmarks while migrating English references.
  const support = path.join(output, 'images', 'support');
  await mkdir(support, { recursive:true });
  for (const file of ['service-01-presales.webp','service-02-production.webp','service-03-aftersales.webp']) {
    await writeFile(path.join(support, file), await readFile(path.join(publicDir, 'images', 'service', file)));
  }
  const root = process.env.SITE_ASSETS;
  if (!root) throw new Error('SITE_ASSETS must point to the reviewed asset directory');
  const hashes = JSON.parse(await readFile(new URL('./mill-images.json', import.meta.url), 'utf8'));
  if (Object.keys(hashes).length !== 27) throw new Error('Expected 27 mill images');
  const files = Object.entries(hashes).map(([key, digest]) => ['images/mill/' + key, digest]);
  if (cuts) for (const key of ['rb', 'tv']) files.push(['images/mill/fx-' + key + '-cutaway.webp', approved[key]]);
  if (dual) files.push([feedPath, approved.feed]);
  files.push([oldPath, approved.ranch]);
  for (const [file, digest] of files) {
    const source = root;
    const bytes = await readFile(path.join(source, file));
    const hash = createHash('sha256').update(bytes).digest('hex');
    if (hash !== digest) throw new Error('Unexpected asset: ' + file);
    if (file === oldPath && hash === legacy) throw new Error('Original catalogue cannot be marked as revised');
    await mkdir(path.dirname(path.join(output,file)), { recursive:true });
    await writeFile(path.join(output,file), bytes);
  }

  // Derive only from approved, already verified files. Keep original URLs
  // for landscape, zoom, and browsers without AVIF support.
  const sizes = JSON.parse(await readFile(new URL('../src/data/portrait.json', import.meta.url), 'utf8'));
  const dir = path.join(output, 'images/cutaway');
  for (const [name, widths] of Object.entries(sizes)) {
    for (const width of widths) {
      await sharp(path.join(dir, name + '.webp')).resize(width)
        .avif({ quality: name === 'portrait' ? 72 : 82, effort: 5 })
        .toFile(path.join(dir, name + '-' + width + '.avif'));
    }
  }
  const small = path.join(output, 'images/mill/mobile');
  await mkdir(small, { recursive: true });
  for (const name of Object.keys(hashes)) {
    await sharp(path.join(output, 'images/mill', name)).resize(720, null, { withoutEnlargement: true })
      .webp({ quality: 88, effort: 5 }).toFile(path.join(small, name));
  }
  // Small-screen galleries use detail thumbnails until a slide is selected.
  const dims = JSON.parse(await readFile(new URL('../src/data/imageDims.json', import.meta.url), 'utf8'));
  for (const [name, [width]] of Object.entries(dims)) {
    if (width <= 240 || !/^\/images\/(details|materials)\/[\w-]+\.webp$/.test(name)) continue;
    const thumb = path.join(output, name.replace('/images/', '/images/thumbs/'));
    await mkdir(path.dirname(thumb), { recursive: true });
    await sharp(path.join(publicDir, name)).resize(240)
      .webp({ quality: 90, effort: 5 }).toFile(thumb);
  }
}
