import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { build, loadEnv } from 'vite';

const root = process.cwd();
const distDir = path.join(root, 'dist');
const ssrDir = path.join(root, 'dist-ssr');
const templateHtml = fs.readFileSync(path.join(distDir, 'index.html'), 'utf8');

// 1. SSR bundle lefordítása a prerendereléshez
await build({
  configFile: path.join(root, 'vite.config.ts'),
  logLevel: 'silent',
  build: {
    ssr: path.join(root, 'src/entry-server.tsx'),
    outDir: ssrDir,
    emptyOutDir: true,
    rollupOptions: {
      output: {
        entryFileNames: 'entry-server.mjs',
      },
    },
  },
});

const serverModule = await import(pathToFileURL(path.join(ssrDir, 'entry-server.mjs')).href);
const { renderRoute } = serverModule;

// A statikus build egyetlen "most" időpontot használ az összes prerenderelt oldalhoz,
// és ugyanazt a kliens hydration is olvassa a head metaadatból.
const buildTimeIso = new Date().toISOString();
globalThis.__APEX_BUILD_TIME__ = buildTimeIso;

// Kinyerjük a dinamikus slugokat közvetlenül a forrásfájlokból regexszel/betöltéssel
const readSlugs = (filePath) => {
  const txt = fs.readFileSync(path.join(root, filePath), 'utf8');
  return [...txt.matchAll(/slug:\s*'([^']+)'/g)].map((m) => m[1]);
};

const disciplineSlugs = readSlugs('src/content/disciplines.ts');
const coachSlugs = readSlugs('src/content/coaches.ts');
const articleSlugs = readSlugs('src/content/articles.ts');

const baseSegments = [
  '',
  'disciplines',
  'schedule',
  'coaches',
  'memberships',
  'membership-finder',
  'first-session',
  'trial',
  'facilities',
  'competition-team',
  'personal-training',
  'about',
  'journal',
  'faq',
  'contact',
  ...disciplineSlugs.map((s) => `disciplines/${s}`),
  ...coachSlugs.map((s) => `coaches/${s}`),
  ...articleSlugs.map((s) => `journal/${s}`),
];

// A .env fájlokból és a folyamat környezetéből is olvassuk a VITE_ változókat,
// hogy a prerender ugyanazt az oldalgyökeret lássa, mint a kliens build.
const fileEnv = loadEnv(process.env.NODE_ENV ?? 'production', root, 'VITE_');
const SITE_URL = String(process.env.VITE_SITE_URL || fileEnv.VITE_SITE_URL || '').replace(
  /\/+$/,
  ''
);
const allowIndexing =
  (process.env.VITE_ALLOW_INDEXING ?? fileEnv.VITE_ALLOW_INDEXING) === 'true';
const robotsContent = allowIndexing ? 'index, follow' : 'noindex, nofollow';

const META_BY_SEGMENT = {
  '': {
    hu: {
      title: 'A fegyelem formál — Budapest | APEX Combat Club',
      desc: 'Fiktív prémium budapesti küzdősportközpont és erőnléti edzőterem portfóliókoncepció.',
    },
    en: {
      title: 'Built Through Discipline — Budapest | APEX Combat Club',
      desc: 'Fictional Budapest combat sports and conditioning center web development concept.',
    },
  },
  disciplines: {
    hu: { title: 'Sportágak | APEX Combat Club', desc: 'Kilenc küzdősport- és erőnléti szakág Budapesten.' },
    en: { title: 'Disciplines | APEX Combat Club', desc: 'Nine structured combat sports and conditioning tracks.' },
  },
  schedule: {
    hu: { title: 'Interaktív edzésórarend | APEX Combat Club', desc: 'Heti és napi edzésórarend Budapest időzónában.' },
    en: { title: 'Interactive Class Schedule | APEX Combat Club', desc: 'Weekly and daily class timetable in Budapest time.' },
  },
  coaches: {
    hu: { title: 'Edzőink | APEX Combat Club', desc: 'Nyolc fiktív szakági edzői profil az APEX-nél.' },
    en: { title: 'Coaches | APEX Combat Club', desc: 'Eight fictional discipline specialists at APEX.' },
  },
  memberships: {
    hu: { title: 'Bérletek és tagságok | APEX Combat Club', desc: 'Hat átlátható demonstrációs bérletkonstrukció.' },
    en: { title: 'Memberships & Passes | APEX Combat Club', desc: 'Six transparent demonstration membership tiers.' },
  },
  'membership-finder': {
    hu: { title: 'Személyre szabott bérletválasztó | APEX Combat Club', desc: 'Ötlépéses determinisztikus bérletajánló.' },
    en: { title: 'Membership Finder | APEX Combat Club', desc: 'Five-step deterministic membership matcher.' },
  },
  'first-session': {
    hu: { title: 'Első edzés | APEX Combat Club', desc: 'Gyakorlati útmutató és felszerelési lista kezdőknek.' },
    en: { title: 'Your First Session | APEX Combat Club', desc: 'Beginner orientation guide and interactive gear checklist.' },
  },
  trial: {
    hu: { title: 'Próbaedzésre jelentkezés | APEX Combat Club', desc: 'Demonstrációs jelentkezési folyamat a központi órarenddel.' },
    en: { title: 'Book a Trial Session | APEX Combat Club', desc: 'Multi-step trial session demonstration flow.' },
  },
  facilities: {
    hu: { title: 'Edzőterem és felszereltség | APEX Combat Club', desc: 'Interaktív koncepcionális alaprajz és 4 edzőzóna.' },
    en: { title: 'Facilities & Equipment | APEX Combat Club', desc: 'Interactive floorplan and four dedicated training zones.' },
  },
  'competition-team': {
    hu: { title: 'Versenyzői program | APEX Combat Club', desc: 'Koncepcionális versenyzői fejlődési útvonal.' },
    en: { title: 'Competition Program | APEX Combat Club', desc: 'Conceptual coach-supervised competition pathway.' },
  },
  'personal-training': {
    hu: { title: 'Személyi edzés | APEX Combat Club', desc: 'Egyéni és páros szakági edzések.' },
    en: { title: 'Personal Training | APEX Combat Club', desc: '1-on-1 and paired technical coaching options.' },
  },
  about: {
    hu: { title: 'Az APEX-ről | APEX Combat Club', desc: 'Márkakoncepció, közösségi szemlélet és alapelvek.' },
    en: { title: 'About APEX | APEX Combat Club', desc: 'Concept, coaching ethos, and club principles.' },
  },
  journal: {
    hu: { title: 'Sportmagazin | APEX Combat Club', desc: 'Kétnyelvű tájékoztató cikkek küzdősportokról és edzésről.' },
    en: { title: 'Journal | APEX Combat Club', desc: 'Bilingual educational articles on combat training.' },
  },
  faq: {
    hu: { title: 'Gyakran ismételt kérdések | APEX Combat Club', desc: 'Kereshető válaszok kezdőknek és haladóknak.' },
    en: { title: 'FAQ | APEX Combat Club', desc: 'Searchable answers on classes, gear, and passes.' },
  },
  contact: {
    hu: { title: 'Kapcsolat | APEX Combat Club', desc: 'Koncepcionális budapesti információk és demonstrációs űrlap.' },
    en: { title: 'Contact | APEX Combat Club', desc: 'Conceptual Budapest information and demo message form.' },
  },
};

function getMetaForRoute(locale, segment) {
  if (META_BY_SEGMENT[segment]) {
    return META_BY_SEGMENT[segment][locale];
  }
  const slugPart = segment.split('/')[1] ?? segment;
  const readable = slugPart
    .split('-')
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(' ');
  return locale === 'hu'
    ? {
        title: `${readable} | APEX Combat Club`,
        desc: `${readable} — APEX Combat Club fiktív budapesti küzdősportközpont.`,
      }
    : {
        title: `${readable} | APEX Combat Club`,
        desc: `${readable} — APEX Combat Club fictional Budapest combat sports center.`,
      };
}

function escapeHtml(str) {
  return str.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

function buildHtmlFile(urlPath, locale, segment) {
  const rendered = renderRoute(urlPath);
  const meta = getMetaForRoute(locale, segment);
  const canonicalTags = SITE_URL
    ? `
    <link rel="canonical" href="${SITE_URL}${urlPath === '/' ? '' : urlPath}" />
    <link rel="alternate" hreflang="hu" href="${SITE_URL}/hu${segment ? `/${segment}` : ''}" />
    <link rel="alternate" hreflang="en" href="${SITE_URL}/en${segment ? `/${segment}` : ''}" />
    <link rel="alternate" hreflang="x-default" href="${SITE_URL}/hu${segment ? `/${segment}` : ''}" />`
    : '';

  const headTags = `
    <meta name="apex-build-time" content="${buildTimeIso}" />
    <meta name="robots" content="${robotsContent}" />
    <title>${escapeHtml(meta.title)}</title>
    <meta name="description" content="${escapeHtml(meta.desc)}" />
    <meta property="og:title" content="${escapeHtml(meta.title)}" />
    <meta property="og:description" content="${escapeHtml(meta.desc)}" />
    <meta property="og:type" content="website" />${canonicalTags}`;

  let html = templateHtml.replace(/<html lang="[^"]*"/, `<html lang="${locale}"`);
  html = html.replace(/<meta name="robots"[^>]*\/>/, '');
  html = html.replace(/<title>[\s\S]*?<\/title>/, '');
  html = html.replace(/<meta\s+name="description"[\s\S]*?\/>/, '');
  html = html.replace('</head>', `${headTags}\n  </head>`);
  html = html.replace('<div id="root"></div>', `<div id="root">${rendered}</div>`);
  return html;
}

const sitemapUrls = [];

// Gyökér (/) + minden /hu és /en útvonal előállítása
fs.writeFileSync(path.join(distDir, 'index.html'), buildHtmlFile('/', 'hu', ''));
sitemapUrls.push(`${SITE_URL}/`);

for (const locale of ['hu', 'en']) {
  for (const segment of baseSegments) {
    const urlPath = segment ? `/${locale}/${segment}` : `/${locale}`;
    const html = buildHtmlFile(urlPath, locale, segment);
    // Két kimenet: a könyvtár-index (/{seg}/) és a lapos .html ({/seg.html}).
    // A lapos fájl kell a kiterjesztés nélküli clean URL-ekhez (pl. a Vite
    // preview htmlFallbackMiddleware-e a pathname + '.html' kombinációt keresi),
    // a könyvtár-index pedig a percsomagolt hostokhoz marad kompatibilis.
    if (segment) {
      const targetDir = path.join(distDir, locale, segment);
      fs.mkdirSync(targetDir, { recursive: true });
      fs.writeFileSync(path.join(targetDir, 'index.html'), html);
      fs.writeFileSync(path.join(distDir, locale, `${segment}.html`), html);
    } else {
      fs.writeFileSync(path.join(distDir, `${locale}.html`), html);
      fs.mkdirSync(path.join(distDir, locale), { recursive: true });
      fs.writeFileSync(path.join(distDir, locale, 'index.html'), html);
    }
    sitemapUrls.push(`${SITE_URL}${urlPath}`);
  }
}

// 404.html statikus előállítása
fs.writeFileSync(path.join(distDir, '404.html'), buildHtmlFile('/hu/not-found-404', 'hu', '404'));

// sitemap.xml és robots.txt előállítása
if (SITE_URL) {
  const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${sitemapUrls.map((u) => `  <url><loc>${u}</loc></url>`).join('\n')}
</urlset>
`;
  fs.writeFileSync(path.join(distDir, 'sitemap.xml'), sitemapXml);
}

const robotsTxt = allowIndexing
  ? `User-agent: *\nAllow: /${SITE_URL ? `\nSitemap: ${SITE_URL}/sitemap.xml` : ''}\n`
  : `User-agent: *\nDisallow: /\n`;
fs.writeFileSync(path.join(distDir, 'robots.txt'), robotsTxt);

fs.rmSync(ssrDir, { recursive: true, force: true });
console.log(
  `Prerendered ${sitemapUrls.length} static routes + 404.html${SITE_URL ? ' + sitemap.xml' : ''} + robots.txt` +
    (SITE_URL ? '' : ' (VITE_SITE_URL not set: absolute canonical/sitemap URLs skipped)')
);
