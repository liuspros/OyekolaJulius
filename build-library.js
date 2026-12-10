#!/usr/bin/env node
/* Builds reading pages from lessons/*.md. Run: node build-library.js */
'use strict';
const fs = require('fs');
const path = require('path');
const { marked } = require('./tools/marked.umd.js');
const ROOT = __dirname;
const data = JSON.parse(fs.readFileSync(path.join(ROOT, 'library.config.json'), 'utf8'));
const SITE = data.siteUrl.replace(/\/$/, '');
const OWNER = data.owner;
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const FONTS = 'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=Bricolage+Grotesque:opsz,wght@12..96,400..800&family=Anton&display=swap';

// ---------- shared nav + footer, taken from index.html so there is one source of truth ----------
const home = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
function block(name) {
  const m = home.match(new RegExp(`<!--${name}-->([\\s\\S]*?)<!--/${name}-->`));
  if (!m) throw new Error(`Marker <!--${name}--> not found in index.html`);
  return m[1];
}
function toAbsolute(html) {
  return html
    .replace(/href="#(?!contact")/g, 'href="/#')
    .replace(/(src|href)="(?!https?:|\/|#|mailto:)/g, '$1="/');
}
const NAV = toAbsolute(block('NAV'));
const FOOTER = toAbsolute(block('FOOTER'));

function page({ title, description, route, jsonld, body }) {
  const url = `${SITE}${route}`;
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}">
<link rel="canonical" href="${url}">
<meta name="theme-color" content="#0A0510">
<meta name="robots" content="index, follow, max-image-preview:large">

<meta property="og:site_name" content="${esc(OWNER)}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:type" content="website">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${SITE}/headshot.jpg">
<meta property="og:image:width" content="726">
<meta property="og:image:height" content="726">
<meta property="og:locale" content="en_NG">
<meta name="twitter:card" content="summary">
<meta name="twitter:title" content="${esc(title)}">
<meta name="twitter:description" content="${esc(description)}">
<meta name="twitter:image" content="${SITE}/headshot.jpg">

<script type="application/ld+json">
${JSON.stringify(jsonld, null, 2)}
</script>

<script>document.documentElement.classList.add('js')</script>
<link rel="icon" type="image/svg+xml" href="/favicon.svg">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="${FONTS}" rel="stylesheet">
<link rel="stylesheet" href="/styles.css">
<link rel="stylesheet" href="/library.css">
</head>
<body>

${NAV}
<main>
${body}
</main>

${FOOTER}
<script src="/main.js"></script>
<script src="/reader.js"></script>
</body>
</html>
`;
}

function titleHtml(lines, swash) {
  return lines
    .map((line, li) => {
      const idx = swash && swash[li];
      const inner =
        typeof idx === 'number' && idx >= 0 && idx < line.length
          ? `${esc(line.slice(0, idx))}<span class="swash-letter">${esc(line[idx])}</span>${esc(line.slice(idx + 1))}`
          : esc(line);
      return `<span class="line-mask"><span class="line-inner">${inner}</span></span>`;
    })
    .join('\n        ');
}

const personRef = { '@type': 'Person', '@id': `${SITE}/#person`, name: OWNER, url: `${SITE}/` };

function crumbsLd(trail) {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: trail.map((t, i) => ({ '@type': 'ListItem', position: i + 1, name: t[0], item: `${SITE}${t[1]}` }))
  };
}


// ---------- code colours (JavaScript and Python), like a light editor theme ----------
const TOKENS = /(\/\/[^\n]*|#[^\n]*)|(f?"(?:\\.|[^"\\\n])*"|f?'(?:\\.|[^'\\\n])*'|`(?:\\.|[^`\\])*`)|\b(const|let|var|function|return|if|else|elif|for|while|of|in|def|import|from|new|typeof|class|break|continue|and|or|not)\b|\b(true|false|True|False|null|None|undefined)\b|\b(\d+(?:\.\d+)?)\b|\b([A-Za-z_]\w*)(?=\()/g;
const KINDS = ['com', 'str', 'key', 'lit', 'num', 'fn'];
function colour(code) {
  let out = '', last = 0;
  for (const m of code.matchAll(TOKENS)) {
    const kind = KINDS[m.slice(1).findIndex((g) => g !== undefined)];
    out += esc(code.slice(last, m.index)) + `<span class="t-${kind}">${esc(m[0])}</span>`;
    last = m.index + m[0].length;
  }
  return out + esc(code.slice(last));
}
marked.use({ renderer: { code({ text, lang }) {
  const known = /^(js|javascript|py|python)$/.test(lang || '');
  return `<pre><code>${known ? colour(text) : esc(text)}</code></pre>\n`;
} } });

// ---------- link preview cards: the page title as a 1200x630 image ----------
let Resvg = null;
try { ({ Resvg } = require('@resvg/resvg-js')); } catch { console.warn('Run "npm install" first to create the preview images.'); process.exit(1); }
function preview(route, title, label) {
  const lines = [''];
  for (const w of title.split(/\s+/)) {
    const i = lines.length - 1;
    if (lines[i] && (lines[i] + ' ' + w).length > 24) lines.push(w);
    else lines[i] = (lines[i] + ' ' + w).trim();
  }
  const text = (s, y, size, fill, weight) => `<text x="80" y="${y}" font-family="Arial, Liberation Sans, sans-serif" font-size="${size}" font-weight="${weight}" fill="${fill}">${esc(s)}</text>`;
  const top = 340 - (lines.length - 1) * 44;
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630"><rect width="1200" height="630" fill="#150a22"/><rect width="1200" height="14" fill="#8b5cf6"/>${text(label.toUpperCase(), 110, 30, '#b794f6', 700)}${lines.map((l, i) => text(l, top + i * 88, 72, '#f4e9ff', 700)).join('')}${text('Oyekola Julius', 566, 32, '#b9a6d3', 400)}</svg>`;
  const name = (route.replace(/^\/|\/$/g, '').replace(/\//g, '-') || 'home') + '.png';
  fs.mkdirSync(path.join(ROOT, 'og'), { recursive: true });
  fs.writeFileSync(path.join(ROOT, 'og', name), new Resvg(svg, { font: { loadSystemFonts: true } }).render().asPng());
  return `/og/${name}`;
}

const lessons = fs.readdirSync(path.join(ROOT, 'lessons')).filter((f) => f.endsWith('.md')).map((f) => {
  const m = fs.readFileSync(path.join(ROOT, 'lessons', f), 'utf8').match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n([\s\S]*)$/);
  if (!m) throw new Error(`${f}: missing front matter`);
  const x = {};
  m[1].split(/\r?\n/).forEach((l) => { const i = l.indexOf(':'); if (i > 0) x[l.slice(0, i)] = l.slice(i + 1).trim().replace(/^"|"$/g, ''); });
  ['title', 'slug', 'summary'].forEach((k) => { if (!x[k]) throw new Error(`${f}: missing ${k}`); });
  x.library = x.library || 'developers';
  x.route = `/library/${x.library}/${x.slug}/`;
  x.md = m[2].replace(/^\s*# .*\r?\n/, '');
  return x;
}).sort((a, b) => a.language.localeCompare(b.language) || a.order - b.order);

const hero = (title, lead) => `<section class="lib-hero"><div class="container"><h1 class="swash-heading lesson-title">${esc(title)}</h1><p class="lib-lead">${esc(lead)}</p></div></section>`;
const cards = (items) => `<div class="lesson-grid">${items.map((i) => `<a class="lesson-card" href="${i.route}"><small>${esc(i.meta)}</small><h2>${esc(i.title)}</h2><p>${esc(i.summary)}</p></a>`).join('')}</div>`;
const wrap = (inner) => `<section class="lesson-wrap">${inner}</section>`;
const graph = (...g) => ({ '@context': 'https://schema.org', '@graph': g });
const base = [['Home', '/'], ['Library', '/library/']];

const outputs = [];
const add = (p) => {
  const heading = p.heading || p.title.split(' | ')[0];
  const image = preview(p.route, heading, p.label || 'The Library');
  const html = page(p)
    .split(`${SITE}/headshot.jpg">`).join(`${SITE}${image}">`)
    .replace('og:image:width" content="726"', 'og:image:width" content="1200"')
    .replace('og:image:height" content="726"', 'og:image:height" content="630"')
    .replace('twitter:card" content="summary"', 'twitter:card" content="summary_large_image"');
  outputs.push({ route: p.route, html });
};

add({ route: '/library/', title: `The Library | ${OWNER}`, description: 'Free story-led lessons for developers and designers.',
  jsonld: graph({ '@type': 'CollectionPage', name: 'The Library', url: `${SITE}/library/`, author: personRef }, crumbsLd(base)),
  body: hero('The Library', 'Lessons told as stories, free to read.') + wrap(cards(Object.values(data.libraries).map((l) => ({ route: `/library/${l.slug}/`, title: l.name, summary: l.lead, meta: `${lessons.filter((x) => x.library === l.slug).length} lessons` })))) });

for (const lib of Object.values(data.libraries)) {
  const mine = lessons.filter((x) => x.library === lib.slug);
  const route = `/library/${lib.slug}/`;
  add({ route, title: lib.metaTitle, description: lib.metaDescription,
    jsonld: graph({ '@type': 'CollectionPage', name: lib.name, url: SITE + route, author: personRef, hasPart: mine.map((x) => ({ '@type': 'LearningResource', name: x.title, url: SITE + x.route })) }, crumbsLd([...base, [lib.name, route]])),
    body: hero(lib.name, lib.lead) + wrap(mine.length ? cards(mine.map((x) => ({ ...x, meta: `${x.language} · ${x.readingMinutes} min` }))) : `<p>${esc(lib.emptyText)}</p>`) });

  mine.forEach((x, i) => {
    const peers = mine.filter((y) => y.course === x.course);
    const at = peers.indexOf(x);
    const link = (y, label) => (y ? `<a href="${y.route}">${label}: ${esc(y.title)}</a>` : '<span></span>');
    add({ route: x.route, label: `${x.language} lesson`, title: `${x.title} | ${OWNER}`, description: x.summary,
      jsonld: graph({ '@type': ['LearningResource', 'TechArticle'], headline: x.title, description: x.summary, url: SITE + x.route, author: personRef, dateModified: x.updated, educationalLevel: x.level, timeRequired: `PT${x.readingMinutes}M`, inLanguage: 'en', isAccessibleForFree: true }, crumbsLd([...base, [lib.name, route], [x.title, x.route]])),
      body: `<div class="progress" id="progress"></div>` + hero(x.title, x.summary) + `<div class="reading">` + wrap(`<p class="lesson-bar"><a href="${route}">← ${esc(lib.name)}</a><span>${esc(x.readingMinutes)} min read</span></p><article class="lesson">${marked.parse(x.md)}</article><nav class="lesson-nav">${link(peers[at - 1], 'Previous')}${link(peers[at + 1], 'Next')}</nav>`) + '</div>' });
  });
}
outputs.forEach(({ route, html }) => {
  const dir = path.join(ROOT, route.replace(/^\//, ''));
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, 'index.html'), html);
  console.log('wrote', path.join(route, 'index.html'));
});

const today = new Date().toISOString().slice(0, 10);
const urls = ['/', ...outputs.map((o) => o.route)];
fs.writeFileSync(
  path.join(ROOT, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
    urls.map((u) => `  <url>\n    <loc>${SITE}${u}</loc>\n    <lastmod>${today}</lastmod>\n  </url>`).join('\n') +
    `\n</urlset>\n`
);
fs.writeFileSync(path.join(ROOT, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${SITE}/sitemap.xml\n`);
console.log(`wrote sitemap.xml (${urls.length} urls) and robots.txt`);
console.log(`${lessons.length} lessons built`);
