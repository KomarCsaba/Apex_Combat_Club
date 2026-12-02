# Lighthouse teljesítmény- és minőségmérés

Ez a dokumentum a 2026-12-02-i Lighthouse mérés eredményeit rögzíti. A cél a mérési módszer, a kapott pontszámok és a következő lépések visszakereshető dokumentálása.

## Mérési környezet és módszer

- **Lighthouse:** 13.6.0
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

## Eredmények

### Kategóriapontszámok

| Jelentés | Útvonal / nézet | Performance | Accessibility | Best Practices | SEO |
| :--- | :--- | ---: | ---: | ---: | ---: |
| `home-mobile` | `/hu` mobil | 43 | 96 | 96 | 66 |
| `home-desktop` | `/hu` desktop | 58 | 96 | 96 | 66 |
| `schedule-mobile` | `/hu/schedule?week=2026-11-30&view=daily` mobil | 56 | 98 | 96 | 63 |
| `schedule-desktop` | `/hu/schedule?week=2026-11-30` desktop | 74 | 93 | 96 | 63 |
| `membership-finder-mobile` | `/hu/membership-finder` mobil | 79 | 100 | 96 | 63 |

A pontszámok 0–100 közötti egész értékek.

### Web Vitals és erőforrásadatok

| Jelentés | FCP | LCP | TBT | CLS | Speed Index | Teljes letöltés | Becsült fel nem használt JS |
| :--- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| `home-mobile` | 0.8 s | 7.1 s | 3,210 ms | 0 | 5.1 s | 983 KiB | 81 KiB |
| `home-desktop` | 0.6 s | 1.5 s | 320 ms | 0.556 | 1.6 s | 891 KiB | 81 KiB |
| `schedule-mobile` | 0.8 s | 6.9 s | 770 ms | 0 | 3.7 s | 970 KiB | 84 KiB |
| `schedule-desktop` | 0.5 s | 1.3 s | 10 ms | 0.556 | 0.9 s | 908 KiB | 84 KiB |
| `membership-finder-mobile` | 0.9 s | 5.5 s | 110 ms | 0.029 | 1.7 s | 975 KiB | 88 KiB |

## Fő megállapítások

### SEO

Minden jelentésben az `is-crawlable` audit hibát jelez, mert a build demonstrációs `noindex, nofollow` metát és `robots.txt` tiltást tartalmaz. Ez a jelenlegi portfólió-konfigurációval konzisztens. Ha a projektet valóban indexelhető éles oldalként szeretnék futtatni, a `VITE_ALLOW_INDEXING=true` és a `VITE_SITE_URL` környezeti változókat kell beállítani, majd újra buildelni.

### Best Practices

Minden útvonalon egy `errors-in-console` audit bukik el. A konzolhiba minifikált React `#418` hydration hibára utal, ami arra enged következtetni, hogy a prerenderelt HTML és a kliensoldali React render között eltérés van. Ez külön vizsgálatot igényel, mert a pontszámcsökkenésen túl valódi hydrationhibát is jelezhet.

### Accessibility

- **`label-content-name-mismatch`:** minden mérésben 2 elem. A fejléc logójának `aria-label="APEX Combat Club"` értéke és a nyelvváltó `aria-label="Nyelvváltás angolra"` értéke nem fedi le teljesen a látható szöveget a Lighthouse szabálya szerint.
- **`color-contrast`:** a főoldalon 12, az asztali órarenden 5 elem. Például a sportágkódok `text-[#101210]/55` szövege fehér háttéren 4.13:1 kontrasztot ad, miközben 4.5:1 kellene.
- **`heading-order`:** a mobil órarend 1 hibát jelez; a napi nézetben `h3` szintlépés fordul elő.
- **`target-size`:** az asztali órarend 34 interaktív elemet jelez, ahol az „edzés hozzáadása” gombok 22×22 px méretűek, az ajánlott 24×24 px alatt.

### Performance

- A leggyengébb eredmény a mobil főoldal: **43** pont, 7.1 s LCP és 3.21 s TBT.
- A mobil oldalakon a fő szűk keresztmetszet a JavaScript-végrehajtás és a főszál-munka: a főoldalon a main-thread munka 5.7 s.
- A legnagyobb fel nem használt JS-mentés a `vendor-react` és `vendor-motion` chunkokban van, összesen körülbelül 81–88 KiB.
- Asztali főoldalon és asztali órarenden a CLS 0.556, amit a Lighthouse a footer layout shiftjeként azonosít.
- A teljes oldal súlya 891–983 KiB között mozog; a legnagyobb egyedi erőforrások a hero/kategória képek és a React/Motion vendor bundle-ök.

A főoldali LCP elem a hero sportfotó, az órarendnél és a bérletválasztónál szöveges heroelem. A hero kép már `fetchpriority="high"` és `loading="eager"` attribútumot kap, így a következő javítás elsősorban a render késleltetését és a főszál terhelését célozza.

### Agentic Browsing (kísérleti kategória)

A Lighthouse 13.6.0 kísérleti `Agentic Browsing` kategóriájának eredményei: `home-mobile` 50, `home-desktop` 28, `schedule-mobile` 50, `schedule-desktop` 28, `membership-finder-mobile` 50. A legfontosabb hiányosságok a `llms.txt` és az ARD manifest hiánya; a WebMCP auditok nem alkalmazhatók. Mivel ez kísérleti kategória, a fő értékelésben nem számítottuk bele a klasszikus négy kategóriába.

## Prioritált következő lépések

1. **Hydrationhiba kivizsgálása:** azonosítani kell a React `#418` konzolhiba forrását a prerender és a kliens render között.
2. **Mobil teljesítmény:** csökkenteni a main-thread munkát, a motion/react vendor bundle fel nem használt részét, és a hero kép render késleltetését.
3. **CLS javítása:** a desktop footer layout shift okát meg kell szüntetni a 0.556-os CLS csökkentésével.
4. **Accessibility javítások:** színkontraszt, `aria-label`/látható szöveg összhang, címszint-rend és 24×24 px touch target méret.
5. **Újramérés:** minden érdemi változás után újra kell futtatni ugyanazokat a Lighthouse parancsokat, és frissíteni ezt a táblázatot.
