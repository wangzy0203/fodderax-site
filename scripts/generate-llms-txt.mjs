import { dual } from './site-assets.mjs';
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';

const scriptDir = path.dirname(fileURLToPath(import.meta.url));
const siteDir = path.resolve(scriptDir, '..');
const srcDataDir = path.join(siteDir, 'src', 'data');
const publicDir = path.join(siteDir, 'public');
fs.mkdirSync(publicDir, { recursive:true });

/**
 * Extracts a top-level JS literal (array or object) assigned to `export const <name>`
 * using quote/comment-aware bracket balancing so it evaluates cleanly across Node versions.
 */
function extractExportedLiteral(source, exportName) {
  const declRe = new RegExp(`export\\s+const\\s+${exportName}\\b[^=]*=\\s*`);
  const match = declRe.exec(source);
  if (!match) {
    throw new Error(`Could not find export const ${exportName}`);
  }
  let idx = match.index + match[0].length;
  while (idx < source.length && /\s/.test(source[idx])) idx++;
  const openChar = source[idx];
  const closeChar = openChar === '[' ? ']' : openChar === '{' ? '}' : '';
  if (!closeChar) {
    throw new Error(`Expected array or object literal for ${exportName}, found "${openChar}"`);
  }

  let depth = 0;
  let quote = null;
  let inLineComment = false;
  let inBlockComment = false;

  for (let i = idx; i < source.length; i++) {
    const ch = source[i];
    const next = source[i + 1];

    if (inLineComment) {
      if (ch === '\n') inLineComment = false;
      continue;
    }
    if (inBlockComment) {
      if (ch === '*' && next === '/') {
        inBlockComment = false;
        i++;
      }
      continue;
    }
    if (quote) {
      if (ch === '\\') {
        i++;
        continue;
      }
      if (ch === quote) {
        quote = null;
      }
      continue;
    }

    if (ch === '/' && next === '/') {
      inLineComment = true;
      i++;
      continue;
    }
    if (ch === '/' && next === '*') {
      inBlockComment = true;
      i++;
      continue;
    }
    if (ch === "'" || ch === '"' || ch === '`') {
      quote = ch;
      continue;
    }
    if (ch === openChar) {
      depth++;
    } else if (ch === closeChar) {
      depth--;
      if (depth === 0) {
        return source.slice(idx, i + 1);
      }
    }
  }
  throw new Error(`Unclosed literal for export const ${exportName}`);
}

function evalLiteral(source, exportName) {
  const literal = extractExportedLiteral(source, exportName);
  return vm.runInNewContext(`(${literal})`, {});
}

const extractedProducts = JSON.parse(
  fs.readFileSync(path.join(srcDataDir, 'extractedProducts.json'), 'utf8'),
);
const siteTs = fs.readFileSync(path.join(srcDataDir, 'site.ts'), 'utf8');
const newsTs = fs.readFileSync(path.join(srcDataDir, 'news.ts'), 'utf8');
const solutionsTs = fs.readFileSync(path.join(srcDataDir, 'solutions.ts'), 'utf8');

const SITE = evalLiteral(siteTs, 'SITE');
const SOLUTIONS = evalLiteral(siteTs, 'SOLUTIONS');
const DEDICATED_GUIDES = evalLiteral(siteTs, 'DEDICATED_GUIDES');
const NEWS_ARTICLES = evalLiteral(newsTs, 'NEWS_ARTICLES');
const PROJECT_CASES = evalLiteral(solutionsTs, 'PROJECT_CASES');

const baseUrl = SITE.url.replace(/\/+$/, '');
// Revision date, independent of build time.
const updated = '2026-12-21';

const categoryMeta = [
  {
    num: '01',
    slug: 'cattle-sheep-forage-tmr',
    name: 'Cattle & Sheep Forage, TMR & Bedding',
    solutionSlug: 'ruminant-forage-tmr',
  },
  {
    num: '02',
    slug: 'commercial-feed-mills',
    name: 'Commercial Feed Mill & Pellet Lines (1–10 t/h)',
    solutionSlug: 'commercial-feed-aqua',
  },
  {
    num: '03',
    slug: 'poultry-self-mix-workshops',
    name: 'Poultry & On-Farm Self-Mix Workshops (0.3–3 t/h)',
    solutionSlug: 'on-farm-poultry-feed',
  },
];

const productsByCat = new Map(categoryMeta.map((c) => [c.slug, []]));
for (const p of extractedProducts) {
  if (productsByCat.has(p.categorySlug)) {
    productsByCat.get(p.categorySlug).push(p);
  }
}

const multilingualHubs = [
  {
    lang: 'Russian (RU)',
    items: [
      { title: 'Fodderax Россия и СНГ — Главная', url: `${baseUrl}/ru/` },
      { title: 'Линии гранулирования комбикорма 1–5 т/ч', url: `${baseUrl}/ru/linii-granulirovaniya-kombikorma/` },
      { title: 'Смесители-кормораздатчики TMR 3–20 м³', url: `${baseUrl}/ru/smesiteli-kormorazdatchiki-tmr/` },
      { title: 'Пресс-подборщики и обмотчики силоса', url: `${baseUrl}/ru/press-podborshchiki-silosa/` },
    ],
  },
  {
    lang: 'Arabic (AR)',
    items: [
      { title: 'Fodderax العربية — الصفحة الرئيسية', url: `${baseUrl}/ar/` },
      { title: 'خطوط إنتاج أعلاف الدواجن والماشية 1–5 طن/ساعة', url: `${baseUrl}/ar/feed-pellet-production-line/` },
      { title: 'خلاطات أعلاف TMR للأبقار والأغنام 3–20 م³', url: `${baseUrl}/ar/tmr-feed-mixer/` },
      { title: 'مكابس وتغليف السيلاج والبرسيم', url: `${baseUrl}/ar/silage-baler-wrapper/` },
    ],
  },
];

// ---- Build concise llms.txt ----
const shortLines = [];
shortLines.push(`# ${SITE.brand} (${SITE.legalName})`);
shortLines.push('');
shortLines.push(
  `> Fodderax supplies forage and feed processing machinery for farms and feed mills.`,
);
shortLines.push('');
shortLines.push('## Key Brand & Export Facts');
shortLines.push(`- Brand: ${SITE.brand} (${SITE.legalName})`);
shortLines.push(`- Location: ${SITE.address}`);
shortLines.push(`- Website: ${baseUrl}/`);
shortLines.push(`- Direct Inquiry: ${SITE.email} | WhatsApp: ${SITE.whatsappDisplay} | ${baseUrl}/contact/`);
shortLines.push(`- Business Hours: ${SITE.hours}`);
shortLines.push(`- Cattle and sheep equipment (English PDF, 44 pages, 12.1 MB): ${baseUrl}${SITE.cataloguePdf}`);
shortLines.push('- FX equipment is grouped by application.');
if (dual) shortLines.push(`- Feed production lines (English PDF, 36 pages, 7.8 MB): ${baseUrl}${SITE.feedPdf}`);
shortLines.push('- Parameter Notice: All published capacity, kW, PTO HP, dimension, weight and container load numbers are industry estimates (Industry Reference Value). Confirm the configuration for your material and site.');
shortLines.push('- Custom Power & Mobility: 220V 1-phase, 380-415V 50Hz 3-phase, 380-440V 60Hz 3-phase (e.g., Saudi Arabia / Philippines), diesel engine and 540/1000 rpm tractor PTO.');
shortLines.push('- Updated: ' + updated);
shortLines.push('');
shortLines.push('## Turnkey Solutions & Dedicated Export Guides (P1–P5)');
for (const s of SOLUTIONS) {
  shortLines.push(`- [${s.name}](${baseUrl}/solutions/${s.slug}/): ${s.summary}`);
}
for (const g of DEDICATED_GUIDES) {
  shortLines.push(`- [${g.code}: ${g.name}](${baseUrl}/solutions/${g.slug}/): ${g.summary}`);
}
shortLines.push('');
shortLines.push('## Multilingual Hubs (EN / RU / AR)');
shortLines.push(`- [English Hub](${baseUrl}/): FX equipment catalogue, engineering guides and turnkey solutions`);
for (const hub of multilingualHubs) {
  for (const item of hub.items) {
    shortLines.push(`- [${hub.lang}: ${item.title}](${item.url})`);
  }
}
shortLines.push('');
shortLines.push(`## FX Equipment Directory`);
for (const cat of categoryMeta) {
  shortLines.push('');
  shortLines.push(`### ${cat.name}`);
  shortLines.push(`Category overview: ${baseUrl}/products/${cat.slug}/`);
  for (const p of productsByCat.get(cat.slug) || []) {
    shortLines.push(`- [${p.series.replace(/ SERIES$/, "")} ${p.title}](${baseUrl}/products/${p.slug}/): ${p.summarySpec} — ${p.pitch}`);
  }
}
shortLines.push('');
shortLines.push('### Ranch & Feed Mill Retrofit & Smart Upgrade');
shortLines.push(`- [L1–L3 Retrofit & FX-PL PLC Upgrade](${baseUrl}/products/retrofit-smart-upgrade/): Phased mechanical linking, dust capture, PLC weighing and smart silo/barn sensors`);
shortLines.push('');
shortLines.push(`## Engineering Buying Guides & Articles (${NEWS_ARTICLES.length} Published)`);
for (const a of NEWS_ARTICLES) {
  shortLines.push(`- [${a.title}](${baseUrl}/news/${a.slug}/): (${a.date} · ${a.categoryLabel}) ${a.excerpt}`);
}
shortLines.push('');
shortLines.push(`## Export Project Cases (${PROJECT_CASES.length} Commissioned)`);
for (const c of PROJECT_CASES) {
  shortLines.push(`- [${c.title}](${baseUrl}/cases/${c.slug}/): ${c.country} · ${c.capacity} · ${c.summary}`);
}
shortLines.push('');
shortLines.push('## Core Pages & AI Reference');
shortLines.push(`- [Products Hub](${baseUrl}/products/): Interactive machine selector across all ${extractedProducts.length} equipment pages`);
shortLines.push(`- [Solutions & Cases Hub](${baseUrl}/solutions/): Turnkey plant engineering & project archive`);
shortLines.push(`- [Service & Support](${baseUrl}/about/#support): Pre-shipment testing, 20GP/40HQ loading & remote commissioning`);
shortLines.push(`- [Downloads & Docs](${baseUrl}/about/#downloads)`);
shortLines.push(`- [About Fodderax](${baseUrl}/about/): Product range`);
shortLines.push(`- [Become a Distributor](${baseUrl}/distributor/): Regional importer & agricultural machinery dealer program`);
shortLines.push(`- [XML Sitemap](${baseUrl}/sitemap-index.xml)`);
shortLines.push(`- [Full Technical Reference (llms-full.txt)](${baseUrl}/llms-full.txt)`);
shortLines.push('');

// ---- Build comprehensive llms-full.txt ----
const fullLines = [];
fullLines.push(`# ${SITE.brand} — Full Technical & Product Reference`);
fullLines.push('');
fullLines.push(`- Brand: ${SITE.brand} (${SITE.legalName})`);
fullLines.push(`- Headquarters: ${SITE.address}`);
fullLines.push(`- Canonical Site: ${baseUrl}/`);
if (dual) fullLines.push(`- Feed production lines (English PDF, 36 pages, 7.8 MB): ${baseUrl}${SITE.feedPdf}`, `- Cattle and sheep equipment (English PDF, 44 pages, 12.1 MB): ${baseUrl}${SITE.cataloguePdf}`);
fullLines.push(`- Contact Email: ${SITE.email} | Phone / WhatsApp: ${SITE.whatsappDisplay}`);
fullLines.push(`- Export Scope: 50+ countries | MOQ: 1 unit | All capacities welcome (farm scale to commercial plants)`);
fullLines.push(`- Livestock Scope: Equipment for dairy cattle, beef cattle, sheep, goats, camels, layers, broilers, ducks, rabbits and fish/shrimp aquafeed.`);
fullLines.push('- Technical Reference Disclaimer: All capacity, power (kW / HP), dimension (mm), weight (kg) and 20GP/40HQ container counts below are Industry Reference Values confirmed against local raw ingredients, moisture content and voltage/frequency on final order.');
fullLines.push(`- Container Loading Standards (Industry Reference Value): 20GP (~28 m³, door height 2,280 mm, internal 5,898×2,352×2,393 mm), 40HQ (~68 m³, door height 2,585 mm, internal 12,032×2,352×2,698 mm), 40OT/40FR for oversized 16–20 m³ TMR tubs.`);
fullLines.push(`- Power Customization Standards: 220V 50/60Hz 1-phase (small flat-die/chaff units), 380–415V 50Hz 3-phase (Indonesia, Vietnam, Africa, Central Asia, Europe), native 380–440V 60Hz 3-phase (Saudi Arabia, Philippines, Americas), off-grid diesel engines and 540/1000 rpm tractor PTO.`);
fullLines.push('');
fullLines.push('## Turnkey Solutions & Dedicated Export Landing Pages');
for (const s of SOLUTIONS) {
  fullLines.push('');
  fullLines.push(`### Solution ${s.num}: ${s.name}`);
  fullLines.push(`- URL: ${baseUrl}/solutions/${s.slug}/`);
  fullLines.push(`- Audience: ${s.audience}`);
  fullLines.push(`- Summary: ${s.summary}`);
  if (Array.isArray(s.steps)) {
    fullLines.push(`- Process Steps: ${s.steps.map((st) => `${st.step} ${st.label} (${st.machine})`).join(' -> ')}`);
  }
}
for (const g of DEDICATED_GUIDES) {
  fullLines.push('');
  fullLines.push(`### Dedicated Guide ${g.code}: ${g.name}`);
  fullLines.push(`- URL: ${baseUrl}/solutions/${g.slug}/`);
  fullLines.push(`- Summary: ${g.summary}`);
}

fullLines.push('');
fullLines.push('## Multilingual Landing Pages');
for (const hub of multilingualHubs) {
  fullLines.push(`### ${hub.lang}`);
  for (const item of hub.items) {
    fullLines.push(`- ${item.title}: ${item.url}`);
  }
}

fullLines.push('');
fullLines.push(`## FX Equipment Specifications (Industry Reference Values)`);
for (const cat of categoryMeta) {
  fullLines.push('');
  fullLines.push(`### ${cat.name} (${baseUrl}/products/${cat.slug}/)`);
  for (const p of productsByCat.get(cat.slug) || []) {
    fullLines.push('');
    fullLines.push(`#### ${p.fxCode} — ${p.title}`);
    fullLines.push(`- Product URL: ${baseUrl}/products/${p.slug}/`);
    fullLines.push(`- Series: ${p.series}${p.isAuxiliary ? ' (Feed-Line Auxiliary)' : ''}`);
    fullLines.push(`- Summary Spec (Industry Reference Value): ${p.summarySpec}`);
    fullLines.push(`- Overview: ${p.stand}`);
    if (p.materials) fullLines.push(`- ${p.materials}`);
    if (Array.isArray(p.pills) && p.pills.length) {
      fullLines.push(`- Target Applications: ${p.pills.join(', ')}`);
    }
    if (Array.isArray(p.specs) && p.specs.length) {
      fullLines.push(
        `- Key Highlights (Industry Reference Value): ${p.specs.map((sp) => `${sp.label}: ${sp.value} (${sp.note})`).join(' | ')}`,
      );
    }
    if (p.specTable?.headers && Array.isArray(p.specTable.rows) && p.specTable.rows.length) {
      fullLines.push(`- Reference Model Variants (Industry Reference Value):`);
      fullLines.push(`  | ${p.specTable.headers.join(' | ')} |`);
      fullLines.push(`  | ${p.specTable.headers.map(() => '---').join(' | ')} |`);
      for (const row of p.specTable.rows) {
        fullLines.push(`  | ${row.join(' | ')} |`);
      }
    }
    if (Array.isArray(p.features) && p.features.length) {
      fullLines.push(
        `- Engineering Features: ${p.features.map((f) => `${f.title}: ${f.desc}`).join('; ')}`,
      );
    }
  }
}

fullLines.push('');
fullLines.push('## Export Project Case Studies');
for (const c of PROJECT_CASES) {
  fullLines.push('');
  fullLines.push(`### ${c.title}`);
  fullLines.push(`- URL: ${baseUrl}/cases/${c.slug}/`);
  fullLines.push(`- Country & Region: ${c.country} (${c.regionName}) | Customer: ${c.customerType}`);
  fullLines.push(`- Capacity & Power: ${c.capacity} | ${c.power}`);
  fullLines.push(`- Summary: ${c.summary}`);
  fullLines.push(`- Challenge: ${c.challenge}`);
  fullLines.push(`- Engineering Solution: ${c.solution}`);
  if (Array.isArray(c.equipment)) {
    fullLines.push(`- Supplied Equipment: ${c.equipment.map((e) => `${e.name} (${e.qty})`).join(', ')}`);
  }
  if (Array.isArray(c.outcomes)) {
    fullLines.push(`- Results: ${c.outcomes.map((o) => `${o.metric} — ${o.label}`).join('; ')}`);
  }
}

fullLines.push('');
fullLines.push('## Published Engineering Guides & Articles');
for (const a of NEWS_ARTICLES) {
  fullLines.push('');
  fullLines.push(`### ${a.title}`);
  fullLines.push(`- URL: ${baseUrl}/news/${a.slug}/`);
  fullLines.push(`- Date: ${a.date} | Category: ${a.categoryLabel} | Read Time: ${a.readTime}`);
  fullLines.push(`- Summary: ${a.excerpt}`);
  if (a.relatedSolution?.href) {
    fullLines.push(`- Linked Turnkey Solution: ${baseUrl}${a.relatedSolution.href}`);
  }
  if (Array.isArray(a.sections)) {
    for (const sec of a.sections) {
      const lead = Array.isArray(sec.paragraphs) && sec.paragraphs[0] ? ` — ${sec.paragraphs[0]}` : '';
      fullLines.push(`- Section ${sec.heading}${lead}`);
    }
  }
}

fullLines.push(`- [Service & Support](${baseUrl}/about/#support)`);
fullLines.push(`- [Downloads & Docs](${baseUrl}/about/#downloads)`);

const llmsShort = shortLines.join('\n') + '\n';
const llmsFull = fullLines.join('\n') + '\n';

const halalRegex = /\b(pig|pigs|swine|hog|hogs|pork|sow|sows)\b/i;
const legacyCodeRegex =
  /\b(SZLH|SFSP|SJHS|SKLN|SLHY|9Z|9ZR|9FQ|9YDB|55-52|KL|SH6130|DGP|9JRL|9JRQ|9JGW|9JQL|9YFZ|9RSZ|9RC)\b/i;

for (const [label, content] of [
  ['public/llms.txt', llmsShort],
  ['public/llms-full.txt', llmsFull],
]) {
  const hm = content.match(halalRegex);
  if (hm) {
    console.error(`Compliance failure: forbidden livestock term "${hm[0]}" found in ${label}`);
    process.exit(1);
  }
  const lm = content.match(legacyCodeRegex);
  if (lm) {
    console.error(`Compliance failure: legacy factory code "${lm[0]}" found in ${label}`);
    process.exit(1);
  }
}

const shortPath = path.join(publicDir, 'llms.txt');
const fullPath = path.join(publicDir, 'llms-full.txt');
fs.writeFileSync(shortPath, llmsShort, 'utf8');
fs.writeFileSync(fullPath, llmsFull, 'utf8');

console.log(
  JSON.stringify(
    {
      llmsTxtBytes: Buffer.byteLength(llmsShort, 'utf8'),
      llmsFullTxtBytes: Buffer.byteLength(llmsFull, 'utf8'),
      products: extractedProducts.length,
      articles: NEWS_ARTICLES.length,
      cases: PROJECT_CASES.length,
      dedicatedGuides: DEDICATED_GUIDES.length,
    },
    null,
    2,
  ),
);
