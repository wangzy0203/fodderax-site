// Build-time only. Reuse the localized data, tables, forms and FAQ rendered by
// the existing pages. No client-side rearrangement or duplicated hidden hero.
import { parseFragment, serialize, defaultTreeAdapter as tree } from 'parse5';
import { machine, featured } from '../data/catalogue';
import { imgSize } from '../utils/img';
import { native, parts } from './locale-text';

const products = featured.map(machine);
const htmlNS = 'http://www.w3.org/1999/xhtml';
const attr = (node, name) => node.attrs?.find((a) => a.name === name)?.value;
function set(node, name, value = '') {
  node.attrs = node.attrs.filter((a) => a.name !== name);
  if (value != null) node.attrs.push({ name, value });
}
function element(tag, attrs, ...children) {
  const node = tree.createElement(
    tag,
    htmlNS,
    Object.entries(attrs).map(([name, value]) => ({ name, value: String(value) })),
  );
  for (const child of children.flat()) {
    if (typeof child === 'string') tree.insertText(node, child);
    else if (child) tree.appendChild(node, child);
  }
  return node;
}
const box = (classes, ...children) => element('div', { class: classes }, ...children);
const classes = (node) => (attr(node, 'class') || '').split(/\s+/);
const has = (node, cls) => classes(node).includes(cls);
const text = (node) => node.value ?? node.childNodes.map(text).join('');
function* elements(node) {
  for (const child of node.childNodes || []) {
    if (child.tagName) {
      yield child;
      yield* elements(child);
    }
  }
}
function find(parent, selector) {
  const match = [...elements(parent)].find((el) =>
    selector[0] === '.' ? has(el, selector.slice(1)) : el.tagName === selector,
  );
  if (!match) throw new Error('Missing locale element ' + selector);
  return match;
}
const sceneSizes = {"/images/applications/farm-1080.webp": {"width": 1080, "height": 540}, "/images/applications/poultry-1080.webp": {"width": 1080, "height": 720}};
function image(src, alt) {
  const size = sceneSizes[src] || imgSize(src);
  if (!size.width || !size.height || !alt) throw new Error('Missing image data ' + src);
  return element('img', { src, alt, ...size, loading: 'lazy', decoding: 'async' });
}
const number = (i) =>
  element('b', { class: 'sec-no ltr-inline', dir: 'ltr' }, String(i).padStart(2, '0'));
function gallery(album) {
  const slides = album.map(({ src, alt, caption, machine }, i) => {
    const photo = image(src, alt);
    if (!i) {
      set(photo, 'fetchpriority', 'high');
      set(photo, 'loading', 'eager');
    }
    return element(
      'figure',
      { class: machine ? 'plate machine' : 'plate', ...(i ? { hidden: '' } : {}) },
      element(
        'button',
        { class: 'enlarge', type: 'button', 'aria-label': caption },
        photo,
        element('i', { 'aria-hidden': 'true' }),
      ),
      element('figcaption', {}, caption),
    );
  });
  return box(
    'album',
    slides,
    box(
      'pages',
      album.map(({ caption }, i) =>
        element(
          'button',
          { type: 'button', 'data-slide': i, 'aria-label': caption, 'aria-pressed': i === 0 },
          String(i + 1).padStart(2, '0'),
        ),
      ),
    ),
  );
}

function fields(form, labels, lang) {
  const grid = find(form, '.' + (has(form, 'dl-form') ? 'dl' : lang) + '-fields');
  set(grid, 'class', attr(grid, 'class') + ' form-grid');
  grid.childNodes = grid.childNodes.map((field) => {
    if (!has(field, 'field')) return field;
    const name = attr(field, 'name');
    const id = attr(field, 'id') || lang + '-page-' + name;
    const label = labels[name];
    if (!label) throw new Error('Missing form label ' + name);
    set(field, 'id', id);
    set(field, 'aria-label', null);
    if (field.tagName === 'input') set(field, 'placeholder', null);
    if (name === 'contact') set(field, 'dir', 'auto');
    const control =
      field.tagName === 'select'
        ? box('choice', field, element('span', { class: 'selected', 'aria-hidden': 'true' }))
        : field;
    return box(
      ['contact', 'name'].includes(name) ? 'control' : 'control full',
      element('label', { for: id }, label),
      control,
    );
  });
}

function compose(root, options) {
  const { lang, kind, album, labels, quote, product, reference } = options;
  const home = kind === 'home',
    prefix = home ? lang : 'dl';
  const sections = root.childNodes.filter((el) => el.tagName === 'section');
  const hero = sections[0],
    trust = sections[1],
    faq = sections.at(-2),
    last = sections.at(-1);
  if (!has(trust, 'dl-trust-bar') || attr(faq, 'id') !== 'faq') throw new Error('Invalid locale layout');
  const badges = find(hero, '.' + prefix + '-badges').childNodes.filter((n) => n.tagName);
  const crumb = home ? box('crumb', badges.shift()) : find(hero, '.crumb');
  const actions = find(hero, '.' + prefix + '-hero-acts').childNodes.filter((n) => n.tagName === 'a');
  const ask = element(
    'button',
    { type: 'button', class: 'btn btn-grn', 'data-open-quote': '', 'data-product': product },
    quote,
  );
  const intro = box(
    'lead',
    crumb,
    find(hero, 'h1'),
    find(hero, '.' + prefix + '-aud'),
    box('hero-acts', ask, actions[1]),
  );
  const facts = box('facts', box('container', find(hero, '.dl-kpis'), box('badges', badges)));
  const form = find(hero, 'form'),
    badge = find(hero, '.dl-form-badge'),
    formHead = find(hero, '.' + prefix + '-form-head');
  set(badge, 'class', 'dl-form-badge kick');
  fields(form, labels, lang);
  const request = box(
    'intro',
    badge,
    ...formHead.childNodes,
    find(hero, '.dl-offer'),
    find(hero, '.dl-chips'),
    box('talk', actions[0]),
  );
  const inquiry = element(
    'section',
    { id: 'inquiry', class: 'inquiry' },
    box('container request', request, form),
  );
  const cover = element(
    'section',
    { class: prefix + '-hero intro-hero', id: 'quote-top' },
    box('container hero-grid', intro, gallery(album)),
  );
  const marker = element(
    home ? 'small' : 'div',
    { class: (home ? 'reference' : 'table-label') + ' ltr-inline', dir: 'ltr', lang: 'en' },
    reference,
  );
  if (home) {
    find(find(sections[2], '.sec-head'), 'div').childNodes.push(marker);
    for (const card of [...elements(root)].filter((node) => has(node, 'extra-card'))) {
      const href = attr(find(card, 'a'), 'href');
      const { item } = machine(href.split('/')[2]);
      const picture = image(item.hero, text(find(card, 'h3')));
      card.childNodes = [
        element('a', { class: 'extra-image', href, hreflang: 'en' }, picture),
        box('extra-body', card.childNodes),
      ];
    }
  } else {
    const wrap = find(root, '.table-wrap');
    set(wrap, 'dir', lang === 'ar' ? 'rtl' : 'ltr');
    set(wrap, 'tabindex', '0');
    wrap.childNodes.unshift(marker);
    const table = find(wrap, 'table');
    table.childNodes.unshift(
      element(
        'colgroup',
        {},
        [16, 15, 27, 12, 11, 10, 9].map((width) => element('col', { style: 'width:' + width + '%' })),
      ),
    );
    for (const th of elements(table)) if (th.tagName === 'th') set(th, 'scope', 'col');
  }
  for (const item of elements(trust))
    if (has(item, 'dl-trust-item'))
      item.childNodes.unshift(element('i', { 'aria-hidden': 'true' }, '✓'));
  for (const [node, cls] of [
    [last, 'endcap'],
    [find(last, '.' + lang + '-cta-kick'), 'kick'],
    [find(last, '.container'), 'closing'],
    [find(last, '.' + lang + '-cta-acts'), 'end-acts'],
  ])
    set(node, 'class', attr(node, 'class') + ' ' + cls);
  root.childNodes = [cover, facts, ...sections.slice(2, -2), trust, faq, inquiry, last];
  let index = 0;
  for (const node of elements(root)) {
    // The v1 landing component has its own scoped rules. Only its content is reused.
    node.attrs = node.attrs.filter((a) => !a.name.startsWith('data-astro-cid-'));
    if (has(node, 'kick') || has(node, 'crumb')) node.childNodes.unshift(number(++index));
    if (has(node, 'btn')) node.childNodes = [element('span', { class: 'wording' }, node.childNodes)];
  }
}

// Apply Unicode isolation only to text. Attributes, submitted values, links and JSON-LD stay intact.
function typography(node, rtl, keep = false) {
  if (attr(node, 'dir') === 'ltr' || has(node, 'ltr-inline')) {
    set(node, 'dir', 'ltr');
    if (rtl) return;
  }
  if (rtl && attr(node, 'placeholder')) set(node, 'placeholder', native(attr(node, 'placeholder')));
  if (node.tagName === 'option') {
    if (rtl)
      node.childNodes.forEach((c) => {
        if (c.nodeName === '#text') c.value = native(c.value);
      });
    return;
  }
  if (['script', 'style', 'textarea'].includes(node.tagName)) return;
  keep =
    keep ||
    ['h1', 'h2', 'h3', 'figcaption'].includes(node.tagName) ||
    ['crumb', 'wording', 'line-tag', 'dl-kpis'].some((c) => has(node, c));
  node.childNodes = node.childNodes.flatMap((child) => {
    if (child.tagName) {
      typography(child, rtl, keep);
      return child;
    }
    if (child.nodeName !== '#text') return child;
    if (rtl) {
      const runs = [];
      parts(child.value, (s, isolate) =>
        runs.push(
          isolate ? element('span', { class: 'ltr-inline', dir: 'ltr' }, s) : tree.createTextNode(s),
        ),
      );
      return runs;
    }
    if (!keep) return child;
    return child.value
      .split(/(FX-[A-Z]+\d*|\d+(?:[.,]\d+)?–\d+(?:[.,]\d+)?(?: (?:т\/ч|м³|мм|мес\.))?)/g)
      .map((s, i) => (i % 2 ? element('span', { class: 'keep' }, s) : tree.createTextNode(s)));
  });
}

export function renderLocale(markup, options) {
  const root = parseFragment(markup);
  if (options.kind !== 'thank-you') compose(root, options);
  typography(root, options.lang === 'ar');
  return serialize(root);
}

export function localText(value) {
  const root = tree.createDocumentFragment();
  tree.insertText(root, value);
  typography(root, true);
  return serialize(root);
}

// Both navigation surfaces draw from the same links, model list and locale switchers.
export function navigation(id, links, solutions, active, rtl) {
  const root = tree.createDocumentFragment();
  for (const [i, { label, href, english }] of links.entries()) {
    const current = i === 0 ? active === 'hub' : i === 1 && solutions.some((s) => s.key === active);
    const link = element(
      'a',
      {
        class: 'nav-link' + (current ? ' on' : ''),
        href,
        ...(english ? { hreflang: 'en' } : {}),
        ...(i === 0 && current ? { 'aria-current': 'page' } : {}),
      },
      element('span', { class: 'wording' }, label),
    );
    const item = box('nav-item', link);
    if (i === 1 || i === 2) {
      const key = id + '-pop-' + i;
      const toggle = element(
        'button',
        {
          type: 'button',
          class: 'drop-toggle',
          'aria-label': label,
          'aria-expanded': 'false',
          'aria-controls': key,
        },
        parseFragment(
          '<svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path d="m3 6 5 5 5-5" fill="none" stroke="currentColor" stroke-width="1.8"/></svg>',
        ).childNodes[0],
      );
      const content =
        i === 1
          ? solutions.map((s, index) =>
              element(
                'a',
                { href: s.href, ...(s.key === active ? { 'aria-current': 'page' } : {}) },
                number(index + 1),
                element('span', {}, s.label),
              ),
            )
          : box(
              'mega-grid',
              products.map(({ item, label, code, name }) =>
                element(
                  'a',
                  { href: '/products/' + item.slug + '/', hreflang: 'en', 'aria-label': label },
                  image(item.hero, label),
                  element(
                    'span',
                    { dir: 'ltr', lang: 'en', class: 'ltr-inline' },
                    element('b', {}, code),
                    ' ' + name,
                  ),
                ),
              ),
            );
      item.childNodes.push(
        toggle,
        element('div', { id: key, class: 'popover p' + i, hidden: '' }, content),
      );
    }
    root.childNodes.push(item);
  }
  typography(root, rtl);
  return serialize(root);
}
