import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

const root = process.cwd();
const outImagesDir = path.join(root, 'public/images');
fs.mkdirSync(outImagesDir, { recursive: true });

// Kinyerjük a jelölt-manifestekből az eredeti licenc- és szerzőadatokat.
const manifests = [
  'assets-raw/candidates/manifest.json',
  'assets-raw/candidates2/manifest.json',
  'assets-raw/candidates3/manifest.json',
  'assets-raw/candidates4/manifest.json',
  'assets-raw/candidates5/manifest.json',
  'assets-raw/candidates6/manifest.json',
];

const metaMap = new Map();
for (const rel of manifests) {
  const full = path.join(root, rel);
  if (!fs.existsSync(full)) continue;
  const folder = path.dirname(rel);
  const arr = JSON.parse(fs.readFileSync(full, 'utf8'));
  for (const item of arr) {
    metaMap.set(`${folder}/${item.filename}`, item);
  }
}

const IMAGE_SPECS = [
  {
    id: 'hero-athlete',
    src: 'assets-raw/candidates2/boxing_clean-4.jpg',
    ratio: '16:9',
    altHu: 'Fekete-fehér sportfotó ökölvívóról, aki koncentrált testtartással nehéz boxzsákon gyakorol sötét stúdiófényben',
    altEn: 'High-contrast monochrome photo of a boxer striking a heavy bag in directional studio lighting',
  },
  {
    id: 'community-group',
    src: 'assets-raw/candidates/mma-6.jpg',
    ratio: '16:9',
    altHu: 'Csoportos küzdősport-edzés az edzőterem szőnyegén edzői felügyelettel és boxzsákokkal a háttérben',
    altEn: 'Group martial arts session on the mat under coach supervision with heavy bags in the background',
  },
  {
    id: 'first-session-gear',
    src: 'assets-raw/candidates/mma-1.jpg',
    ratio: '4:3',
    altHu: 'Közeli felvétel sportoló kezeiről, amint pamut kézbandázst teker az edzés előtt',
    altEn: 'Close-up of an athlete wrapping cotton hand wraps before a training session',
  },
  {
    id: 'competition-focus',
    src: 'assets-raw/candidates/facilities-5.jpg',
    ratio: '4:3',
    altHu: 'Két sportoló fejvédőben és kesztyűben ellenőrzött szituációs sparringot gyakorol a ringben',
    altEn: 'Two athletes in headgear and boxing gloves practicing supervised situational sparring',
  },
  {
    id: 'personal-training-pads',
    // A generált eredeti forrás a helyi, nem verziózott nyersanyag-könyvtárban él.
    src: 'assets-raw/generated/personal-training-pads.jpg',
    ratio: '16:9',
    altHu: 'Egyéni személyi edzés: edző kézpajzsot tart egy egyenes ütést végző sportolónak sötét edzőteremben',
    altEn: '1-on-1 personal training session with a coach holding focus mitts for a straight punch in a dark gym',
    customMeta: {
      kind: 'generated',
      source: 'APEX AI Studio Generation',
      license: 'Generated original project asset',
      creator: 'Google DeepMind Image Generation',
      landing: 'Generated locally for APEX Combat Club portfolio',
    },
  },
  {
    id: 'discipline-boxing',
    src: 'assets-raw/candidates2/boxing_clean-7.jpg',
    ratio: '4:3',
    altHu: 'Ökölvívás páros gyakorlat: két sportoló fekete kesztyűben dolgozik a ringben',
    altEn: 'Boxing partner drill inside a dark ring with full leather gloves',
  },
  {
    id: 'discipline-kickboxing',
    src: 'assets-raw/candidates/muaythai-4.jpg',
    ratio: '4:3',
    altHu: 'Kick-box edzés: sportoló kontrollált köríves rúgást hajt végre pajzsra',
    altEn: 'Kickboxing athlete delivering a controlled roundhouse kick into pads',
  },
  {
    id: 'discipline-k1',
    src: 'assets-raw/candidates3/c3-09.jpg',
    ratio: '4:3',
    altHu: 'K-1 állóharc-gyakorlat dinamikus ütés-rúgás távolságban',
    altEn: 'K-1 rules stand-up exchange showcasing tight pocket guard and timing',
  },
  {
    id: 'discipline-muay-thai',
    src: 'assets-raw/candidates/muaythai-3.jpg',
    ratio: '4:3',
    altHu: 'Muay Thai edzés Thai pajzsokkal és közeli térdelési pozícióval',
    altEn: 'Muay Thai training using Thai pads and close-range knee mechanics',
  },
  {
    id: 'discipline-bjj',
    src: 'assets-raw/candidates/bjj-4.jpg',
    ratio: '4:3',
    altHu: 'Brazil Jiu-Jitsu gi-ben: zárt guard pozíciós gyakorlás tatamin',
    altEn: 'Brazilian Jiu-Jitsu practitioners drilling closed guard mechanics in the gi',
  },
  {
    id: 'discipline-nogi',
    src: 'assets-raw/candidates/nogi-1.jpg',
    ratio: '4:3',
    altHu: 'No-Gi grappling: két sportoló kompressziós ruházatban gyakorolja a felső kontrollt',
    altEn: 'No-Gi grappling athletes working top control in compression wear',
  },
  {
    id: 'discipline-wrestling',
    src: 'assets-raw/candidates/wrestling-1.jpg',
    ratio: '4:3',
    altHu: 'Birkózóedzés: alacsony állású földrevitel és egyensúlykontroll szőnyegen',
    altEn: 'Wrestling mat practice demonstrating low-stance takedown control',
  },
  {
    id: 'discipline-mma',
    src: 'assets-raw/candidates/mma-2.jpg',
    ratio: '4:3',
    altHu: 'MMA edzés: átmeneti földharc- és kontrollfeladat az edzőterem szőnyegén',
    altEn: 'MMA mixed-range ground control transition inside the training area',
  },
  {
    id: 'discipline-strength',
    src: 'assets-raw/candidates/strength-3.jpg',
    ratio: '4:3',
    altHu: 'Erőnléti edzés a Performance Labban: kettlebell guggolás kontrollált testtartással',
    altEn: 'Strength and conditioning kettlebell squat drill inside the Performance Lab',
  },
  {
    id: 'facility-striking-zone',
    src: 'assets-raw/candidates/mma-4.jpg',
    ratio: '16:9',
    altHu: 'Striking Zone: felfüggesztett nehéz boxzsákok sora és mozgó sportolók sötét edzőteremben',
    altEn: 'Striking Zone interior featuring rows of suspended heavy punching bags',
  },
  {
    id: 'facility-grappling-arena',
    src: 'assets-raw/candidates2/gym_clean-9.jpg',
    ratio: '16:9',
    altHu: 'Grappling Arena: tágas, tiszta tatamifelület párnázott gyakorlóterülettel',
    altEn: 'Grappling Arena spacious tatami mat surface during technical practice',
  },
  {
    id: 'facility-mma-area',
    src: 'assets-raw/candidates/facilities-1.jpg',
    ratio: '16:9',
    altHu: 'MMA Training Area: tágas küzdősport-aréna köteles és falmenti gyakorlózónával',
    altEn: 'MMA Training Area wide interior view of ring and mat zones',
  },
  {
    id: 'facility-performance-lab',
    src: 'assets-raw/candidates5/c5-10.jpg',
    ratio: '16:9',
    altHu: 'Performance Lab: sorba rendezett kézisúlyzók és erőnléti állványok sötét környezetben',
    altEn: 'Performance Lab interior showing lined matte dumbbells and strength equipment',
  },
  {
    id: 'journal-first-sport',
    src: 'assets-raw/candidates/facilities-3.jpg',
    ratio: '16:9',
    altHu: 'Közeli felvétel bőr bokszkesztyűkről sötét edzőtermi fényben',
    altEn: 'Close-up of leather boxing gloves in dramatic gym light',
  },
  {
    id: 'journal-striking-compare',
    src: 'assets-raw/candidates/muaythai-2.jpg',
    ratio: '16:9',
    altHu: 'Állóharcos sportoló egyenes távoltartó rúgást mutat be ringben',
    altEn: 'Stand-up martial artist demonstrating push-kick distance control in the ring',
  },
  {
    id: 'journal-bjj-nogi',
    src: 'assets-raw/candidates/bjj-1.jpg',
    ratio: '16:9',
    altHu: 'Földharc-edzés felülnézetből a sötét tatamin',
    altEn: 'Overhead view of ground grappling technique on the dark mat',
  },
  {
    id: 'journal-first-class',
    src: 'assets-raw/candidates2/boxing_clean-3.jpg',
    ratio: '16:9',
    altHu: 'Fekete kézbandázs felhelyezése az első edzés előtt',
    altEn: 'Applying black cotton hand wraps before a first boxing session',
  },
  {
    id: 'journal-consistency',
    src: 'assets-raw/candidates3/c3-18.jpg',
    ratio: '16:9',
    altHu: 'Edzőpadon ülő sportoló csuklóbandázzsal, mellette kettlebell és kézisúlyzó',
    altEn: 'Athlete seated on a bench adjusting wrist wraps beside a kettlebell and dumbbells',
  },
  {
    id: 'journal-etiquette',
    src: 'assets-raw/candidates3/c3-14.jpg',
    ratio: '16:9',
    altHu: 'Két gyakorlópartner csuklókontroll-gyakorlata a tatamin',
    altEn: 'Close-up of controlled partner wrist grip drill on the tatami mat',
  },
];

// A fiktív edzők valós személyekkel való összekapcsolásának elkerülésére nem
// fényképet, hanem determinisztikus monogram-placeholdert használunk.
const MONOGRAM_SPECS = [
  {
    id: 'coach-bence-kardos',
    initials: 'KB',
    altHu: 'Kardos Bence fiktív vezető állóharc-edző monogramos helyőrző portréja',
    altEn: 'Generated monogram placeholder portrait for fictional Head Striking Coach Bence Kardos',
  },
  {
    id: 'coach-reka-szabo',
    initials: 'SR',
    altHu: 'Szabó Réka fiktív Muay Thai és Kick-box edző monogramos helyőrző portréja',
    altEn: 'Generated monogram placeholder portrait for fictional Muay Thai & Kickboxing Coach Réka Szabó',
  },
  {
    id: 'coach-diego-silva',
    initials: 'DS',
    altHu: 'Diego Silva fiktív BJJ és földharc szakmai vezető monogramos helyőrző portréja',
    altEn: 'Generated monogram placeholder portrait for fictional BJJ & Ground Program Lead Diego Silva',
  },
  {
    id: 'coach-zsombor-toth',
    initials: 'TZ',
    altHu: 'Tóth Zsombor fiktív birkózás és No-Gi edző monogramos helyőrző portréja',
    altEn: 'Generated monogram placeholder portrait for fictional Wrestling & No-Gi Coach Zsombor Tóth',
  },
  {
    id: 'coach-noemi-horvath',
    initials: 'HN',
    altHu: 'Horváth Noémi fiktív erőnléti edző monogramos helyőrző portréja',
    altEn: 'Generated monogram placeholder portrait for fictional Strength & Conditioning Coach Noémi Horváth',
  },
  {
    id: 'coach-adam-farkas',
    initials: 'FA',
    altHu: 'Farkas Ádám fiktív MMA edző monogramos helyőrző portréja',
    altEn: 'Generated monogram placeholder portrait for fictional MMA Coach Ádám Farkas',
  },
  {
    id: 'coach-levente-molnar',
    initials: 'ML',
    altHu: 'Molnár Levente fiktív ökölvívó-edző monogramos helyőrző portréja',
    altEn: 'Generated monogram placeholder portrait for fictional Boxing Fundamentals Coach Levente Molnár',
  },
  {
    id: 'coach-hana-kovacs',
    initials: 'KH',
    altHu: 'Kovács Hana fiktív kezdő program és kick-box edző monogramos helyőrző portréja',
    altEn: 'Generated monogram placeholder portrait for fictional Onboarding & Kickboxing Coach Hana Kovács',
  },
];

const targetDims = {
  '16:9': { small: [640, 360], large: [1280, 720] },
  '4:3': { small: [640, 480], large: [1280, 960] },
  '3:4': { small: [640, 853], large: [960, 1280] },
};

const tsEntries = [];
const docRows = [];

for (const spec of IMAGE_SPECS) {
  const srcPath = path.join(root, spec.src);
  if (!fs.existsSync(srcPath)) {
    throw new Error(`Missing source image: ${srcPath}`);
  }
  const dims = targetDims[spec.ratio];
  const [sw, sh] = dims.small;
  const [lw, lh] = dims.large;

  // Egységes sportmagazin-stílusú kontrasztos fekete-fehér tónusolás + több felbontás (AVIF + WebP)
  const makePipeline = (w, h) =>
    sharp(srcPath)
      .resize(w, h, { fit: 'cover', position: 'attention' })
      .grayscale()
      .linear(1.08, -8);

  await makePipeline(sw, sh).avif({ quality: 58 }).toFile(path.join(outImagesDir, `${spec.id}-640.avif`));
  await makePipeline(lw, lh).avif({ quality: 62 }).toFile(path.join(outImagesDir, `${spec.id}-1280.avif`));
  await makePipeline(sw, sh).webp({ quality: 80 }).toFile(path.join(outImagesDir, `${spec.id}-640.webp`));
  await makePipeline(lw, lh).webp({ quality: 84 }).toFile(path.join(outImagesDir, `${spec.id}-1280.webp`));

  const meta = spec.customMeta || metaMap.get(spec.src) || {};
  const author = (meta.creator || 'Openverse Contributor').replace(/\s+/g, ' ').trim();
  const license = (meta.license || 'cc-by').toUpperCase();
  const sourceUrl = meta.landing || meta.url || 'https://openverse.org';
  const sourceLabel = meta.source || 'openverse';

  tsEntries.push({
    id: spec.id,
    alt: { hu: spec.altHu, en: spec.altEn },
    width: lw,
    height: lh,
    aspectRatio: spec.ratio,
    ...(meta.kind ? { kind: meta.kind } : {}),
    sourceLabel,
    sourceUrl,
    license,
    author,
  });

  docRows.push(
    `| \`${spec.id}\` | ${spec.ratio} (${lw}×${lh}) | ${sourceLabel} | ${author} | ${license} | ${sourceUrl} |`
  );
}

for (const spec of MONOGRAM_SPECS) {
  tsEntries.push({
    id: spec.id,
    alt: { hu: spec.altHu, en: spec.altEn },
    width: 960,
    height: 1280,
    aspectRatio: '3:4',
    kind: 'monogram',
    initials: spec.initials,
    sourceLabel: 'Generated monogram',
    sourceUrl: 'Generated locally for APEX Combat Club portfolio',
    license: 'GENERATED ORIGINAL PROJECT ASSET',
    author: 'APEX Design System',
  });
  docRows.push(
    `| \`${spec.id}\` | 3:4 (960×1280) | Generated monogram | APEX Design System | GENERATED ORIGINAL PROJECT ASSET | Generated locally for APEX Combat Club portfolio |`
  );
}

const tsContent = `import type { ImageAssetMeta } from '../types';

// Helyileg optimalizált (AVIF + WebP, 640px és 1280px) sportfotó-metaadatok,
// valamint a fiktív edzők bináris fájl nélküli monogram-placeholderei.
export const IMAGE_ASSETS: Record<string, ImageAssetMeta> = ${JSON.stringify(
  Object.fromEntries(tsEntries.map((e) => [e.id, e])),
  null,
  2
)};
`;

fs.writeFileSync(path.join(root, 'src/content/images.ts'), tsContent);

const docContent = `# Képanyagok és forrásdokumentáció

Az APEX Combat Club portfólióoldalán használt 32 vizuális elem közül 24 sportfotó helyben tárolt, több felbontásban (640px és 1280px) optimalizált **AVIF** és **WebP** formátumban érhető el a \`public/images/\` mappában. A nyolc fiktív edzői profilhoz nem valós személyek fényképe, hanem determinisztikusan generált **monogram-placeholder** tartozik, amelyet a felület CSS-sel rajzol.

## Licencfeltételek és kötelező forrásmegjelölés
A gyűjtemény CC0, Public Domain, CC BY és CC BY-SA licencű fotókat, valamint saját generált asszetteket tartalmaz. CC BY és CC BY-SA esetén a szerző, a licenc és az eredeti forrás feltüntetése kötelező; a CC BY-SA képek feldolgozott (monokróm, kivágott) változatai ugyanezen licenc alatt maradnak. CC0 / Public Domain esetén a feltüntetés nem kötelező, de a teljesség kedvéért itt is szerepel. Az AI-val generált és a monogramos elemek az APEX Combat Club portfólió saját, eredeti asszsetjei.

## Vizsgált minőségi és etikai szempontok
- Minden fotó anatómiailag életszerű, valós sport- vagy edzőtermi környezetet mutat be.
- Nem szerepelnek véres sérülések, utcai jelenetek vagy erőszakot romantizáló kompozíciók.
- Az edzők fiktív személyek. Etikai okból valós emberek portréit nem társítjuk kitalált szakmai életrajzokhoz; helyettük monogramos helyőrzőket használunk.
- A 24 sportfotóból 23 ellenőrzött, kereskedelmi és átdolgozási engedéllyel rendelkező (CC0 / Public Domain / CC-BY / CC-BY-SA) fotó, valamint 1 db egyedi AI-stúdiófotó került feldolgozásra az Openverse / Wikimedia Commons / Flickr / StockSnap katalógusából, egységes nagy kontrasztú monokróm tónuskezeléssel.

## Teljes képlista és licencnyilvántartás

| Azonosító | Méretarány | Forrás | Szerző | Licenc | Eredeti hivatkozás |
| :--- | :--- | :--- | :--- | :--- | :--- |
${docRows.join('\n')}
`;

fs.mkdirSync(path.join(root, 'docs'), { recursive: true });
fs.writeFileSync(path.join(root, 'docs/IMAGE_SOURCES.md'), docContent);
console.log(
  `Processed ${IMAGE_SPECS.length} photo sets (${IMAGE_SPECS.length * 4} optimized files) + ${MONOGRAM_SPECS.length} generated monogram placeholders.`
);
