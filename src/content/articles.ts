import type { JournalArticle } from '../types';

// Hat kétnyelvű szakmai cikk a Sportmagazin (/journal) oldalhoz.
export const JOURNAL_ARTICLES: JournalArticle[] = [
  {
    id: 'choose-first-combat-sport',
    slug: 'hogyan-valasszuk-ki-az-elso-kuzdosportunkat',
    category: 'onboarding',
    publishedAt: '2026-10-12',
    readingMinutes: 5,
    imageId: 'journal-first-sport',
    relatedDisciplineIds: ['boxing', 'muay-thai', 'bjj', 'strength-conditioning'],
    relatedArticleIds: ['striking-differences', 'what-to-expect-first-class'],
    title: {
      hu: 'Hogyan válasszuk ki az első küzdősportunkat?',
      en: 'How to Choose Your First Combat Sport',
    },
    excerpt: {
      hu: 'Állóharc, földharc vagy kombinált erőnlét? Gyakorlati szempontok, amelyekkel könnyebb megtalálni a személyiségedhez illő mozgásformát.',
      en: 'Stand-up striking, ground grappling, or conditioning? Practical criteria to pick a discipline that matches how you enjoy moving and learning.',
    },
    sections: [
      {
        heading: {
          hu: '1. Kérdezd meg magadtól, milyen mozgásritmust élvezel',
          en: '1. Identify the Movement Rhythm You Enjoy',
        },
        paragraphs: {
          hu: [
            'Az első sportág kiválasztásánál nem érdemes kizárólag látvány alapján dönteni. Gondold végig, hogy a dinamikus lábmunka és az ütemezett kombinációk állnak-e hozzád közelebb, vagy inkább a taktikus, közelről kontrollált test-test elleni feladatok.',
            'Az állóharcos sportágakban – mint az ökölvívás, a kick-box vagy a Muay Thai – a gyors döntések, a távolságtartás és a ritmus játssza a főszerepet. A földharcban – mint a BJJ vagy a No-Gi – a türelem, a súlypont-áthelyezés és az emelőerő kerül előtérbe.',
          ],
          en: [
            'Choosing your first discipline works best when you look beyond highlight reels and consider how you prefer to move. Ask yourself whether you enjoy rhythmic footwork and timed combinations or methodical positional problem-solving on the mat.',
            'Stand-up arts such as Boxing, Kickboxing, and Muay Thai revolve around range, tempo, and angles. Mat-based arts like Brazilian Jiu-Jitsu and No-Gi emphasize leverage, balance, and calm pressure.',
          ],
        },
      },
      {
        heading: {
          hu: '2. Ne félj kipróbálni két eltérő irányt az első hónapban',
          en: '2. Sample Two Contrasting Styles Early On',
        },
        paragraphs: {
          hu: [
            'Sok kezdő egyetlen próbaedzésből próbál végleges döntést hozni, pedig egy ökölvívó és egy BJJ alapozó óra kipróbálása gyorsan megmutatja, melyik tanulási közeg motivál jobban.',
            'Az Egészségügyi Világszervezet (WHO) felnőttekre vonatkozó mozgásirányelvei szerint a rendszeres, élvezetes fizikai aktivitás fenntarthatósága kulcsfontosságú a hosszú távú egészségmegőrzéshez – ezért a legjobb sportág az, amelyre örömmel térsz vissza a következő héten is.',
          ],
          en: [
            'Rather than committing blindly, attending one foundational striking session and one beginner grappling class quickly clarifies what clicks for you.',
            'According to World Health Organization physical activity guidelines, long-term consistency matters far more than short-term intensity—making enjoyment and coaching fit your strongest selection criteria.',
          ],
        },
      },
    ],
    references: [
      {
        label: 'WHO Guidelines on Physical Activity and Sedentary Behaviour',
        url: 'https://www.who.int/publications/i/item/9789240015128',
      },
    ],
  },
  {
    id: 'striking-differences',
    slug: 'okolvivas-kick-box-k1-es-muay-thai-kulonbsegek',
    category: 'disciplines',
    publishedAt: '2026-10-19',
    readingMinutes: 6,
    imageId: 'journal-striking-compare',
    relatedDisciplineIds: ['boxing', 'kickboxing', 'k1', 'muay-thai'],
    relatedArticleIds: ['choose-first-combat-sport', 'bjj-vs-nogi'],
    title: {
      hu: 'Miben különbözik az ökölvívás, a kick-box, a K-1 és a Muay Thai?',
      en: 'Boxing vs. Kickboxing vs. K-1 vs. Muay Thai Explained',
    },
    excerpt: {
      hu: 'Négy népszerű állóharc-rendszer: hogyan változik az alapállás, a védekezés és a fegyvertár, ahogy bővülnek a szabályok.',
      en: 'Four stand-up systems compared: how stance, guard structure, and available tools shift across rule sets.',
    },
    sections: [
      {
        heading: {
          hu: 'Az ökölvívás precíz fókusza',
          en: 'The Focused Economy of Boxing',
        },
        paragraphs: {
          hu: [
            'Mivel az ökölvívás kizárólag derék feletti kéztechnikákat enged, az alapállás mélyebb, a testsúly gyorsabban áthelyezhető, és a fejvédő elmozdulások (elhajlás, bemozdulás) sokkal nagyobb szabadságot kapnak.',
            'Ezért kiváló alap minden más állóharcos sportághoz: megtanítja az ütéspontosságot és a lábmunkát.',
          ],
          en: [
            'Because boxing restricts offense to punches above the belt, boxers adopt a more angled stance with dynamic head movement and rapid weight shifts.',
            'That narrower toolset makes boxing an exceptional foundation for clean hand speed, distance perception, and footwork.',
          ],
        },
      },
      {
        heading: {
          hu: 'Rúgások, combrúgás és a nyolc végtag',
          en: 'Adding Kicks, Low Kicks, and the Eight Limbs',
        },
        paragraphs: {
          hu: [
            'A kick-box és a K-1 beemeli a lábtechnikákat: a K-1-ben különösen nagy hangsúlyt kapnak a combrúgások (low kick) és az egyenes térdtechnikák, ezért az alapállás szemből zártabb, hogy a sípcsonttal blokkolni lehessen.',
            'A Muay Thai ezt tovább bővíti a könyöktechnikákkal és a folyamatos clinch-csel – ahol két sportoló állva, testközelben küzd a jobb egyensúlyért és a térdelési szögekért.',
          ],
          en: [
            'Kickboxing and K-1 expand distance with kicks; K-1 places heavy emphasis on low thigh kicks and direct knees, requiring a squarer stance so athletes can check kicks with the shin.',
            'Muay Thai introduces elbow mechanics and prolonged clinch exchanges where posture and balance determine close-range control.',
          ],
        },
      },
    ],
  },
  {
    id: 'bjj-vs-nogi',
    slug: 'mi-a-kulonbseg-a-bjj-es-a-no-gi-grappling-kozott',
    category: 'disciplines',
    publishedAt: '2026-10-27',
    readingMinutes: 5,
    imageId: 'journal-bjj-nogi',
    relatedDisciplineIds: ['bjj', 'nogi', 'wrestling'],
    relatedArticleIds: ['striking-differences', 'etiquette-and-respect'],
    title: {
      hu: 'Mi a különbség a BJJ és a No-Gi grappling között?',
      en: 'Gi BJJ vs. No-Gi Grappling: Key Differences',
    },
    excerpt: {
      hu: 'Ruhafogások és súrlódás kontra dinamikus csúszás és testkontroll – miért érdemes hosszú távon mindkettőt megismerni?',
      en: 'Cloth grips and friction versus dynamic scrambles and body locks — why training both builds well-rounded mat awareness.',
    },
    sections: [
      {
        heading: {
          hu: 'A Gi hatása a tempóra és a védekezésre',
          en: 'How the Gi Shapes Tempo and Defense',
        },
        paragraphs: {
          hu: [
            'A tradicionális pamutkabát (gi) és öv több tucat stabil fogási pontot kínál. Ez lassítja a robbanékony elcsúszásokat, és rákényszerít arra, hogy pontosan értsd a fogástörést és a szögváltásokat.',
          ],
          en: [
            'The heavy cotton kimono (gi) and belt offer dozens of anchor points. That added friction slows explosive escapes and teaches disciplined grip breaking and posture.',
          ],
        },
      },
      {
        heading: {
          hu: 'No-Gi: közvetlenebb testkapcsolat',
          en: 'No-Gi: Direct Body-to-Body Mechanics',
        },
        paragraphs: {
          hu: [
            'Kompressziós ruházatban (rashguard és nadrág) nincs gallér vagy ujjfogás. A kontroll a csuklóra, a könyökhajlatra, a nyak- és hónaljfogásokra (underhook/overhook) épül, ami szoros kapcsolatban áll a szabadfogású birkózással és az MMA-val.',
          ],
          en: [
            'In compression wear (rashguard and shorts), cloth anchors disappear. Control shifts to wrist locks, underhooks, overhooks, and head position—bridging directly into Wrestling and MMA.',
          ],
        },
      },
    ],
    references: [
      {
        label: 'IBJJF Rule Book Overview (General Reference)',
        url: 'https://ibjjf.com/books-videos',
      },
    ],
  },
  {
    id: 'what-to-expect-first-class',
    slug: 'mire-szamitsunk-az-elso-csoportos-edzesen',
    category: 'onboarding',
    publishedAt: '2026-11-04',
    readingMinutes: 4,
    imageId: 'journal-first-class',
    relatedDisciplineIds: ['boxing', 'kickboxing', 'bjj', 'strength-conditioning'],
    relatedArticleIds: ['choose-first-combat-sport', 'consistency-in-training'],
    title: {
      hu: 'Mire számíthatunk az első csoportos edzésen?',
      en: 'What to Expect in Your First Group Class',
    },
    excerpt: {
      hu: 'Megérkezéstől a levezetésig: mi történik az első 60 percben, és miért teljesen természetes az elején lassabban haladni.',
      en: 'From check-in to cooldown: a realistic walkthrough of your first 60 minutes and why pacing yourself matters.',
    },
    sections: [
      {
        heading: {
          hu: 'A struktúra leveszi a bizonytalanságot',
          en: 'Structure Removes Guesswork',
        },
        paragraphs: {
          hu: [
            'Sokan attól tartanak, hogy az első órán azonnal egy tapasztalt partnerrel kell küzdeniük. Egy jól felépített edzőteremben ennek épp az ellenkezője történik.',
            'Az óra közös bemelegítéssel indul, majd az edző rövid részletekre bontva mutatja meg az alapmozdulatot. Kezdőként elegendő a mozdulat irányára és a légzésedre figyelni – senki nem vár hibátlan végrehajtást az első héten.',
          ],
          en: [
            'A common concern among newcomers is being thrown straight into live sparring. On a properly run training floor, the exact opposite happens.',
            'Classes begin with a shared warm-up followed by clear, broken-down demonstrations. As a beginner, focusing on posture and steady breathing is plenty—nobody expects perfection in week one.',
          ],
        },
      },
    ],
  },
  {
    id: 'consistency-in-training',
    slug: 'a-kovetkezetesseget-szerepe-a-fejlodesben',
    category: 'training-science',
    publishedAt: '2026-11-11',
    readingMinutes: 5,
    imageId: 'journal-consistency',
    relatedDisciplineIds: ['strength-conditioning', 'boxing', 'bjj'],
    relatedArticleIds: ['what-to-expect-first-class', 'multi-discipline-gym'],
    title: {
      hu: 'A következetesség szerepe a sportolói fejlődésben',
      en: 'Why Consistency Beats Intensity in Athletic Growth',
    },
    excerpt: {
      hu: 'Miért hoz tartósabb technikai és állóképességi előrelépést a heti 2–3 fenntartható edzés, mint a ritka túlhajtás?',
      en: 'Why 2–3 sustainable weekly sessions build better mechanics and conditioning than sporadic all-out efforts.',
    },
    sections: [
      {
        heading: {
          hu: 'Technikai tanulás és regeneráció',
          en: 'Motor Learning and Recovery',
        },
        paragraphs: {
          hu: [
            'A küzdősportok összetett koordinációs feladatok: a lábmunka, a csípőforgatás és a védekező reflexek az idegrendszer finomhangolásával épülnek be.',
            'Az American College of Sports Medicine (ACSM) állásfoglalásaival összhangban a fokozatos terhelésnövelés és a rendszeres regenerációs napok csökkentik a túlterhelés kockázatát, és lehetővé teszik a stabil hosszú távú fejlődést.',
          ],
          en: [
            'Combat sports rely on complex motor coordination—footwork, hip rotation, and defensive habits consolidate through steady repetition rather than exhaustion.',
            'Aligned with American College of Sports Medicine (ACSM) progression principles, gradual volume increases paired with scheduled recovery support durable fitness and skill retention.',
          ],
        },
      },
    ],
    references: [
      {
        label: 'ACSM Progression Models in Resistance Training for Healthy Adults',
        url: 'https://journals.lww.com/acsm-msse/Fulltext/2009/03000/Progression_Models_in_Resistance_Training_for.26.aspx',
      },
    ],
  },
  {
    id: 'etiquette-and-respect',
    slug: 'sportszeruseg-es-az-edzopartner-tisztelete',
    category: 'culture',
    publishedAt: '2026-11-20',
    readingMinutes: 4,
    imageId: 'journal-etiquette',
    relatedDisciplineIds: ['bjj', 'mma', 'muay-thai', 'wrestling'],
    relatedArticleIds: ['bjj-vs-nogi', 'choose-first-combat-sport'],
    title: {
      hu: 'Miért alapvető a sportszerűség és az edzőpartner tisztelete?',
      en: 'Why Mat Etiquette and Partner Respect Come First',
    },
    excerpt: {
      hu: 'Higiénia, kontrollált intenzitás, időben történő kopogás és tiszta kommunikáció – a biztonságos küzdősport-közösség alapjai.',
      en: 'Hygiene, matched intensity, tapping early, and clear communication: the shared rules that keep every partner improving.',
    },
    sections: [
      {
        heading: {
          hu: 'Az edzőpartner nem ellenfél',
          en: 'Your Training Partner Is Not Your Opponent',
        },
        paragraphs: {
          hu: [
            'Egy küzdősportklubban a fejlődés közös munka eredménye. Ha a gyakorlópartnered biztonságban érzi magát melletted, mindketten bátrabban próbáltok ki új mozdulatokat és védekezéseket.',
            'Az egyszerű szokások – tiszta felszerelés, rövidre vágott körmök, a tatamin kívüli papucshasználat, valamint a kopogás azonnali tiszteletben tartása – minden szinten alapkövetelmények.',
          ],
          en: [
            'Progress in any combat gym is collaborative. When your partner trusts your control, both of you can experiment with new techniques and sharpen defense without hesitation.',
            'Simple habits—clean gear, trimmed nails, wearing sandals off the mat, and immediately releasing on any tap—are non-negotiable standards across every belt and skill level.',
          ],
        },
      },
    ],
  },
];
