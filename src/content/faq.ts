import type { FAQItem } from '../types';

// Kereshető, 7 kategóriára bontott gyakran ismételt kérdések adatbázisa.
export const FAQ_ITEMS: FAQItem[] = [
  {
    id: 'faq-first-1',
    category: 'first-session',
    question: {
      hu: 'Szükséges bármilyen korábbi küzdősport-tapasztalat vagy alap-állóképesség az induláshoz?',
      en: 'Do I need prior martial arts experience or baseline fitness before my first class?',
    },
    answer: {
      hu: 'Nem szükséges előképzettség. A kezdő (Beginner) és minden szintű (All Levels) órákat úgy építjük fel, hogy az alapállástól és a biztonságos mozgástól indulva saját tempódban tudj haladni.',
      en: 'No prior experience is required. Our Beginner and All-Levels classes start with foundational stance, safe movement, and scalable pacing so you can progress comfortably.',
    },
  },
  {
    id: 'faq-first-2',
    category: 'first-session',
    question: {
      hu: 'Mi történik az első csoportos edzésen?',
      en: 'What happens during my very first group session?',
    },
    answer: {
      hu: 'Érdemes 15 perccel korábban érkezni a recepcióra. Rövid bemutatkozás után az edző megmutatja a zónát és a bemelegítést, majd technikai alapfeladatokat gyakoroltok kontrollált tempóban, kemény sparring nélkül.',
      en: 'Arrive about 15 minutes early for orientation. After a brief check-in, your coach walks you through warm-up, foundational technique drills, and partner or bag rounds with zero heavy sparring.',
    },
  },
  {
    id: 'faq-equip-1',
    category: 'equipment',
    question: {
      hu: 'Milyen ruházatot és felszerelést vigyek az első edzésre?',
      en: 'What should I wear and bring to my first session?',
    },
    answer: {
      hu: 'Kényelmes, cipzár- és zsebmentes sportruházat, tiszta beltéri edzőcipő (vagy papucs a tatamiszélhez), víz és törölköző elegendő az első alkalomhoz. A közös próbaeszközök elérhetőségét mindig érdemes a klubbal egyeztetni.',
      en: 'Zipper-free athletic clothing, clean indoor shoes (or sandals for mat transitions), water, and a towel are sufficient to start. Always confirm loaner gear availability with the gym ahead of time.',
    },
  },
  {
    id: 'faq-equip-2',
    category: 'equipment',
    question: {
      hu: 'Kell rögtön saját BJJ Gi-t vagy bokszkesztyűt vásárolnom?',
      en: 'Do I need to buy my own BJJ Gi or boxing gloves before trying a class?',
    },
    answer: {
      hu: 'Az első kipróbáláshoz nem kötelező azonnal saját teljes felszerelést vásárolni. Ha rendszeresen elkezdesz járni, higiéniai és kényelmi okokból érdemes saját kézbandázst, kesztyűt, sípcsontvédőt vagy gi-t beszerezni.',
      en: 'You do not need to purchase a full kit before your first trial. Once you commit to regular classes, owning personal hand wraps, gloves, shin guards, or a gi is recommended for fit and hygiene.',
    },
  },
  {
    id: 'faq-disc-1',
    category: 'disciplines',
    question: {
      hu: 'Miben különbözik az Ökölvívás, a Kick-box, a K-1 és a Muay Thai?',
      en: 'How do Boxing, Kickboxing, K-1, and Muay Thai differ?',
    },
    answer: {
      hu: 'Az ökölvívás kizárólag kéztechnikákra és lábmunkára épít. A kick-box ehhez rúgásokat ad hozzá, a K-1 az alacsony combrúgásokkal és térdtechnikával gyorsítja a tempót, míg a Muay Thai nyolc végtaggal (ütés, rúgás, térd, könyök) és clinch-csel dolgozik.',
      en: 'Boxing focuses strictly on punches and footwork. Kickboxing adds kicks, K-1 emphasizes low kicks and quick knee transitions, and Muay Thai incorporates all eight limbs plus close-range clinch control.',
    },
  },
  {
    id: 'faq-disc-2',
    category: 'disciplines',
    question: {
      hu: 'BJJ vagy No-Gi Grappling a jobb választás kezdőként?',
      en: 'Should a beginner start with Gi BJJ or No-Gi Grappling?',
    },
    answer: {
      hu: 'Mindkettő kiváló kiindulópont. A Gi BJJ ruhafogásai kissé lassítják a tempót és segítik a pozíciós kontroll megértését, míg a No-Gi dinamikusabb, és közvetlenül kapcsolódik a birkózáshoz és az MMA-hoz.',
      en: 'Both are great entry points. Gi BJJ uses cloth grips that slow exchanges and highlight leverage, while No-Gi moves faster and connects naturally with Wrestling and MMA.',
    },
  },
  {
    id: 'faq-sched-1',
    category: 'schedule',
    question: {
      hu: 'Miért jelenhetnek meg ugyanabban az időpontban eltérő edzések az órarendben?',
      en: 'Why do multiple classes appear at the same time in the schedule?',
    },
    answer: {
      hu: 'Az APEX négy fizikailag elkülönített edzőzónával működik (Striking Zone, Grappling Arena, MMA Training Area, Performance Lab), így egyszerre több szakági óra is futhat különböző edzőkkel, ütközés nélkül.',
      en: 'APEX operates four physically separate training zones (Striking Zone, Grappling Arena, MMA Training Area, Performance Lab), allowing concurrent classes with different coaches without room overlap.',
    },
  },
  {
    id: 'faq-sched-2',
    category: 'schedule',
    question: {
      hu: 'Hogyan működik az ünnepnapi vagy helyettesítéses órarend-módosítás?',
      en: 'How are holidays, cancelled classes, or coach substitutions handled?',
    },
    answer: {
      hu: 'A központi órarend az ismétlődő heti sablonok mellett dátumspecifikus kivételeket is kezel. Ha egy alkalom elmarad, időpontja módosul vagy helyettesítő edző tartja, az közvetlenül megjelenik az órarendi kártyán.',
      en: 'Our central schedule engine layers date-specific exceptions onto recurring weekly templates. Cancelled, rescheduled, or substituted sessions are flagged directly on the class card.',
    },
  },
  {
    id: 'faq-memb-1',
    category: 'memberships',
    question: {
      hu: 'Hogyan válasszak a szakági (Striking / Grappling) és az Unlimited bérlet között?',
      en: 'How should I choose between Striking/Grappling passes and Unlimited?',
    },
    answer: {
      hu: 'Ha hetente kétszer vagy többször kizárólag állóharc- vagy kizárólag földharc-órákra jársz, a célzott bérlet költséghatékonyabb. Ha kombinálni szeretnéd a két világot vagy az MMA / Strength & Conditioning órákat is látogatnád, az Unlimited vagy a Performance ajánlott.',
      en: 'If you train exclusively striking or exclusively grappling 2+ times per week, a focused pass is most economical. If you combine striking, grappling, MMA, or S&C, Unlimited or Performance provides broader access.',
    },
  },
  {
    id: 'faq-memb-2',
    category: 'memberships',
    question: {
      hu: 'A demonstrációs bérletek automatikusan megújulnak vagy valódi fizetést indítanak?',
      en: 'Do the demonstration memberships charge anything or auto-renew?',
    },
    answer: {
      hu: 'Nem. Az APEX Combat Club egy portfólió-koncepció; az árak demonstrációs adatok, online fizetés és valódi előfizetés nem működik az oldalon.',
      en: 'No. APEX Combat Club is a portfolio web concept; all pricing is strictly illustrative, with no online payment processing or live billing.',
    },
  },
  {
    id: 'faq-pt-1',
    category: 'personal-training',
    question: {
      hu: 'Kinek érdemes személyi edzéssel kezdeni a csoportos órák előtt?',
      en: 'Who benefits most from starting with Personal Training before group classes?',
    },
    answer: {
      hu: 'Azoknak, akik szeretnék az alapállást, a bandázsolást és a fő mozdulatokat nyugodt 1:1 környezetben begyakorolni, mielőtt csoportos ritmusba lépnek, illetve azoknak, akik célzott technikai visszajelzést keresnek.',
      en: 'Newcomers who prefer learning stance, wraps, and core mechanics in a quiet 1-on-1 setting before joining group classes, as well as experienced athletes seeking targeted feedback.',
    },
  },
  {
    id: 'faq-comp-1',
    category: 'competition',
    question: {
      hu: 'Mennyi idő után lehet csatlakozni a Versenyzői Programhoz?',
      en: 'How long does it take to join the Competition Program?',
    },
    answer: {
      hu: 'Nincs rögzített naptári határidő vagy automatikus belépés. A részvétel minden esetben az edzői stáb egyéni szakmai értékelésén, a rendszeres jelenléten és a védekező alapok biztonságos elsajátításán múlik.',
      en: 'There is no fixed timeline or automatic qualification. Entry depends on regular attendance, coach evaluation, and demonstrating safe defensive fundamentals.',
    },
  },
];
