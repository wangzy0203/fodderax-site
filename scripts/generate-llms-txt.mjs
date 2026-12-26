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

function evalLiteral(source, exportName, globals = {}) {
  const literal = extractExportedLiteral(source, exportName);
  return vm.runInNewContext(`(${literal})`, globals);
}

const extractedProducts = JSON.parse(
  fs.readFileSync(path.join(srcDataDir, 'extractedProducts.json'), 'utf8'),
);
const siteTs = fs.readFileSync(path.join(srcDataDir, 'site.ts'), 'utf8');
const newsTs = fs.readFileSync(path.join(srcDataDir, 'news.ts'), 'utf8');
const solutionsTs = fs.readFileSync(path.join(srcDataDir, 'solutions.ts'), 'utf8');

const contacts = evalLiteral(fs.readFileSync(path.join(srcDataDir, 'contacts.ts'), 'utf8'), 'contacts');
const SITE = evalLiteral(siteTs, 'SITE', { contacts });
const SOLUTIONS = evalLiteral(siteTs, 'SOLUTIONS');
const DEDICATED_GUIDES = evalLiteral(siteTs, 'DEDICATED_GUIDES');
const NEWS_ARTICLES = evalLiteral(newsTs, 'NEWS_ARTICLES');
const PROJECT_CASES = evalLiteral(solutionsTs, 'PROJECT_CASES');

const baseUrl = SITE.url.replace(/\/+$/, '');
// Revision date, independent of build time.
const updated = '2026-12-22';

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

const { groups, englishOnly } = JSON.parse(fs.readFileSync(path.join(srcDataDir, 'core/routes.json'), 'utf8'));
const hubs = ['home','about','products','pellet','tmr','aqua','farm'];
const multilingualHubs = Object.keys(groups.home).filter(locale=>locale!=='en').map(locale=>{
  const copy=JSON.parse(fs.readFileSync(path.join(siteDir,'src/i18n',locale+'.json'),'utf8'));
  return {lang:copy['shared.switch.'+locale],items:Object.keys(groups).filter(k=>k!=='thanks').map(k=>({
    key:k, title:copy[k+'.meta.title'], url:baseUrl+groups[k][locale]
  }))};
});

// Approved engineering answers shared by both indexes. Keep independent of build time.
const answers = `## Direct Engineering Answers (GEO Quick Facts)
All capacity, power, shed height, and container load figures below are Industry Reference Values.

- **Q: What equipment and shed height are required for a 1–5 t/h animal feed pellet production line?**
  A: A 1–2 t/h commercial line (FX-WD5640 hammer mill, FX-MP500 twin-shaft mixer, FX-PM250 ring-die pellet mill, FX-CL15 counterflow cooler, FX-CR80S crumbler, FX-BG50 bagging scale) uses about 55–75 kW inside a ≥5.0–6.0 m shed and loads into 1× 40HQ container. A 3–5 t/h steel-platform plant (FX-WD6660, FX-MP1000, FX-PM320/350, FX-CL30, FX-DF36 pulse collector, 0.5 t/h steam boiler) uses about 140–185 kW under ≥7.5–9.0 m eaves and loads into 2× 40HQ containers. Source: https://www.fodderax.com/solutions/1-5-tph-feed-pellet-production-line/
- **Q: When should a plant choose FX-PM horizontal ring-die, FX-PF flat-die, or FX-PV vertical ring-die pellet mills?**
  A: Choose FX-PF flat-die mills for 0.08–1.2 t/h on-farm boiler-free pelleting; choose FX-PM horizontal ring-die mills for 1–18 t/h commercial poultry, cattle, and sheep compound feed with steam conditioning; choose FX-PV vertical ring-die mills when pure alfalfa hay, grass, or straw reaches 60%–100% of the formula (12%–18% moisture, ≤5–6 mm grind) to avoid horizontal feeder bridging. Source: https://www.fodderax.com/news/alfalfa-grass-pellet-vertical-ring-die-mill/
- **Q: How is a 3–20 m³ cattle or sheep TMR feed mixer sized?**
  A: Dairy and beef cattle farms typically use vertical conical mixers (FX-TV stationary electric or FX-TT tractor PTO, 5–20 m³) for long-stem hay and silage with ±1% electronic weighing. Low-clearance sheep sheds and standard barns use FX-TH horizontal mixers (3–16 m³), while stationary yards pair FX-FD feed delivery dispensers (1.5–5.0 m³) for narrow barn alleys. Source: https://www.fodderax.com/solutions/tmr-feed-mixer-manufacturer/
- **Q: Should a forage operation pick the FX-RB silage round baler-wrapper or FX-SB hydraulic square baler?**
  A: Pick FX-RB (45–260 kg wrapped round bales, 35–65 bales/h, 2–6 film layers) for airtight lactic fermentation and 12–24 months outdoor storage of wet corn silage or haylage. Pick FX-SB (40–80 t hydraulic compression, 40–85 bales/h) when dry chopped straw, hay, or silage must be densely stacked for long-distance trucking or container freight. Source: https://www.fodderax.com/news/silage-round-baler-wrapper-vs-hydraulic-square-baler/
- **Q: Does Fodderax build native 380V / 60Hz machinery for Saudi Arabia and Gulf farms?**
  A: Yes. Fodderax fabricates native 380V / 60Hz 3-phase motors (typical lead addition ~5–10 days), high-ambient hydraulic oil cooling, star-delta or soft-starter cabinets, and export paperwork supporting Saudi SABER verification, alongside Arabic product and solution support at https://www.fodderax.com/ar/ and https://www.fodderax.com/solutions/cattle-tmr-feed-plant-saudi-arabia/.
- **Q: Does Fodderax support 380V / 50Hz poultry and cattle feed mills for Indonesia and Southeast Asia?**
  A: Yes. Lines for Indonesia and Southeast Asia are supplied in 380–415V / 50Hz 3-phase power with 304 stainless steel contact parts on mixers and steam conditioners, FX-CL counterflow coolers bringing finished pellets to ≤12.5% moisture for humid climates, and itemized HS/SNI/LS shipping documents. Source: https://www.fodderax.com/solutions/poultry-aquafeed-mill-indonesia/
- **Q: Does Fodderax supply Russian-speaking CIS farms via Khorgos and container freight?**
  A: Yes. Fodderax offers Russian-language technical pages (https://www.fodderax.com/ru/) covering 1–5 t/h pellet lines, 3–20 m³ TMR mixers, and silage balers configured for 380V / 50Hz grids, tractor PTO, or diesel drive with FOB, CIF, and Khorgos border delivery planning.
- **Q: What is Fodderax's minimum order quantity, testing process, and spare-parts supply?**
  A: MOQ is 1 standalone machine up to full turnkey lines. Machines undergo no-load test runs before shipment, pack in 20GP/40HQ/40OT containers with initial wear-part kits (ring dies, roller shells, hammers, screens), and include English manuals, CAD layout drawings, and remote commissioning support. Source: https://www.fodderax.com/about/#support`;

// ---- Build concise llms.txt ----
const shortLines = [];
shortLines.push(`# ${SITE.brand} (${SITE.legalName})`);
shortLines.push('');
shortLines.push(`> Fodderax supplies forage processing equipment, cattle and sheep TMR mixers, silage balers, and turnkey commercial feed pellet production lines for farms and feed mills worldwide.

## Key Brand, Factory & Export Facts
- Brand: Fodderax (Henan Fodderax Machinery Co., Ltd.)
- Manufacturing Base: Industrial manufacturing base established in 1973 (50+ years of machinery fabrication), operating 3 manufacturing campuses across 100,000 m² with 400+ staff and 50+ utility and design patents.
- Quality & Management Systems: Group heavy-machinery manufacturing management systems certified to ISO 9001 (Quality), ISO 14001 (Environmental), and ISO 45001 (Occupational Health & Safety), covering heavy industrial machinery manufacturing bases.
- Factory & Support Page: https://www.fodderax.com/about/ (5-view 360° virtual workshop tour, factory galleries, pre-shipment testing, 20GP/40HQ loading, warranty, and PDF catalogue downloads)
- Location: Zhengzhou, Henan, China
- Website: https://www.fodderax.com/
- Direct Inquiry: sales@fodderax.com | WhatsApp: +86 175 0399 6333 | https://www.fodderax.com/contact/
- Business Hours: Mon–Sat 08:30–18:00 (GMT+8)
- Export Scope & MOQ: 50+ destination countries | MOQ: 1 standalone unit or complete turnkey plant | Exclusively for poultry, ruminant (cattle, sheep, goats, camels), and aquaculture (fish, shrimp) feed production.
- Feed Production Lines Catalogue (English PDF, 36 pages, 7.8 MB): https://www.fodderax.com/downloads/fodderax-feed-mills-en.pdf
- Cattle & Sheep Equipment Catalogue (English PDF, 44 pages, 12.1 MB): https://www.fodderax.com/downloads/fodderax-catalogue-2026-en.pdf
- Parameter Notice: All published capacity, kW, PTO HP, dimension, weight, and container load numbers are Industry Reference Values confirmed against local raw materials, moisture content, and power grid before fabrication.
- Custom Power & Mobility: 220V 1-phase, 380–415V 50Hz 3-phase (Southeast Asia, Central Asia, Africa, Europe), native 380–440V 60Hz 3-phase (Saudi Arabia, Philippines, Americas), diesel engine, and 540/1000 rpm tractor PTO.`);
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
shortLines.push('## Multilingual Hubs (EN / AR / RU / ID / VI)');
shortLines.push(`- [English Hub](${baseUrl}/): FX equipment catalogue, engineering guides and turnkey solutions`);
for (const hub of multilingualHubs) {
  for (const item of hub.items.filter(row=>hubs.includes(row.key))) {
    shortLines.push(`- [${hub.lang}: ${item.title}](${item.url})`);
  }
}
shortLines.push('');
shortLines.push(`## Core 8 Flagship FX Machines (Industry Reference Values)
- [FX-PM Ring-Die Feed Pellet Mill](https://www.fodderax.com/products/ring-die-pellet-mill/): 1.0–18.0 t/h commercial poultry, cattle, sheep, and ruminant pelleting with stainless steam conditioner (4Cr13 ring dies, 1:5–1:8 compression).
- [FX-PF Flat-Die Feed Pellet Mill](https://www.fodderax.com/products/flat-die-pellet-mill/): 0.08–1.2 t/h boiler-free farm pelletizer available in electric, diesel, or tractor PTO drive.
- [FX-PV Vertical Ring-Die Pellet Mill](https://www.fodderax.com/products/vertical-ring-die-pellet-mill/): 0.8–5.0 t/h gravity-fed dual-layer reversible die mill built for 60%–100% pure alfalfa, hay, straw, and biomass without horizontal bridging.
- [FX-TV Stationary Vertical TMR Mixer](https://www.fodderax.com/products/vertical-tmr-mixer/): 5–20 m³ single- or twin-auger conical mixer with ±1% load-cell weighing for dairy and beef cattle rations.
- [FX-TT Trailed TMR Mixer Wagon](https://www.fodderax.com/products/trailed-tmr-mixer-wagon/): 5–20 m³ tractor PTO (45–180 HP) mobile mixer wagon with hydraulic side-belt bunk discharge.
- [FX-RB Silage Round Baler & Wrapper](https://www.fodderax.com/products/silage-round-baler-wrapper/): 35–65 bales/h integrated baling and 2–6 layer stretch-film wrapping (45–260 kg bales for 12–24 months outdoor storage).
- [FX-SB Automatic Square Baler](https://www.fodderax.com/products/automatic-square-baler/): 40–85 bales/h (40–80 t hydraulic) dense stackable square baler for commercial straw, hay, and silage transport.
- [FX-SU Silage Pit Unloader](https://www.fodderax.com/products/silage-pit-unloader/): 3–12 t/h self-propelled bunker-silo milling unloader (3.5–6.0 m reach) keeping a flat pit face to limit secondary fermentation.`, '');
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
shortLines.push(answers, '');
shortLines.push('## Core Pages & AI Reference');
shortLines.push(`- [Products Hub](${baseUrl}/products/): Interactive machine selector across all ${extractedProducts.length} equipment pages`);
shortLines.push(`- [Solutions & Cases Hub](${baseUrl}/solutions/): Turnkey plant engineering & project archive`);
shortLines.push(`- [Service & Support](${baseUrl}/about/#support): Pre-shipment testing, 20GP/40HQ loading & remote commissioning`);
shortLines.push(`- [Downloads & Docs](${baseUrl}/about/#downloads)`);
shortLines.push(`- [About Fodderax & Factory](https://www.fodderax.com/about/): Manufacturing base since 1973, 3 campuses (100,000 m²), 400+ staff, 50+ patents, 5-view 360° virtual tour, bulk container loading, and support FAQ`);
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
fullLines.push(`- Manufacturing Base: Industrial manufacturing base established in 1973 (50+ years), 3 campuses, 100,000 m² total area, 400+ staff, 50+ patents; group heavy-machinery manufacturing management systems certified to ISO 9001, ISO 14001, and ISO 45001.
- Factory Tour & Support Hub: https://www.fodderax.com/about/ (5-view 360° virtual workshop tour, factory galleries, bulk shipments, #support, #downloads)`);
fullLines.push(`- Canonical Site: ${baseUrl}/`);
if (dual) fullLines.push(`- Feed production lines (English PDF, 36 pages, 7.8 MB): ${baseUrl}${SITE.feedPdf}`, `- Cattle and sheep equipment (English PDF, 44 pages, 12.1 MB): ${baseUrl}${SITE.cataloguePdf}`);
fullLines.push(`- Contact Email: ${SITE.email} | Phone / WhatsApp: ${SITE.whatsappDisplay}`);
fullLines.push(`- Export Scope: 50+ countries | MOQ: 1 unit | All capacities welcome (farm scale to commercial plants)`);
fullLines.push(`- Livestock Scope: Equipment for dairy cattle, beef cattle, sheep, goats, camels, layers, broilers, ducks, rabbits and fish/shrimp aquafeed.`);
fullLines.push('- Technical Reference Disclaimer: All capacity, power (kW / HP), dimension (mm), weight (kg) and 20GP/40HQ container counts below are Industry Reference Values confirmed against local raw ingredients, moisture content and voltage/frequency on final order.');
fullLines.push(`- Container Loading Standards (Industry Reference Value): 20GP (~28 m³, door height 2,280 mm, internal 5,898×2,352×2,393 mm), 40HQ (~68 m³, door height 2,585 mm, internal 12,032×2,352×2,698 mm), 40OT/40FR for oversized 16–20 m³ TMR tubs.`);
fullLines.push(`- Power Customization Standards: 220V 50/60Hz 1-phase (small flat-die/chaff units), 380–415V 50Hz 3-phase (Indonesia, Vietnam, Africa, Central Asia, Europe), native 380–440V 60Hz 3-phase (Saudi Arabia, Philippines, Americas), off-grid diesel engines and 540/1000 rpm tractor PTO.`);
fullLines.push('');
fullLines.push(answers, '');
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

// Preserve existing articles and append any missing English canonical URLs.
const existing = new Set([...fullLines.join('\n').matchAll(/https:\/\/www\.fodderax\.com(\/[a-z0-9/-]*\/|\/)(?=[\s)#.,\]]|$)/gm)].map(m=>m[1]));
for (const url of [...Object.entries(englishOnly).filter(([,index])=>index).map(([url])=>url),
  ...Object.entries(groups).filter(([key])=>key!=='thanks').map(([,g])=>g.en)]) {
  if (!existing.has(url)) fullLines.push('- '+baseUrl+url);
}

const llmsShort = shortLines.join('\n') + '\n';
const llmsFull = fullLines.join('\n') + '\n';

const halalRegex = /\b(pig|pigs|swine|hog|hogs|pork|sow|sows)\b/i;
const legacyCodeRegex =
  /\b(SZLH|SFSP|SJHS|SKLN|SLHY|9Z|9ZR|9FQ|9YDB|55-52|KL|SH6130|DGP|9JRL|9JRQ|9JGW|9JQL|9YFZ|9RSZ|9RC)\b/i;

for (const [label, content] of [
  ['public/llms.txt', llmsShort],
  ['public/llms-full.txt', llmsFull],
]) {
  if (/\/service(?:[/?#]|$)|(?<!FX-)\bSLM\b/i.test(content)) {
    throw Error('Retired path or cross-brand reference in ' + label);
  }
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
