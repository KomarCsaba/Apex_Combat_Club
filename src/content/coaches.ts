import type { Coach } from '../types';

// Nyolc fiktív edzői profil — valós személyekre, címekre vagy rekordokra való hivatkozás nélkül.
export const COACHES: Coach[] = [
  {
    id: 'bence-kardos',
    slug: 'bence-kardos',
    name: 'Kardos Bence',
    role: {
      hu: 'Vezető állóharc-edző',
      en: 'Head Striking Coach',
    },
    disciplineIds: ['boxing', 'k1', 'mma'],
    shortBio: {
      hu: 'Több mint egy évtizedes edzőtermi oktatói háttérrel az ökölvívás és a K-1 strukturált, lábmunkára építő oktatására fókuszál.',
      en: 'With over a decade on the coaching floor, Bence specializes in structured boxing and K-1 mechanics built from footwork up.',
    },
    philosophy: {
      hu: 'A tiszta technika mindig megelőzi a tempót. Ha a távolságtartás és a védekezés stabil, a kombinációk maguktól állnak össze.',
      en: 'Clean mechanics always precede speed. Once distance control and defensive structure are solid, combinations flow naturally.',
    },
    competencies: {
      hu: [
        'Lábmunka és szögmódosítás',
        'Pajzsos ritmusvezetés',
        'Kezdők biztonságos felépítése',
        'Állóharc-integráció MMA-ba',
      ],
      en: [
        'Footwork & angle exits',
        'Structured pad work',
        'Safe beginner progression',
        'Striking integration for MMA',
      ],
    },
    languages: ['hu', 'en'],
    levelsTaught: ['beginner', 'all-levels', 'intermediate', 'advanced', 'competition'],
    offersPersonalTraining: true,
    ptFocus: {
      hu: 'Egyéni ökölvívó és K-1 technikai finomítás, valamint versenyzői ütemezés előkészítése.',
      en: 'Private boxing and K-1 mechanics refinement and structured tactical preparation.',
    },
    imageId: 'coach-bence-kardos',
  },
  {
    id: 'reka-szabo',
    slug: 'reka-szabo',
    name: 'Szabó Réka',
    role: {
      hu: 'Muay Thai és Kick-box edző',
      en: 'Muay Thai & Kickboxing Coach',
    },
    disciplineIds: ['muay-thai', 'kickboxing'],
    shortBio: {
      hu: 'A nyolc végtag összhangjára, a kontrollált clinch-pozíciókra és a pontos Thai pajzsos munkára építi edzéseit.',
      en: 'Focuses on eight-limb balance, controlled clinch posture, and crisp rhythmic Thai pad sessions.',
    },
    philosophy: {
      hu: 'A Muay Thai nem az erőfitogtatásról szól, hanem az egyensúlyról, a nyugalomról és az ütemérzékről.',
      en: 'Muay Thai is built on balance, composure, and timing rather than brute tension.',
    },
    competencies: {
      hu: [
        'Thai pajzsos kombinációk',
        'Technikai clinch és egyensúlytörés',
        'Rúgásvédekezés (check) és válaszok',
        'Koordináció-fejlesztés',
      ],
      en: [
        'Thai pad combinations',
        'Technical clinch & posture breaks',
        'Kick checking & counter timing',
        'Balance & coordination drills',
      ],
    },
    languages: ['hu', 'en', 'de'],
    levelsTaught: ['beginner', 'all-levels', 'intermediate', 'advanced'],
    offersPersonalTraining: true,
    ptFocus: {
      hu: 'Rúgásmechanika, csípőmobilitás és páros Thai pajzsos kondicionálás.',
      en: 'Kicking mechanics, hip balance, and 1-on-1 Thai pad rounds.',
    },
    imageId: 'coach-reka-szabo',
  },
  {
    id: 'diego-silva',
    slug: 'diego-silva',
    name: 'Diego Silva',
    role: {
      hu: 'BJJ és Földharc szakmai vezető',
      en: 'BJJ & Ground Program Lead',
    },
    disciplineIds: ['bjj', 'nogi'],
    shortBio: {
      hu: 'Rendszerszemléletű Brazil Jiu-Jitsu oktató, aki a pozíciós hierarchiát közérthető elvekre bontja minden szint számára.',
      en: 'Systems-oriented Brazilian Jiu-Jitsu instructor breaking positional hierarchies down into clear principles for every experience level.',
    },
    philosophy: {
      hu: 'A tatamin a figyelem és a türelem többet ér a sietségnél. Minden mozdulat mögött érthető mechanikai ok áll.',
      en: 'On the mat, awareness and patience outperform urgency. Every movement has a clear mechanical reason behind it.',
    },
    competencies: {
      hu: [
        'Pozíciós BJJ-tanterv (Gi)',
        'Guard-védelem és szabadulások',
        'Nyomáskontroll és átmenetek',
        'No-Gi testkontroll rendszerek',
      ],
      en: [
        'Positional Gi curriculum',
        'Guard retention & escapes',
        'Top-pressure transitions',
        'No-Gi body-control systems',
      ],
    },
    languages: ['en', 'pt', 'hu'],
    levelsTaught: ['beginner', 'all-levels', 'intermediate', 'advanced', 'competition'],
    offersPersonalTraining: true,
    ptFocus: {
      hu: 'Egyéni pozíciós hibaelemzés, guard-fejlesztés és Gi/No-Gi alapozás.',
      en: 'Private positional troubleshooting, guard development, and Gi/No-Gi foundations.',
    },
    imageId: 'coach-diego-silva',
  },
  {
    id: 'zsombor-toth',
    slug: 'zsombor-toth',
    name: 'Tóth Zsombor',
    role: {
      hu: 'Birkózás és No-Gi edző',
      en: 'Wrestling & No-Gi Coach',
    },
    disciplineIds: ['wrestling', 'nogi', 'mma'],
    shortBio: {
      hu: 'A birkózó alapállást, a kontrollált földreviteleket és a biztonságos eséstechnikát oktatja az állóharcból érkező és földharcos sportolóknak.',
      en: 'Teaches wrestling posture, controlled takedown mechanics, and safe mat transitions for grapplers and mixed-discipline athletes.',
    },
    philosophy: {
      hu: 'A jó birkózás alapja a stabilitás és a biztonságos esés. Ha bízol az egyensúlyodban, bátrabban mozogsz.',
      en: 'Good wrestling begins with posture and safe falling mechanics. Trusting your balance unlocks confident movement.',
    },
    competencies: {
      hu: [
        'Szintváltás és kézharc',
        'Sprawl és földrevitel-védekezés',
        'Fal melletti birkózás',
        'No-Gi scramble kontrol',
      ],
      en: [
        'Level changes & hand-fighting',
        'Sprawl & takedown defense',
        'Wall-wrestling frames',
        'No-Gi scramble control',
      ],
    },
    languages: ['hu', 'en'],
    levelsTaught: ['all-levels', 'intermediate', 'advanced', 'competition'],
    offersPersonalTraining: true,
    ptFocus: {
      hu: 'Földrevitel-mechanika, védekezési reakciók és birkózó stabilitás.',
      en: 'Takedown entries, defensive sprawl timing, and wrestling balance.',
    },
    imageId: 'coach-zsombor-toth',
  },
  {
    id: 'noemi-horvath',
    slug: 'noemi-horvath',
    name: 'Horváth Noémi',
    role: {
      hu: 'Erőnléti és kondicionáló edző',
      en: 'Strength & Conditioning Coach',
    },
    disciplineIds: ['strength-conditioning'],
    shortBio: {
      hu: 'A Performance Lab vezetőjeként küzdősport-specifikus erő-, mobilitás- és ízületstabilizációs blokkokat tart.',
      en: 'Leads the Performance Lab with strength, mobility, and joint-resilience sessions tailored to combat movement demands.',
    },
    philosophy: {
      hu: 'Az erőnléti edzés célja nem a kimerülés hajszolása, hanem a tartós terhelhetőség és a tiszta mozgásminőség felépítése.',
      en: 'Conditioning is not about chasing exhaustion; it is about building durable work capacity and clean movement quality.',
    },
    competencies: {
      hu: [
        'Szabad súlyos alapemelések',
        'Rotációs törzs- és csípőerő',
        'Energiarendszer-programozás',
        'Kezdők mozgásskálázása',
      ],
      en: [
        'Barbell & kettlebell foundations',
        'Rotational core & hip strength',
        'Structured energy-system work',
        'Scalable strength progressions',
      ],
    },
    languages: ['hu', 'en'],
    levelsTaught: ['beginner', 'all-levels', 'intermediate', 'advanced', 'competition'],
    offersPersonalTraining: true,
    ptFocus: {
      hu: 'Mozgásminőség-fejlesztés, erőépítés és kiegészítő állóképességi tervek.',
      en: 'Movement quality coaching, foundational strength, and complementary conditioning.',
    },
    imageId: 'coach-noemi-horvath',
  },
  {
    id: 'adam-farkas',
    slug: 'adam-farkas',
    name: 'Farkas Ádám',
    role: {
      hu: 'MMA és Takitkai integrációs edző',
      en: 'MMA & Tactical Integration Coach',
    },
    disciplineIds: ['mma', 'k1', 'nogi'],
    shortBio: {
      hu: 'Az állóharc, a fal melletti birkózás és a földharc logikus összekapcsolását oktatja tiszta, jól követhető szituációkban.',
      en: 'Guides athletes through connecting stand-up striking, wall wrestling, and mat grappling in structured situational formats.',
    },
    philosophy: {
      hu: 'Az MMA akkor válik átláthatóvá, amikor megtanulod, hogyan hat egymásra a három távolság.',
      en: 'MMA becomes intuitive once you understand how the three ranges feed into one another.',
    },
    competencies: {
      hu: [
        'Távolságok közötti átmenetek',
        'Fal/ketrec melletti felállások',
        'Szituációs sparring-irányítás',
        'Védelmi tudatosság kis kesztyűben',
      ],
      en: [
        'Multi-range transitions',
        'Wall-assisted technical stand-ups',
        'Supervised situational rounds',
        'Small-glove guard awareness',
      ],
    },
    languages: ['hu', 'en'],
    levelsTaught: ['all-levels', 'intermediate', 'advanced', 'competition'],
    offersPersonalTraining: false,
    ptFocus: {
      hu: 'Jelenleg kizárólag csoportos és versenyzői felkészítő foglalkozásokat vezet.',
      en: 'Currently focuses exclusively on group classes and competition pathway blocks.',
    },
    imageId: 'coach-adam-farkas',
  },
  {
    id: 'levente-molnar',
    slug: 'levente-molnar',
    name: 'Molnár Levente',
    role: {
      hu: 'Ökölvívás alapok és technikai edző',
      en: 'Boxing Fundamentals Coach',
    },
    disciplineIds: ['boxing', 'kickboxing'],
    shortBio: {
      hu: 'Türelmes, részletorientált oktató, aki a kézbandázsolástól a pontos egyenesekig és tükör előtti koordinációig segíti a sportolókat.',
      en: 'Patient, detail-oriented instructor guiding athletes from hand wrapping and guard posture to crisp punching alignment.',
    },
    philosophy: {
      hu: 'A jó alapok olyanok, mint a jó épületalap: minél több figyelmet kapnak az elején, annál tovább visznek később.',
      en: 'Strong fundamentals act like a building foundation: the more care you put in early, the further they carry you later.',
    },
    competencies: {
      hu: [
        'Ökölvívó alapállás és egyensúly',
        'Pajzsos pontosság és ritmus',
        'Védekező kézmunka',
        'Feszültségmentes ütésmechanika',
      ],
      en: [
        'Stance & balance mechanics',
        'Focus-mitt precision',
        'Defensive guard habits',
        'Relaxed punching kinematics',
      ],
    },
    languages: ['hu', 'de'],
    levelsTaught: ['beginner', 'all-levels', 'intermediate'],
    offersPersonalTraining: true,
    ptFocus: {
      hu: 'Teljesen kezdők egyéni felkészítése és ökölvívó alaptechnika csiszolása.',
      en: '1-on-1 beginner onboarding and foundational boxing mechanics.',
    },
    imageId: 'coach-levente-molnar',
  },
  {
    id: 'hana-kovacs',
    slug: 'hana-kovacs',
    name: 'Kovács Hana',
    role: {
      hu: 'Kezdő program és Kick-box edző',
      en: 'Onboarding & Kickboxing Coach',
    },
    disciplineIds: ['kickboxing', 'boxing', 'strength-conditioning'],
    shortBio: {
      hu: 'A klub kezdőbarát beléptető óráinak egyik fő arca; segít leküzdeni az első edzéssel járó lámpalázat és tiszta keretet ad a mozgásnak.',
      en: 'A key mentor for newcomers at APEX, helping remove first-class hesitation while establishing clear athletic habits.',
    },
    philosophy: {
      hu: 'Minden tapasztalt sportoló azzal a lépéssel kezdte, hogy először belépett a terembe. A fejlődés a jelenléttel indul.',
      en: 'Every experienced athlete started by walking through the door once. Progress begins with showing up consistently.',
    },
    competencies: {
      hu: [
        'Kezdők integrációja és motivációja',
        'Kick-box alapkombinációk',
        'Állóképességi köredzés',
        'Csoportdinamika és biztonság',
      ],
      en: [
        'Beginner onboarding',
        'Foundational kickboxing flow',
        'Athletic conditioning circuits',
        'Supportive group coaching',
      ],
    },
    languages: ['hu', 'en'],
    levelsTaught: ['beginner', 'all-levels'],
    offersPersonalTraining: false,
    ptFocus: {
      hu: 'Kezdő csoportos és próbaedzés-kompatibilis órákat tart.',
      en: 'Leads beginner group classes and trial-friendly onboarding sessions.',
    },
    imageId: 'coach-hana-kovacs',
  },
];
