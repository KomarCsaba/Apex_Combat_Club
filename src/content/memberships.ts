import type { Membership, PersonalTrainingService } from '../types';

const ALL_DISCIPLINES = [
  'boxing',
  'kickboxing',
  'k1',
  'muay-thai',
  'bjj',
  'nogi',
  'wrestling',
  'mma',
  'strength-conditioning',
];

const STRIKING_DISCIPLINES = ['boxing', 'kickboxing', 'k1', 'muay-thai'];
const GRAPPLING_DISCIPLINES = ['bjj', 'nogi', 'wrestling'];

// Demonstrációs bérlettípusok konzisztens árazással (HUF) és világos jogosultságokkal.
export const MEMBERSHIPS: Membership[] = [
  {
    id: 'drop-in',
    code: '01 / DROP-IN',
    name: { hu: 'DROP-IN', en: 'DROP-IN' },
    tagline: {
      hu: 'Egyalkalmas rugalmas belépő bármely meghirdetett csoportos órára.',
      en: 'Single-session pass for any scheduled open group class.',
    },
    priceHuf: 4500,
    billingPeriod: 'single',
    validityDays: 14,
    monthlyLimit: 1,
    disciplineIds: ALL_DISCIPLINES,
    extras: {
      hu: [
        'Bármely nem kizárólag versenyzői csoportos edzésre érvényes',
        '14 napig felhasználható aktiválástól',
        'Ideális alkalmi látogatáshoz vagy első kipróbáláshoz',
      ],
      en: [
        'Valid for any non-competition group session',
        '14-day validity window from issue',
        'Ideal for occasional visits or trying a session',
      ],
    },
    restrictions: {
      hu: [
        'Nem tartalmazza a zárt versenyzői edzéseket',
        'Nem tartalmaz egyéni állapotfelmérést',
      ],
      en: [
        'Excludes invite-only competition squad blocks',
        'Does not include 1-on-1 coaching check-ins',
      ],
    },
  },
  {
    id: 'starter',
    code: '02 / STARTER',
    name: { hu: 'STARTER', en: 'STARTER' },
    tagline: {
      hu: 'Heti 1 rendszeres alkalomra tervezett, kezdőbarát havi belépő.',
      en: 'Beginner-focused monthly tier built around 1 structured session per week.',
    },
    priceHuf: 15900,
    billingPeriod: 'monthly',
    validityDays: 30,
    monthlyLimit: 4,
    disciplineIds: ALL_DISCIPLINES,
    extras: {
      hu: [
        'Havonta 4 választható csoportos edzés minden nyitott sportágban',
        'Tartalmaz egy 15 perces bevezető felszerelés- és célkonzultációt',
        'Ideális heti 1 alkalmas induláshoz',
      ],
      en: [
        '4 monthly group sessions across all open disciplines',
        'Includes a 15-minute orientation on gear and fundamentals',
        'Built for a calm 1x/week starting rhythm',
      ],
    },
    restrictions: {
      hu: [
        'A fel nem használt alkalmak nem vihetők át a következő hónapra',
        'Zárt versenyzői programblokkokra nem érvényes',
      ],
      en: [
        'Unused sessions do not roll over to the next billing cycle',
        'Excludes closed competition team sessions',
      ],
    },
  },
  {
    id: 'striking',
    code: '03 / STRIKING',
    name: { hu: 'STRIKING', en: 'STRIKING' },
    tagline: {
      hu: 'Korlátlan havi részvétel minden állóharc-szakágban.',
      en: 'Unlimited monthly group access across all stand-up striking disciplines.',
    },
    priceHuf: 24900,
    billingPeriod: 'monthly',
    validityDays: 30,
    monthlyLimit: null,
    disciplineIds: STRIKING_DISCIPLINES,
    extras: {
      hu: [
        'Korlátlan Ökölvívás, Kick-box, K-1 és Muay Thai óralátogatás',
        'Nyitott zsákos gyakorlóidő a Striking Zone szabad sávjaiban',
      ],
      en: [
        'Unlimited Boxing, Kickboxing, K-1, and Muay Thai group classes',
        'Open heavy-bag access during designated Striking Zone windows',
      ],
    },
    restrictions: {
      hu: [
        'Nem tartalmaz földharc (BJJ, No-Gi, birkózás), MMA és S&C órákat',
      ],
      en: [
        'Excludes Grappling (BJJ, No-Gi, Wrestling), MMA, and S&C classes',
      ],
    },
  },
  {
    id: 'grappling',
    code: '04 / GRAPPLING',
    name: { hu: 'GRAPPLING', en: 'GRAPPLING' },
    tagline: {
      hu: 'Korlátlan havi részvétel a tatami- és birkózóprogramokban.',
      en: 'Unlimited monthly mat access for BJJ, No-Gi, and Wrestling.',
    },
    priceHuf: 24900,
    billingPeriod: 'monthly',
    validityDays: 30,
    monthlyLimit: null,
    disciplineIds: GRAPPLING_DISCIPLINES,
    extras: {
      hu: [
        'Korlátlan BJJ (Gi), No-Gi Grappling és Birkózás órák',
        'Hétvégi Open Mat gyakorlási lehetőség felügyelettel',
      ],
      en: [
        'Unlimited Brazilian Jiu-Jitsu, No-Gi Grappling, and Wrestling classes',
        'Supervised weekend Open Mat access',
      ],
    },
    restrictions: {
      hu: [
        'Nem tartalmaz állóharc (Ökölvívás, Muay Thai, K-1), MMA és S&C órákat',
      ],
      en: [
        'Excludes Striking, MMA, and Strength & Conditioning classes',
      ],
    },
  },
  {
    id: 'unlimited',
    code: '05 / UNLIMITED',
    name: { hu: 'UNLIMITED', en: 'UNLIMITED' },
    tagline: {
      hu: 'Teljes szabadság minden általános csoportos órán.',
      en: 'Unrestricted monthly access across all 9 group disciplines.',
    },
    priceHuf: 32900,
    billingPeriod: 'monthly',
    validityDays: 30,
    monthlyLimit: null,
    disciplineIds: ALL_DISCIPLINES,
    highlighted: true,
    extras: {
      hu: [
        'Korlátlan részvétel mind a 9 sportág csoportos óráin',
        'Open Mat és szabad Striking Zone használat órarendi sávokban',
        'Szabad átjárás a kezdő, minden szintű és haladó órák között',
      ],
      en: [
        'Unlimited group classes across all 9 APEX disciplines',
        'Open Mat and designated Striking Zone bag-room access',
        'Full flexibility to combine striking, grappling, MMA, and conditioning',
      ],
    },
    restrictions: {
      hu: [
        'A versenyzői program zárt edzőmérkőzéseihez külön edzői jóváhagyás szükséges',
      ],
      en: [
        'Invite-only competition sparring blocks require coach clearance',
      ],
    },
  },
  {
    id: 'performance',
    code: '06 / PERFORMANCE',
    name: { hu: 'PERFORMANCE', en: 'PERFORMANCE' },
    tagline: {
      hu: 'Komplett rendszerküzdősport, erőnlét és edzői konzultáció.',
      en: 'Complete multi-discipline access plus Performance Lab and coach check-ins.',
    },
    priceHuf: 39900,
    billingPeriod: 'monthly',
    validityDays: 30,
    monthlyLimit: null,
    disciplineIds: ALL_DISCIPLINES,
    extras: {
      hu: [
        'Minden Unlimited jogosultság + Performance Lab nyitott idősávok',
        'Edzői jóváhagyással hozzáférés a versenyzői felkészítő blokkokhoz',
        'Negyedéves 30 perces technikai célkitűző egyeztetés edzővel',
      ],
      en: [
        'All Unlimited benefits + Open Performance Lab training slots',
        'Eligibility for coach-approved competition pathway sessions',
        'Quarterly 30-minute technical goal review with a club coach',
      ],
    },
    restrictions: {
      hu: [
        'Az egyéni személyi edzések külön díjazásúak (nem részei a havidíjnak)',
      ],
      en: [
        'Private 1-on-1 personal training sessions are billed separately',
      ],
    },
  },
];

// Központi személyiedzés-szolgáltatások az árak és csomagok konzisztenciájához.
export const PERSONAL_TRAINING_SERVICES: PersonalTrainingService[] = [
  {
    id: 'pt-single',
    code: 'PT-01',
    title: {
      hu: 'Egyéni technikai edzés (1:1)',
      en: '1-on-1 Technical Session',
    },
    summary: {
      hu: '60 perces egyéni figyelem az alapállás, a mozgáskoordináció vagy egy választott sportág finomítására.',
      en: '60 minutes of focused individual coaching for stance mechanics, sport-specific technique, or beginner onboarding.',
    },
    durationMinutes: 60,
    demoPriceHuf: 16500,
    format: '1on1',
    included: {
      hu: [
        'Választott szakági edző teljes figyelme',
        'Kezdő alapozás vagy sportágspecifikus technikai korrekció',
        'Pajzsos / kesztyűs / tatamis gyakorlás a célodhoz igazítva',
      ],
      en: [
        'Dedicated session with your chosen discipline coach',
        'Beginner foundations or technical skill refinement',
        'Customized pad work, mat drills, or conditioning',
      ],
    },
  },
  {
    id: 'pt-paired',
    code: 'PT-02',
    title: {
      hu: 'Páros edzés (2:1)',
      en: 'Paired Session (2-on-1)',
    },
    summary: {
      hu: 'Közös, edző által vezetett technikai és páros gyakorlás két azonos vagy közeli szintű sportolónak.',
      en: 'Shared coach-led technical and partner drills for two friends or training partners.',
    },
    durationMinutes: 60,
    demoPriceHuf: 22000,
    format: '2on1',
    included: {
      hu: [
        'Két fő részére együttesen értendő demonstrációs ár',
        'Páros támadó-védekező dinamika biztonságos felügyelettel',
        'Ideális közös kezdéshez vagy célzott gyakorláshoz',
      ],
      en: [
        'Combined demonstration rate for two participants',
        'Supervised partner drills and timing exchanges',
        'Ideal for starting alongside a partner',
      ],
    },
  },
  {
    id: 'pt-pack-5',
    code: 'PT-03',
    title: {
      hu: '5 alkalmas egyéni blokk',
      en: '5-Session Coaching Block',
    },
    summary: {
      hu: 'Összefüggő, ötalkalmas technikai vagy erőnléti ív az alapoktól a stabil rutin kialakításáig.',
      en: 'Five structured sessions designed to build measurable consistency and technical comfort.',
    },
    durationMinutes: 60,
    demoPriceHuf: 75000,
    format: 'pack-5',
    included: {
      hu: [
        '5 × 60 perces egyéni foglalkozás (60 napig érvényes)',
        'Előre egyeztetett fókuszpontok az első és ötödik alkalom között',
        'Zökkenőmentes átmenet előkészítése a csoportos edzésekbe',
      ],
      en: [
        '5 × 60-minute private sessions (valid for 60 days)',
        'Structured skill milestones across all five sessions',
        'Smooth transition pathway into group classes',
      ],
    },
  },
];
