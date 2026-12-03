# Lighthouse teljesítmény- és minőségmérés

Ez a dokumentum a 2026-12-02-i Lighthouse mérések eredményeit rögzíti. A cél a mérési módszer, a kapott pontszámok és a következő lépések visszakereshető dokumentálása.

A dokumentum **két mérési kört** tartalmaz: az első a hydrationhiba (`React #418`) javítása előtti állapotot, a második a javítás utáni újramérést mutatja be.

## Mérési környezet és módszer

- **Lighthouse:** 13.7.0 (az első mérés 13.6.0-cal készült)
- **Node.js:** v26.13.0
- **npm:** 11.20.0
- **Szerver:** `npm run build` után `npm run preview -- --port 4173 --host 127.0.0.1`
- **Tesztelt origin:** `http://127.0.0.1:4173`
- **Böngésző:** Lighthouse beépített headless Chrome futtatása
- **Terjedelem:** a főoldal, az interaktív órarend és a bérletválasztó mobil/desktop nézetei

A build környezetében a `VITE_SITE_URL` és a `VITE_ALLOW_INDEXING` nincs beállítva. Ezért az oldalak demonstrációs `noindex, nofollow` metát és `robots.txt` tiltást kapnak, ami szándékos, de a SEO pontszámot érinti.

## Újrafuttatás

A mérések az alábbi parancsokkal ismételhetők meg:

```bash
npm ci
npm run build
npm run preview -- --port 4173 --host 127.0.0.1
```

Külön ablakban, mobilnézethez:

```bash
npx lighthouse http://127.0.0.1:4173/hu \
  --output=json --output=html \
  --output-path=docs/lighthouse/home-mobile \
  --chrome-flags="--headless=new" --quiet
```

Desktop nézethez a `--preset=desktop` kapcsoló adható hozzá. Az órarend mobil URL-je a `view=daily` paramétert is tartalmazta, az ütemező pedig a `?week=2026-11-30` rögzített tesztadatot kapta. A generált HTML és JSON riportok a `docs/lighthouse/` könyvtárba kerülnek, amely gitignore-olt generált kimenet.

## Eredmények — második mérés (hydrationjavítás után, 2026-12-02)

### Kategóriapontszámok

| Jelentés | Útvonal / nézet | Performance | Accessibility | Best Practices | SEO |
| :--- | :--- | ---: | ---: | ---: | ---: |
| `home-mobile` | `/hu` mobil | 96 | 96 | 100 | 66 |
| `home-desktop` | `/hu` desktop | 99 | 96 | 100 | 66 |
| `schedule-mobile` | `/hu/schedule?week=2026-11-30&view=daily` mobil | 96 | 98 | 100 | 63 |
| `schedule-desktop` | `/hu/schedule?week=2026-11-30` desktop | 100 | 93 | 100 | 63 |
| `membership-finder-mobile` | `/hu/membership-finder` mobil | 100 | 100 | 100 | 63 |

A pontszámok 0–100 közötti egész értékek.

### Web Vitals és erőforrásadatok

| Jelentés | FCP | LCP | TBT | CLS | Speed Index | Teljes letöltés | Becsült fel nem használt JS |
| :--- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| `home-mobile` | 0.8 s | 1.6 s | 200 ms | 0.029 | 2.7 s | 984 KiB | 83 KiB |
| `home-desktop` | 0.4 s | 0.6 s | 20 ms | 0.049 | 0.8 s | 892 KiB | 83 KiB |
| `schedule-mobile` | 0.8 s | 0.8 s | 230 ms | 0.006 | 2.0 s | 537 KiB | 85 KiB |
| `schedule-desktop` | 0.4 s | 0.4 s | 10 ms | 0.002 | 0.7 s | 537 KiB | 87 KiB |
| `membership-finder-mobile` | 0.8 s | 0.8 s | 40 ms | 0 | 2.1 s | 431 KiB | 94 KiB |

### Összevetés az első méréssel

| Jelentés | Performance | LCP | TBT | CLS | Konzolhibák |
| :--- | ---: | ---: | ---: | ---: | ---: |
| `home-mobile` | 43 → 96 | 7.1 s → 1.6 s | 3,210 ms → 200 ms | 0 → 0.029 | #418 → 0 |
| `home-desktop` | 58 → 99 | 1.5 s → 0.6 s | 320 ms → 20 ms | 0.556 → 0.049 | #418 → 0 |
| `schedule-mobile` | 56 → 96 | 6.9 s → 0.8 s | 770 ms → 230 ms | 0 → 0.006 | #418 → 0 |
| `schedule-desktop` | 74 → 100 | 1.3 s → 0.4 s | 10 ms → 10 ms | 0.556 → 0.002 | #418 → 0 |
| `membership-finder-mobile` | 79 → 100 | 5.5 s → 0.8 s | 110 ms → 40 ms | 0.029 → 0 | #418 → 0 |

A `React #418` hydration hiba minden mérésből eltűnt, és a teljesítmény javulása szerint a korábbi alacsony pontszámok fő oka a sikertelen hidráció utáni kliensoldali újrarenderelés volt.

## Első mérés (hydrationjavítás előtt, 2026-12-02)

### Kategóriapontszámok

| Jelentés | Útvonal / nézet | Performance | Accessibility | Best Practices | SEO |
| :--- | :--- | ---: | ---: | ---: | ---: |
| `home-mobile` | `/hu` mobil | 43 | 96 | 96 | 66 |
| `home-desktop` | `/hu` desktop | 58 | 96 | 96 | 66 |
| `schedule-mobile` | `/hu/schedule?week=2026-11-30&view=daily` mobil | 56 | 98 | 96 | 63 |
| `schedule-desktop` | `/hu/schedule?week=2026-11-30` desktop | 74 | 93 | 96 | 63 |
| `membership-finder-mobile` | `/hu/membership-finder` mobil | 79 | 100 | 96 | 63 |

### Web Vitals és erőforrásadatok

| Jelentés | FCP | LCP | TBT | CLS | Speed Index | Teljes letöltés | Becsült fel nem használt JS |
| :--- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| `home-mobile` | 0.8 s | 7.1 s | 3,210 ms | 0 | 5.1 s | 983 KiB | 81 KiB |
| `home-desktop` | 0.6 s | 1.5 s | 320 ms | 0.556 | 1.6 s | 891 KiB | 81 KiB |
| `schedule-mobile` | 0.8 s | 6.9 s | 770 ms | 0 | 3.7 s | 970 KiB | 84 KiB |
| `schedule-desktop` | 0.5 s | 1.3 s | 10 ms | 0.556 | 0.9 s | 908 KiB | 84 KiB |
| `membership-finder-mobile` | 0.9 s | 5.5 s | 110 ms | 0.029 | 1.7 s | 975 KiB | 88 KiB |

## A hydrationhiba kivizsgálása és javítása

A `React #418` hiba két egymást erősítő okból származott:

1. **Hiányzó lapos `.html` fájlok:** a prerender csak `/{oldal}/index.html` fájlokat állított elő. A kiterjesztés nélküli clean URL-eket (pl. `/hu/about`) a `vite preview` — és hasonlóan más statikus hostok — az `index.html` fallbackre írták át, így a főoldal HTML-je töltődött be minden aloldalhoz, miközben a kliens a tényleges oldalt renderelte.
2. **URL-paraméterek a kezdeti állapotban:** az órarend és a próbaedzés-felület a `useState` inicializálásakor már beolvasta a keresési paramétereket (`?view=daily`, `?discipline=`, `?occurrence=`, `?week=`), miközben a szerver a paraméterek nélküli HTML-t adta. A megosztott linkek így szintén hibát okoztak.

A kiegészítő javítások: egységes buildidőbélyeg (`apex-build-time` meta + `useSyncExternalStore` a `useNowBudapest` hookban), a `plannerStore` localStorage-hydratációjának halasztása, valamint a lusta route-ok `Suspense`-kezelésének egységesítése.

A javítás óta az `e2e/hydration.spec.ts` mind a 77 prerenderelt oldalt (összesen 156 teszt, desktop + mobil) ellenőrzi, és a `scripts/prerender.mjs` minden route-hoz mindkét fájlformátumot (`index.html` és lapos `.html`) is előállít.

## Fő megállapítások (második mérés alapján)

### SEO

Minden jelentésben az `is-crawlable` audit hibát jelez, mert a build demonstrációs `noindex, nofollow` metát és `robots.txt` tiltást tartalmaz. Ez a jelenlegi portfólió-konfigurációval konzisztens. Ha a projektet valóban indexelhető éles oldalként szeretnék futtatni, a `VITE_ALLOW_INDEXING=true` és a `VITE_SITE_URL` környezeti változókat kell beállítani, majd újra buildelni.

### Best Practices

Mind a öt mérés 100 pontot kap. A korábbi `errors-in-console` hibát okozó `React #418` konzolhiba eltűnt.

### Accessibility

- **`label-content-name-mismatch`:** a fejléc logójának `aria-label="APEX Combat Club"` értéke és a nyelvváltó `aria-label` értéke nem fedi le teljesen a látható szöveget a Lighthouse szabálya szerint.
- **`color-contrast`:** a főoldal „ma teljesített edzések” listáján a coachnevek `opacity-65` halványítás miatt 3.42:1 kontrasztot adnak (#929991/#636862 a #0B0D0C hátteren, 4.5:1 kellene). Ez az `e2e/apex.spec.ts` 26–28-as axe-core tesztjében is megjelenik.
- **`heading-order`:** a mobil órarend 1 hibát jelez; a napi nézetben `h3` szintlépés fordul elő.
- **`target-size`:** az asztali órarend 34 interaktív elemet jelez, ahol az „edzés hozzáadása” gombok 22×22 px méretűek, az ajánlott 24×24 px alatt.

### Performance

- A mobil főoldal LCP 1.6 s, TBT 200 ms — a korábbi 7.1 s / 3,210 ms radikális javulás.
- A legnagyobb fel nem használt JS-mentés a `vendor-react` és `vendor-motion` chunkokban van, körülbelül 83–94 KiB.
- A teljes oldal súlya 431–984 KiB között mozog; a legnagyobb egyedi erőforrások a hero/kategória képek és a React/Motion vendor bundle-ök.

### Agentic Browsing (kísérleti kategória)

A Lighthouse 13.7.0 kísérleti `Agentic Browsing` kategóriájának eredménye minden mérésben 50. A legfontosabb hiányosságok a `llms.txt` és az ARD manifest hiánya; a WebMCP auditok nem alkalmazhatók. Mivel ez kísérleti kategória, a fő értékelésben nem számítottuk bele a klasszikus négy kategóriába.

## Prioritált következő lépések

1. **Accessibility javítások:** a `opacity-65` coachnév-lista kontrasztja, a `aria-label`/látható szöveg összhang, a címszint-rend és a 24×24 px touch target méret — ezek az egyetlen megmaradt automatikus minőségi hiányosságok.
2. **Bundle-méretek:** a `vendor-react` és `vendor-motion` fel nem használt részeinek (~83–94 KiB) csökkentése.
3. **SEO/indexelhetőség:** éles üzembe helyezéskor a `VITE_SITE_URL` és `VITE_ALLOW_INDEXING` beállítása.
4. **Újramérés:** minden érdemi változás után újra kell futtatni ugyanazokat a Lighthouse parancsokat, és frissíteni ezt a táblázatot.
