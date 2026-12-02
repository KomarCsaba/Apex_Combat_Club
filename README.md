# APEX Combat Club — Prémium küzdősportközpont és edzőterem portfólióreferencia

![APEX Combat Club asztali főoldal](docs/portfolio/desktop-home.png)

> **Demonstrációs nyilatkozat:** Az APEX Combat Club egy **fiktív budapesti küzdősportközpont és erőnléti edzőterem** webfejlesztési portfóliókoncepciója. Az oldalon megjelenő edzők, edzések, órarendek, árak, helyszínadatok és jelentkezési folyamatok kizárólag demonstrációs célokat szolgálnak; valódi foglalás, fizetés vagy személyesadat-továbbítás nem történik.

---

## Portfólióképernyőképek

Az összes alábbi felvétel a lefordított, működő webalkalmazásról készült asztali (`1440×900`) és mobilos (`390×844`) nézetekben:

| Nézet | Képernyőkép |
| :--- | :--- |
| Asztali főoldal (Hero) | [docs/portfolio/desktop-home.png](docs/portfolio/desktop-home.png) |
| Teljes főoldal | [docs/portfolio/desktop-home-full.png](docs/portfolio/desktop-home-full.png) |
| Mobilos főoldal | [docs/portfolio/mobile-home.png](docs/portfolio/mobile-home.png) |
| Sportágak katalógusa | [docs/portfolio/disciplines-catalog.png](docs/portfolio/disciplines-catalog.png) |
| Sportág részletes oldala (Muay Thai) | [docs/portfolio/discipline-detail.png](docs/portfolio/discipline-detail.png) |
| Heti órarend (Asztali táblázat) | [docs/portfolio/weekly-schedule.png](docs/portfolio/weekly-schedule.png) |
| Mobilos napi órarend | [docs/portfolio/mobile-daily-schedule.png](docs/portfolio/mobile-daily-schedule.png) |
| Személyes heti edzéstervező | [docs/portfolio/training-planner.png](docs/portfolio/training-planner.png) |
| Egyéni edzői profil | [docs/portfolio/coach-profile.png](docs/portfolio/coach-profile.png) |
| Bérlet-összehasonlítás | [docs/portfolio/membership-comparison.png](docs/portfolio/membership-comparison.png) |
| Személyre szabott bérletválasztó eredménye | [docs/portfolio/membership-finder-result.png](docs/portfolio/membership-finder-result.png) |
| Próbaedzésre jelentkezés | [docs/portfolio/trial-booking.png](docs/portfolio/trial-booking.png) |
| Interaktív teremalaprajz | [docs/portfolio/facilities-floorplan.png](docs/portfolio/facilities-floorplan.png) |

---

## 1. Projektbemutatás és Márkaidentitás

Az **APEX Combat Club** (röviden: **APEX**) egy modern, kétnyelvű (`HU` / `EN`) digitális sportközpont-koncepció, amely egyszerre szólítja meg az első edzésükre készülő teljesen kezdőket és a rendszeresen gyakorló vagy versenyzői szemléletű sportolókat.

- **Elsődleges szlogen:** *A FEGYELEM FORMÁL.* (`BUILT THROUGH DISCIPLINE.`)
- **Másodlagos üzenet:** *Edzés céllal. Fejlődés határok nélkül.* (`Train with purpose. Become more.`)
- **Kilenc szakág:** Ökölvívás, Kick-box, K-1, Muay Thai, Brazil Jiu-Jitsu (Gi), No-Gi Grappling, Birkózás, MMA, Strength & Conditioning.
- **Etikai alapelvek:** A kommunikáció befogadó, mellőzi a kitalált bajnoki címeket, eredménygaranciákat, testalkat-megszégyenítést és a képernyőn kívüli kemény sparring romantizálását.

---

## 2. Designkoncepció

A megjelenést kortárs sportkampányok, edzőtermi arculatok és modern sportmagazinok inspirálták:

- **Színpaletta:** Elsődleges háttér `#0B0D0C`, másodlagos felület `#171A18`, kontrasztos világos szakaszok `#F1F3EE`, szövegek `#F5F7F2` / `#101210`, visszafogott szürke `#929991`, elválasztók `#303630`, sportos kiemelő limezöld `#C6F432` (minden limezöld felületen sötét `#101210` szöveggel a magas WCAG-kontrasztért).
- **Tipográfia:** `Barlow Condensed` (600/700/800) nagybetűs kampánycímsorok + `Inter` törzsszöveg (`@fontsource` lokális csomagból, teljes magyar ékezetes támogatással).
- **Kompozíció és animációk:** Aszimmetrikus rácsok, lecsapott élű (`clip-chamfer`) grafikai elemek, váltakozó fekete és törtfehér szakaszok, `Motion` alapú gyors sportos átmenetek (`prefers-reduced-motion` tiszteletben tartásával és megállítható sportági szalaggal).

---

## 3. Technológiai stack

- **Frontend:** React 19, Vite 8, TypeScript (strict mode), React Router 7
- **Stílus & Animáció:** Tailwind CSS v4 (`@tailwindcss/vite`), egyedi CSS designrendszer, Motion
- **Állapotkezelés & Űrlapok:** Zustand (edzéstervező), React Hook Form + Zod
- **Időkezelés & Nyelvesítés:** `date-fns` + `date-fns-tz`, `react-i18next` (`HU` / `EN`)
- **Ikonok & Betűtípusok:** Lucide Icons, `@fontsource/barlow-condensed`, `@fontsource/inter`
- **Minőségbiztosítás:** ESLint, Vitest, React Testing Library, Playwright, `@axe-core/playwright`, GitHub Actions

---

## 4. React és Vite architektúra

```text
src/
├── app/                # Útvonalkezelés route-alapú code splittinggel (React.lazy)
├── components/
│   ├── animations/     # KineticReveal, DiagonalFrame, DisciplineTicker
│   ├── layout/         # Navbar, MobileBottomNav, Footer, PageShell
│   ├── schedule/       # WeeklyGrid, DailyList, ClassDetailModal
│   └── ui/             # ApexLogo, LevelBadge, ResponsiveImage, SeoHead, ClosingCtaBand
├── config/             # SITE_CONFIG, időzóna, hét-hónap szorzó
├── content/            # Központi típusbiztos TypeScript adatfájlok és elérési réteg (index.ts)
├── features/           # Összetett funkcionális modulok (schedule, planner, finder, trial, coaches, facilities, memberships)
├── hooks/              # useLocale, useNowBudapest
├── i18n/               # hu.ts, en.ts, i18next inicializálás
├── lib/                # Tiszta, tesztelhető motorok: scheduleEngine, plannerEngine, membershipEngine, validation, formatters
├── pages/              # 18 lokalizált oldal + egyedi 404 oldal
├── stores/             # usePlannerStore (Zustand + opcionális LocalStorage mentés)
├── styles/             # Tailwind v4 tokenek és egyedi sportgrafikai osztályok
└── types/              # Teljes tartalmi és logikai típusdefiníciók
```

### Build-idejű prerender és SEO
A `scripts/prerender.mjs` a `vite build` után lefuttat egy SSR-fordítást (`src/entry-server.tsx`), és legenerálja az összes publikus `/hu/...` és `/en/...` útvonal (beleértve a 9 sportág-, 8 edző- és 6 cikkoldalt), valamint a `/404.html`, `/sitemap.xml` és `/robots.txt` fájlokat egyedi `title`, `description`, `og:*`, `canonical`, `hreflang` és `noindex` tagekkel. Az indexelés a `VITE_ALLOW_INDEXING=true` környezeti változóval kapcsolható be.

---

## 5. Üzleti logika és algoritmusok

### Órarend-generálás és `Europe/Budapest` időzónakezelés (`src/lib/scheduleEngine.ts`)
- A 49 heti ismétlődő óra (`RECURRING_CLASSES`) és a dátumspecifikus kivételek (`SCHEDULE_EXCEPTIONS` — elmaradás, helyettesítő edző, időpontmódosítás, ünnepnap, egyszeri különedzés) alapján építi fel az adott hét eseményeit (`generateWeekOccurrences`).
- Minden dátum- és időszámítás a `date-fns-tz` segítségével `Europe/Budapest` időzónában történik, pontosan kezelve a téli (`CET`, UTC+1) és nyári (`CEST`, UTC+2) óraátállításokat.
- A párhuzamos edzéseket az `assignParallelColumns` intervallum-elosztó algoritmus helyezi el ütközésmentes oszlopokban.
- A főoldali **Mai edzések** modul és a próbaedzés-választó a budapesti idő szerint határozza meg a már lezajlott és következő alkalmakat.

### Edzéstervező (`src/lib/plannerEngine.ts` + `src/stores/plannerStore.ts`)
- Összesíti a heti alkalmakat, perceket, érintett sportágakat és napi megoszlást.
- A `detectPlanConflicts` automatikusan figyelmeztet, ha két kiválasztott edzés ugyanazon a naptári napon időben átfedi egymást.
- A `generateIcsCalendar` RFC 5545 formátumú `.ics` naptárfájlt állít elő `[APEX DEMO]` megjelöléssel, 75 oktettes sorhajtással és CRLF sorvégződésekkel.
- A LocalStorage mentés opcionális, és kizárólag edzésazonosítókat valamint nézetbeállításokat tárol.

### Bérletajánlási algoritmus (`src/lib/membershipEngine.ts`)
- Külső AI nélkül, teljesen determinisztikus szabályok alapján értékel.
- A havi becsült alkalomszám képlete: `heti gyakoriság × 4,33` kerekítve (`variable`: `2`, `1x`: `4`, `2x`: `9`, `3x`: `13` alkalom/hó; `4plus`: 4–7 pontos heti alkalom megadásával 17–30 alkalom/hó).
- Előnyben részesíti a legolcsóbb olyan csomagot, amely minden kiválasztott sportágot, havi alkalomszámot és költségkeretet teljesít (nem tolja automatikusan előre a drágább bérletet).
- Korlátlan bérleteknél szigorúan `null` értéket ad alkalmonkénti költségként. Ha egyetlen csomag sem teljesíti az összes feltételt, `noExactMatch: true` jelzéssel mutatja a legközelebbi alternatívákat.

### Próbaedzési jelentkezés (`src/features/trial/TrialBookingWizard.tsx`)
- 6 lépéses folyamat `React Hook Form` és `Zod` validációval, URL-paraméterből (`?discipline=`, `?occurrence=`) előválasztható értékekkel.
- A 3. lépés kizárólag jövőbeli, nem elmaradó és próbaedzésként jelölt alkalmakat enged kiválasztani.
- Külön kéri a látogatót, hogy ne adjon meg valódi személyes vagy egészségügyi adatokat; befejezéskor minden beírt kapcsolattartási mezőt töröl, és semmilyen hálózati továbbítást nem végez.

---

## 6. Tartalom bővítése és karbantartása

Új tartalmi elemek hozzáadása nem igényel komponensmódosítást, a központi `src/content/` réteg és a `src/lib/validation.ts` ellenőrzi az összhangot:

- **Új sportág:** Adj hozzá egy `Discipline` objektumot a `src/content/disciplines.ts` fájlhoz egyedi `id`/`slug` értékkel és létező `imageId`-vel.
- **Új edző:** Adj hozzá egy `Coach` objektumot a `src/content/coaches.ts` fájlhoz érvényes `disciplineIds` tömbbel.
- **Új órarendi edzés:** Adj hozzá egy `RecurringClass` elemet a `src/content/schedule.ts` fájlba; futtasd az `npm run test:run` parancsot, amely ellenőrzi, hogy nincs edzői vagy teremütközés.
- **Órarendi kivétel:** Adj hozzá egy `ScheduleException` rekordot a `SCHEDULE_EXCEPTIONS` tömbhöz (`cancelled`, `substitute-coach`, `time-change`, `holiday`, vagy `special-class`).
- **Bérletek szerkesztése:** Frissítsd a `src/content/memberships.ts` fájlt pozitív `priceHuf` és valid `disciplineIds` értékekkel.
- **Fordítások:** A felületi szövegek a `src/i18n/hu.ts` és `src/i18n/en.ts` fájlokban találhatók; a tartalmi objektumok beépített `{ hu, en }` mezőkkel rendelkeznek.
- **Képek és licencnyilvántartás:** Lásd a teljes dokumentációt a [docs/IMAGE_SOURCES.md](docs/IMAGE_SOURCES.md) fájlban.
- **Képek újraoptimalizálása:** Az `npm run images:optimize` a helyi, nem verziózott `assets-raw/` nyersanyagkönyvtárat várja (a generált mintaforrás helye: `assets-raw/generated/personal-training-pads.jpg`).

---

## 7. Helyi indítás, tesztelés és telepítés

### Helyi fejlesztés
```bash
npm ci
npm run dev
```

### Ellenőrzések és tesztek futtatása
```bash
npm run typecheck      # Szigorú TypeScript ellenőrzés
npm run lint           # ESLint ellenőrzés
npm run test:run       # Vitest unit- és komponenstesztek
npm run build          # Production build + statikus prerender (dist/)
npx playwright install chromium
npm run test:e2e       # Playwright E2E és axe-core akadálymentességi tesztek
```

A legutóbbi Lighthouse 13.6.0 mérés, a kapott pontszámok és a következő optimalizálási lépések a [docs/LIGHTHOUSE.md](docs/LIGHTHOUSE.md) fájlban találhatók.

### Ingyenes deploy Vercelre vagy Netlifyra
A repository tartalmazza a `vercel.json` és `netlify.toml` fájlokat.
- **Vercel:** Importáld a Git-tárolót, Build command: `npm run build`, Output directory: `dist`.
- **Netlify:** Build command: `npm run build`, Publish directory: `dist`.
- **Indexelés engedélyezése (opcionális):** Állítsd be a `VITE_ALLOW_INDEXING=true` környezeti változót build előtt.
- **Oldalgyökér megadása:** A canonical, hreflang és sitemap URL-ekhez állítsd be a `VITE_SITE_URL` változót (pl. `https://your-project.vercel.app`). Érték nélkül a build domainfüggetlen metaadatokat generál, beégetett példadomain nélkül.
