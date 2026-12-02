import type { Discipline } from '../types';

// A klub kilenc fő sportága központi, típusbiztos adatforrásként.
export const DISCIPLINES: Discipline[] = [
  {
    id: 'boxing',
    slug: 'boxing',
    category: 'striking',
    code: 'STR-01',
    name: { hu: 'Ökölvívás', en: 'Boxing' },
    tagline: {
      hu: 'Lábmunka, távolságtartás és tiszta ütéstechnika.',
      en: 'Footwork, distance control, and clean punching mechanics.',
    },
    summary: {
      hu: 'Az ökölvívás az egyensúly, az időzítés és a védekező mozgás alapjaira épít. Az APEX-ben strukturált zsákos, tükör előtti és páros technikai gyakorlással tanulhatók az alapok.',
      en: 'Boxing centers on balance, timing, and defensive awareness. At APEX, structured heavy-bag rounds, shadowboxing, and controlled partner drills build clean fundamentals.',
    },
    goals: {
      hu: [
        'Stabil alapállás és ritmikus lábmunka kialakítása',
        'Alapütések (egyenes, horog, felütés) pontos összekapcsolása',
        'Védekezés, elhajlás és ritmusváltás fejlesztése',
        'Kardiorespiratorikus állóképesség növelése',
      ],
      en: [
        'Build balanced stance and rhythmic footwork',
        'Connect straight punches, hooks, and uppercuts cleanly',
        'Develop guard structure, slips, and angles',
        'Improve aerobic and anaerobic conditioning',
      ],
    },
    typicalStructure: [
      {
        phase: { hu: 'Bemelegítés és koordináció', en: 'Warm-up & Coordination' },
        durationMinutes: 12,
        detail: {
          hu: 'Ugrókötél, ízületi mobilizálás és alap lábmunka-feladatok.',
          en: 'Jump rope, joint mobilization, and directional footwork drills.',
        },
      },
      {
        phase: { hu: 'Technikai blokk és árnyékboksz', en: 'Technical Block & Shadowboxing' },
        durationMinutes: 20,
        detail: {
          hu: 'A napi fókuszütés vagy védekező mozdulat részletes bontása edzői javítással.',
          en: 'Step-by-step breakdown of daily combinations and defensive mechanics.',
        },
      },
      {
        phase: { hu: 'Zsákos és páros feladatok', en: 'Heavy Bag & Partner Drills' },
        durationMinutes: 20,
        detail: {
          hu: 'Időre menő menetek az ütéspontosság és a távolságtartás gyakorlására.',
          en: 'Timed rounds focusing on precision, range, and controlled response.',
        },
      },
      {
        phase: { hu: 'Törzserősítés és levezetés', en: 'Core & Cool-down' },
        durationMinutes: 8,
        detail: {
          hu: 'Váll- és törzsizomzat erősítése, nyújtás.',
          en: 'Shoulder stability, core work, and guided stretching.',
        },
      },
    ],
    levelsAvailable: ['beginner', 'all-levels', 'intermediate', 'advanced', 'competition'],
    beginnerGuidance: {
      hu: 'A kezdő csoportokban nincs kontakt sparring; a hangsúly a kézbandázs használatán, az alapálláson és a biztonságos ütéstechnikán van.',
      en: 'Beginner classes involve zero full-contact sparring; the focus stays on wrapping hands, stance, and controlled mechanics.',
    },
    advancedGuidance: {
      hu: 'A haladó menetekben szituációs páros gyakorlatok, tempóváltások és edző által felügyelt technikai sparring kap helyet.',
      en: 'Advanced sessions introduce situational partner exchanges, pace shifts, and coach-supervised technical sparring.',
    },
    requiredEquipment: {
      hu: ['Kézbandázs (min. 3,5–4 m)', 'Ökölvívó kesztyű (12–16 oz)', 'Fogvédő', 'Tiszta beltéri sportcipő'],
      en: ['Hand wraps (min. 3.5–4 m)', 'Boxing gloves (12–16 oz)', 'Mouthguard', 'Clean indoor athletic shoes'],
    },
    optionalEquipment: {
      hu: ['Ugrókötél', 'Fejvédő (haladó szituációs gyakorlatokhoz)'],
      en: ['Jump rope', 'Headgear (for advanced situational rounds)'],
    },
    imageId: 'discipline-boxing',
  },
  {
    id: 'kickboxing',
    slug: 'kickboxing',
    category: 'striking',
    code: 'STR-02',
    name: { hu: 'Kick-box', en: 'Kickboxing' },
    tagline: {
      hu: 'Kéz- és lábtechnikák dinamikus, kontrollált összhangja.',
      en: 'Dynamic coordination of punches and kicks under structured control.',
    },
    summary: {
      hu: 'A kick-box az ökölvívó ütéskombinációkat ötvözi a közép- és magasított rúgásokkal. Kiváló választás koordinációfejlesztésre és ritmusérzékre.',
      en: 'Kickboxing blends boxing combinations with disciplined low, mid, and high kicks, developing balance, coordination, and striking flow.',
    },
    goals: {
      hu: [
        'Ütés-rúgás átmenetek folyamatos összekötése',
        'Csípőmobilitás és egyensúly fejlesztése rúgások közben',
        'Kontrollált védekezés és kontrázás',
      ],
      en: [
        'Connect hand combinations seamlessly into kicks',
        'Improve hip mobility and single-leg balance',
        'Practice structured defensive blocks and counters',
      ],
    },
    typicalStructure: [
      {
        phase: { hu: 'Dinamikus bemelegítés', en: 'Dynamic Warm-up' },
        durationMinutes: 12,
        detail: {
          hu: 'Csípőnyitó gyakorlatok, könnyű árnyékboksz és lábmunka.',
          en: 'Hip mobility prep, light shadowboxing, and stance movement.',
        },
      },
      {
        phase: { hu: 'Ütés-rúgás kombinációk', en: 'Punch-Kick Combinations' },
        durationMinutes: 22,
        detail: {
          hu: 'Pajzsos és tükör előtti technikai ismétlések.',
          en: 'Structured pad and mirror repetitions.',
        },
      },
      {
        phase: { hu: 'Zsákos és páros körök', en: 'Bag & Partner Rounds' },
        durationMinutes: 18,
        detail: {
          hu: 'Kontrollált tempójú feladatok sípcsontvédővel.',
          en: 'Controlled-tempo partner drills with shin protection.',
        },
      },
      {
        phase: { hu: 'Kondíció és nyújtás', en: 'Conditioning & Mobility' },
        durationMinutes: 8,
        detail: {
          hu: 'Láb- és törzserősítés, levezetés.',
          en: 'Lower-body stability, core work, and stretching.',
        },
      },
    ],
    levelsAvailable: ['beginner', 'all-levels', 'intermediate', 'advanced'],
    beginnerGuidance: {
      hu: 'Az első alkalmakon az alapállás, az egyenes ütések és az alap köríves rúgás biztonságos kivitelezése áll a középpontban.',
      en: 'First sessions prioritize stance stability, straight punches, and foundational roundhouse kick mechanics.',
    },
    advancedGuidance: {
      hu: 'A középhaladó és haladó órákon komplex szögtámadások, feintek és lánc-kombinációk szerepelnek.',
      en: 'Intermediate and advanced tracks emphasize feints, angle exits, and multi-layered combinations.',
    },
    requiredEquipment: {
      hu: ['Kézbandázs', 'Kesztyű (12–16 oz)', 'Sípcsontvédő', 'Fogvédő'],
      en: ['Hand wraps', 'Boxing gloves (12–16 oz)', 'Shin guards', 'Mouthguard'],
    },
    optionalEquipment: {
      hu: ['Bokaszorító'],
      en: ['Ankle supports'],
    },
    imageId: 'discipline-kickboxing',
  },
  {
    id: 'k1',
    slug: 'k1',
    category: 'striking',
    code: 'STR-03',
    name: { hu: 'K-1', en: 'K-1 Rules' },
    tagline: {
      hu: 'Ritmikus állóharc alacsony rúgásokkal és térdtechnikával.',
      en: 'High-tempo stand-up striking with low kicks and knee transitions.',
    },
    summary: {
      hu: 'A K-1 szabályrendszer feszes tempójú állóharcot képvisel, amelyben az ökölvívó sorozatok, a combrúgások és a rövid távú térdtechnikák egy egységes rendszerbe állnak össze.',
      en: 'K-1 rules combine crisp boxing flurries, low kicks, and close-range knees into a cohesive, fast-paced striking framework.',
    },
    goals: {
      hu: [
        'Combrúgás-védekezés (check) és azonnali válaszütések',
        'Rövid távolságú térdelések előkészítése kombinációkból',
        'Magas ritmusú állóképesség és védelmi fegyelem',
      ],
      en: [
        'Master leg-kick checks and immediate counters',
        'Set up short-range knees off hand combinations',
        'Maintain guard discipline at higher tempos',
      ],
    },
    typicalStructure: [
      {
        phase: { hu: 'Ritmus és lábmunka', en: 'Rhythm & Footwork' },
        durationMinutes: 10,
        detail: {
          hu: 'Állóharcos mozgásgyakorlatok és előkészítő kombinációk.',
          en: 'Stance transitions and warm-up striking sequences.',
        },
      },
      {
        phase: { hu: 'K-1 kombinációs blokk', en: 'K-1 Combination Block' },
        durationMinutes: 25,
        detail: {
          hu: 'Kéz-láb-térd láncok gyakorlása Thai pajzsokon és zsákon.',
          en: 'Hand-leg-knee chains on Thai pads and heavy bags.',
        },
      },
      {
        phase: { hu: 'Szituációs menetek', en: 'Situational Rounds' },
        durationMinutes: 17,
        detail: {
          hu: 'Tematikus támadó-védekező páros körök felügyelettel.',
          en: 'Supervised attack-and-counter partner rounds.',
        },
      },
      {
        phase: { hu: 'Levezetés', en: 'Cooldown' },
        durationMinutes: 8,
        detail: {
          hu: 'Törzsmunka és nyújtás.',
          en: 'Core stability and static stretching.',
        },
      },
    ],
    levelsAvailable: ['all-levels', 'intermediate', 'advanced', 'competition'],
    beginnerGuidance: {
      hu: 'Bár az "Minden szint" órákra kezdők is csatlakozhatnak, teljesen újként javasolt előbb néhány ökölvívó vagy kick-box alapozó alkalom.',
      en: 'While All-Levels classes welcome newcomers, complete beginners benefit from pairing K-1 with foundational Boxing or Kickboxing.',
    },
    advancedGuidance: {
      hu: 'Nyomásgyakorlás, kötél melletti szituációk és precíz távolságzárás.',
      en: 'Ring-craft pressure drills, corner exits, and disciplined pocket exchanges.',
    },
    requiredEquipment: {
      hu: ['Kézbandázs', 'Kesztyű (14–16 oz)', 'Vastag sípcsontvédő', 'Fogvédő', 'Ágyékvédő'],
      en: ['Hand wraps', 'Gloves (14–16 oz)', 'Padded shin guards', 'Mouthguard', 'Groin protector'],
    },
    optionalEquipment: {
      hu: ['Térdvédő (páros térdelésekhez)'],
      en: ['Knee pads (for partner knee drills)'],
    },
    imageId: 'discipline-k1',
  },
  {
    id: 'muay-thai',
    slug: 'muay-thai',
    category: 'striking',
    code: 'STR-04',
    name: { hu: 'Muay Thai', en: 'Muay Thai' },
    tagline: {
      hu: 'A nyolc végtag művészete: ütés, rúgás, térd, könyök és clinch.',
      en: 'The art of eight limbs: punches, kicks, knees, elbows, and clinch control.',
    },
    summary: {
      hu: 'A Muay Thai egyensúlyra, ritmusra és közeli távolságú kontrollra épül. A pajzsos munka mellett kiemelt szerepet kap a szabályozott, technikai clinch-gyakorlás.',
      en: 'Muay Thai integrates eight striking tools with balance and close-range clinch control. Technical pad work and controlled clinch drills sit at the heart of every session.',
    },
    goals: {
      hu: [
        'Egyensúly megtartása test- és fejrúgások után',
        'Clinch-alapok: testtartás, kézkontroll és kiszabadulás',
        'Könyök- és térdtávolság biztonságos felismerése pajzson',
      ],
      en: [
        'Maintain posture and balance through kicks and checks',
        'Learn clinch posture, hand fighting, and balance breaks',
        'Practice elbow and knee range safely on pads',
      ],
    },
    typicalStructure: [
      {
        phase: { hu: 'Tradicionális bemelegítés', en: 'Traditional Warm-up' },
        durationMinutes: 12,
        detail: {
          hu: 'Ugrókötél, csípő- és vállmobilizálás, árnyékharc.',
          en: 'Skip rope, hip/shoulder mobility, and 8-limb shadowboxing.',
        },
      },
      {
        phase: { hu: 'Thai pajzsos munka', en: 'Thai Pad Rounds' },
        durationMinutes: 25,
        detail: {
          hu: 'Páros munka edzői ritmusvezetéssel, ütés-rúgás-térd sorozatok.',
          en: 'Partner Thai pad rounds focusing on power balance and rhythm.',
        },
      },
      {
        phase: { hu: 'Technikai clinch', en: 'Technical Clinch' },
        durationMinutes: 15,
        detail: {
          hu: 'Helyezkedés, nyak- és karkontroll csavarás és dobás nélkül kezdőknek.',
          en: 'Controlled posture and grip fighting without dangerous throws.',
        },
      },
      {
        phase: { hu: 'Törzserősítés', en: 'Conditioning & Stretch' },
        durationMinutes: 8,
        detail: {
          hu: 'Nyak-, has- és csípőstabilizáció.',
          en: 'Neck, core, and hip recovery work.',
        },
      },
    ],
    levelsAvailable: ['beginner', 'all-levels', 'intermediate', 'advanced'],
    beginnerGuidance: {
      hu: 'A könyöktechnikákat kezdő szinten kizárólag pajzson és levegőben gyakoroljuk, teljes biztonság mellett.',
      en: 'At beginner levels, elbow mechanics are practiced exclusively on pads and in shadowboxing.',
    },
    advancedGuidance: {
      hu: 'Elkapott rúgások utáni söprések, komplex clinch-váltások és taktikai menetek.',
      en: 'Kick catches, timing sweeps, layered clinch entries, and tactical sparring.',
    },
    requiredEquipment: {
      hu: ['Kézbandázs', 'Kesztyű (12–16 oz)', 'Sípcsontvédő', 'Fogvédő'],
      en: ['Hand wraps', 'Gloves (12–16 oz)', 'Shin guards', 'Mouthguard'],
    },
    optionalEquipment: {
      hu: ['Könyökvédő (haladó szituációkhoz)', 'Muay Thai nadrág'],
      en: ['Elbow pads (advanced drills)', 'Muay Thai shorts'],
    },
    imageId: 'discipline-muay-thai',
  },
  {
    id: 'bjj',
    slug: 'bjj',
    category: 'grappling',
    code: 'GRP-01',
    name: { hu: 'Brazil Jiu-Jitsu (Gi)', en: 'Brazilian Jiu-Jitsu (Gi)' },
    tagline: {
      hu: 'Emelőerő, pozíciókontroll és probléma-megoldás tatamin.',
      en: 'Leverage, positional control, and problem-solving on the mat.',
    },
    summary: {
      hu: 'A Brazil Jiu-Jitsu a tradicionális ruházat (gi) fogásaira építő földharc-rendszer, ahol a mechanikai előny és a pozíció-hierarchia felülírja a nyers erőt.',
      en: 'Brazilian Jiu-Jitsu leverages grips on the traditional gi to control posture, pass guards, and apply technical submissions with minimal reliance on brute force.',
    },
    goals: {
      hu: [
        'Biztonságos eséstechnika és talajmozgás (shrimping, bridging)',
        'Alapvető pozíciók: guard, mount, side control, back control',
        'Fogásharc és pozíciós menekülések elsajátítása',
      ],
      en: [
        'Learn safe breakfalls and foundational mat movement',
        'Understand core positions: guard, mount, side control, back',
        'Develop grip fighting, escapes, and positional transitions',
      ],
    },
    typicalStructure: [
      {
        phase: { hu: 'Földharc bemelegítés', en: 'Mat Movement Warm-up' },
        durationMinutes: 12,
        detail: {
          hu: 'Eséstechnikák, csípőmozgások és páros egyensúlygyakorlatok.',
          en: 'Breakfalls, hip escapes, inversions, and balance drills.',
        },
      },
      {
        phase: { hu: 'Technikai oktatás', en: 'Technique Curriculum' },
        durationMinutes: 25,
        detail: {
          hu: 'Heti tematikához igazított pozíciós elemek részletes bemutatása.',
          en: 'Detailed breakdown of weekly positional and submission concepts.',
        },
      },
      {
        phase: { hu: 'Pozíciós és szabad gurulás', en: 'Positional & Free Sparring' },
        durationMinutes: 25,
        detail: {
          hu: 'Kezdőknek vezetett pozíciós feladatok, haladóknak teljes körök.',
          en: 'Structured positional starts for beginners; full rounds for experienced students.',
        },
      },
      {
        phase: { hu: 'Levezetés', en: 'Debrief & Recovery' },
        durationMinutes: 8,
        detail: {
          hu: 'Kérdések, nyújtás és mat-etikett.',
          en: 'Q&A, mobility stretch, and mat cooldown.',
        },
      },
    ],
    levelsAvailable: ['beginner', 'all-levels', 'intermediate', 'advanced', 'competition'],
    beginnerGuidance: {
      hu: 'Az első próbaedzésen még nincs szükség saját gi-re: hosszú ujjú sportpóló és cipzár nélküli nadrág elegendő az induláshoz.',
      en: 'No personal gi is needed for your first trial: a snug long-sleeve athletic shirt and zipper-free athletic pants are enough to begin.',
    },
    advancedGuidance: {
      hu: 'Lánc-támadások, nyitott guard rendszerek és versenyszabály-specifikus pontozás.',
      en: 'Chained guard attacks, modern lapel/open-guard systems, and competition strategy.',
    },
    requiredEquipment: {
      hu: ['BJJ Gi és öv (induláshoz egyszerű sportruházat)', 'Papucs a tatamin kívülre', 'Vizespalack'],
      en: ['BJJ Gi & belt (fitted athletic wear for trial)', 'Sandals off the mat', 'Water bottle'],
    },
    optionalEquipment: {
      hu: ['Fogvédő', 'Rashguard a gi alá'],
      en: ['Mouthguard', 'Rashguard under the gi'],
    },
    imageId: 'discipline-bjj',
  },
  {
    id: 'nogi',
    slug: 'nogi',
    category: 'grappling',
    code: 'GRP-02',
    name: { hu: 'No-Gi Grappling', en: 'No-Gi Grappling' },
    tagline: {
      hu: 'Gyors, ruha nélküli földharc testkontrollal és átmenetekkel.',
      en: 'Fast-paced submission grappling focused on body locks and transitions.',
    },
    summary: {
      hu: 'A No-Gi grappling gi nélkül, kompressziós ruházatban zajlik. A ruhafogások hiánya miatt a testközeli kontroll, a csukló- és alkar-fogások, valamint a dinamikus átmenetek kerülnek előtérbe.',
      en: 'No-Gi grappling eliminates cloth grips, shifting focus to underhooks, wrist control, body locks, and seamless scrambling on the mat.',
    },
    goals: {
      hu: [
        'Underhook, overhook és kézkontroll kialakítása gi nélkül',
        'Átmenetek birkózó alapállásból földharcba',
        'Fegyelmezett submissziós védekezés és szabadulás',
      ],
      en: [
        'Build underhook, overhook, and wrist-control mechanics',
        'Bridge stand-up takedowns directly into mat control',
        'Sharpen submission defense and scramble awareness',
      ],
    },
    typicalStructure: [
      {
        phase: { hu: 'Mobilitás és scramble', en: 'Mobility & Scramble Prep' },
        durationMinutes: 12,
        detail: {
          hu: 'Talajközeli koordináció és páros kézharc bemelegítés.',
          en: 'Ground flow drills and stand-up hand-fighting warm-up.',
        },
      },
      {
        phase: { hu: 'Rendszer-alapú technika', en: 'System-Based Technique' },
        durationMinutes: 23,
        detail: {
          hu: 'Folyamatos pozíciós láncok gi-fogás nélkül.',
          en: 'Connected positional sequences without cloth grips.',
        },
      },
      {
        phase: { hu: 'Szituációs gurulás', en: 'Positional Rolling' },
        durationMinutes: 20,
        detail: {
          hu: 'Kontrollált körök szigorú ízületvédelmi szabályokkal.',
          en: 'Controlled sparring with strict joint-safety rules.',
        },
      },
      {
        phase: { hu: 'Levezetés', en: 'Recovery' },
        durationMinutes: 5,
        detail: { hu: 'Légzéskontroll és nyújtás.', en: 'Breath control and stretching.' },
      },
    ],
    levelsAvailable: ['beginner', 'all-levels', 'intermediate', 'advanced', 'competition'],
    beginnerGuidance: {
      hu: 'A kezdő és minden szintű alkalmakon a veszélytelen pozícióváltás és a tap-out (kopogás) kultúrája az elsődleges.',
      en: 'Beginner sessions focus on safe positional transitions and a respectful tap-early training culture.',
    },
    advancedGuidance: {
      hu: 'Modern lábfeszítés-védelem, hátkontroll-rendszerek és nagy intenzitású páros körök.',
      en: 'Modern lower-body defense, back-attack chains, and high-pace positional rounds.',
    },
    requiredEquipment: {
      hu: ['Testhezálló rashguard vagy sportpóló', 'Zseb és cipzár nélküli rövidnadrág', 'Papucs'],
      en: ['Fitted rashguard or athletic top', 'Pocket-free/zipper-free shorts', 'Sandals'],
    },
    optionalEquipment: {
      hu: ['Fogvédő', 'Fülvédő'],
      en: ['Mouthguard', 'Ear guards'],
    },
    imageId: 'discipline-nogi',
  },
  {
    id: 'wrestling',
    slug: 'wrestling',
    category: 'grappling',
    code: 'GRP-03',
    name: { hu: 'Birkózás', en: 'Wrestling' },
    tagline: {
      hu: 'Földrevitelek, egyensúlytörés és stabil fizikai alap.',
      en: 'Takedowns, posture control, and relentless mat balance.',
    },
    summary: {
      hu: 'A szabadfogású és MMA-alkalmazott birkózás az állóharcból való földrevitelre, a sikeres védekezésre (sprawl) és a felső pozíciós kontrollra tanít.',
      en: 'Freestyle-inspired wrestling builds takedown entries, sprawl defense, and top-pressure mechanics applicable to pure grappling and MMA.',
    },
    goals: {
      hu: [
        'Mély birkózó alapállás és szintváltás (level change)',
        'Single-leg, double-leg és testközeli földrevitelek alapjai',
        'Sprawl és ketrec/fal melletti egyensúly-visszanyerés',
      ],
      en: [
        'Develop low wrestling stance and clean level changes',
        'Master single-leg, double-leg, and body-lock entries',
        'Sharpen sprawl timing and wall-based get-ups',
      ],
    },
    typicalStructure: [
      {
        phase: { hu: 'Birkózó gimnasztika', en: 'Wrestling Gymnastics' },
        durationMinutes: 15,
        detail: {
          hu: 'Törzs-, nyak- és csípőelőkészítés, alap gurulások és hidak.',
          en: 'Neck/core prep, safe rolls, stance motion, and penetration steps.',
        },
      },
      {
        phase: { hu: 'Földrevitel és védekezés', en: 'Takedown & Defense Mechanics' },
        durationMinutes: 25,
        detail: {
          hu: 'Kontrollált belépések és ütemezett védőreakciók.',
          en: 'Controlled shot entries and defensive sprawl drills.',
        },
      },
      {
        phase: { hu: 'Páros szituációs birkózás', en: 'Situational Mat Wrestling' },
        durationMinutes: 15,
        detail: {
          hu: 'Álló kézharc és rövid intenzitású pozíciós feladatok.',
          en: 'Hand-fighting rounds and short situational positional resets.',
        },
      },
      {
        phase: { hu: 'Erőnléti zárás', en: 'Finisher & Stretch' },
        durationMinutes: 5,
        detail: { hu: 'Fogáserő és nyújtás.', en: 'Grip conditioning and stretch.' },
      },
    ],
    levelsAvailable: ['all-levels', 'intermediate', 'advanced', 'competition'],
    beginnerGuidance: {
      hu: 'A teljes földrevitelek előtt a biztonságos esést és az ellenfél súlypontjának olvasását gyakoroljuk.',
      en: 'Before full takedowns, newcomers learn safe landing mechanics and controlled weight distribution.',
    },
    advancedGuidance: {
      hu: 'Lánc-földrevitelek, scrambling és fal melletti kontroll.',
      en: 'Chain wrestling, high-tempo scrambles, and wall-control systems.',
    },
    requiredEquipment: {
      hu: ['Testhezálló sportpóló / rashguard', 'Zseb nélküli nadrág', 'Térdvédő (ajánlott)'],
      en: ['Fitted top / rashguard', 'Pocket-free shorts', 'Knee pad (recommended)'],
    },
    optionalEquipment: {
      hu: ['Birkózócipő', 'Fülvédő'],
      en: ['Wrestling shoes', 'Headgear / ear guards'],
    },
    imageId: 'discipline-wrestling',
  },
  {
    id: 'mma',
    slug: 'mma',
    category: 'mixed',
    code: 'MIX-01',
    name: { hu: 'MMA', en: 'MMA' },
    tagline: {
      hu: 'Állóharc, birkózás és földharc egységes, modern integrációja.',
      en: 'Cohesive integration of striking, wrestling, and ground control.',
    },
    summary: {
      hu: 'Az MMA nem különálló mozdulatok halmaza, hanem a távolságok közötti átmenetek rendszere. Az edzéseken az ütések, a fal melletti birkózás és a földharc összekapcsolását tanulod meg biztonságos keretek között.',
      en: 'MMA is the art of connecting ranges. Sessions focus on bridging striking entries into wall wrestling and controlled mat grappling under strict supervision.',
    },
    goals: {
      hu: [
        'Ütés-földrevitel és földrevitel-védekezés összehangolása',
        'Fal/ketrec melletti pozíciós kontroll elsajátítása',
        'Biztonságos testhelyzet-felvételek földharcból állásba',
      ],
      en: [
        'Connect striking combinations to level changes and takedowns',
        'Learn wall-control frames and safe get-ups',
        'Develop calm tactical decision-making across all ranges',
      ],
    },
    typicalStructure: [
      {
        phase: { hu: 'Átmeneti bemelegítés', en: 'Transition Warm-up' },
        durationMinutes: 12,
        detail: {
          hu: 'Árnyékharc szintváltásokkal és talajból felállással.',
          en: 'Shadowboxing blended with level changes and technical stand-ups.',
        },
      },
      {
        phase: { hu: 'Integrált technikai blokk', en: 'Integrated Technical Block' },
        durationMinutes: 25,
        detail: {
          hu: 'Állóharc-birkózás-földharc fűzések falnál és középen.',
          en: 'Connected striking-to-grappling chains on the wall and open mat.',
        },
      },
      {
        phase: { hu: 'Kontrollált szituációs körök', en: 'Supervised Situational Rounds' },
        durationMinutes: 18,
        detail: {
          hu: 'Szabályozott intenzitású feladatok, kezdőknél érintéses kontaktussal.',
          en: 'Task-based positional rounds with strict intensity guidelines.',
        },
      },
      {
        phase: { hu: 'Levezetés', en: 'Cooldown' },
        durationMinutes: 5,
        detail: { hu: 'Mobilitás és visszajelzés.', en: 'Mobility work and coaching feedback.' },
      },
    ],
    levelsAvailable: ['all-levels', 'intermediate', 'advanced', 'competition'],
    beginnerGuidance: {
      hu: 'Az alapozó MMA-órákon nincs kemény sparring; a cél a távolságok megértése és a biztonságos átmenet.',
      en: 'Foundational MMA sessions contain zero heavy sparring; the focus is understanding range transitions safely.',
    },
    advancedGuidance: {
      hu: 'Haladó taktikai forgatókönyvek és edző által vezetett teljes MMA-menetek.',
      en: 'Tactical scenario rounds and coach-directed mixed-range sessions.',
    },
    requiredEquipment: {
      hu: ['MMA sparring kesztyű (7 oz) vagy ökölvívó kesztyű', 'Sípcsontvédő', 'Fogvédő', 'Rashguard és short'],
      en: ['7 oz MMA sparring gloves or boxing gloves', 'Shin guards', 'Mouthguard', 'Rashguard & shorts'],
    },
    optionalEquipment: {
      hu: ['Ágyékvédő', 'Térdvédő'],
      en: ['Groin guard', 'Knee pads'],
    },
    imageId: 'discipline-mma',
  },
  {
    id: 'strength-conditioning',
    slug: 'strength-conditioning',
    category: 'conditioning',
    code: 'CON-01',
    name: { hu: 'Strength & Conditioning', en: 'Strength & Conditioning' },
    tagline: {
      hu: 'Funkcionális erő, robbanékonyság és ízületstabilizáció küzdősportolóknak.',
      en: 'Functional strength, power, and joint resilience tailored for combat athletes.',
    },
    summary: {
      hu: 'A Performance Lab edzései a küzdősportok igényeihez igazított erő-, mobilitás- és energiarendszer-fejlesztést kínálnak. A program célja a terhelhetőség építése önálló vagy kiegészítő edzésként.',
      en: 'Performance Lab sessions deliver structured strength, rotational power, and energy-system conditioning designed to complement combat training or stand on its own.',
    },
    goals: {
      hu: [
        'Törzs- és csípőstabilitás, valamint rotációs erő fejlesztése',
        'Ízületi mozgástartomány és terhelés-tolerancia növelése',
        'Sportághoz illeszkedő intervallum-állóképesség',
      ],
      en: [
        'Build core, hip stability, and rotational power',
        'Improve joint range of motion and work capacity',
        'Train structured energy systems without burnout',
      ],
    },
    typicalStructure: [
      {
        phase: { hu: 'Mozgásminőség-előkészítés', en: 'Movement Prep' },
        durationMinutes: 10,
        detail: {
          hu: 'Váll-, boka- és csípőaktiváció.',
          en: 'Shoulder, ankle, and hip activation.',
        },
      },
      {
        phase: { hu: 'Fő erőblokk', en: 'Primary Strength Block' },
        durationMinutes: 25,
        detail: {
          hu: 'Szabad súlyos és kettlebell alapgyakorlatok kontrollált tempóban.',
          en: 'Barbell and kettlebell foundational lifts with strict form.',
        },
      },
      {
        phase: { hu: 'Energia-rendszer blokk', en: 'Conditioning Circuit' },
        durationMinutes: 18,
        detail: {
          hu: 'Szán, ergométerek és robbanékony feladatok.',
          en: 'Sled pushes, ergometers, and power intervals.',
        },
      },
      {
        phase: { hu: 'Regenerációs levezetés', en: 'Recovery Downregulation' },
        durationMinutes: 7,
        detail: {
          hu: 'Légzéslevezetés és nyújtás.',
          en: 'Breathing reset and mobility cooldown.',
        },
      },
    ],
    levelsAvailable: ['beginner', 'all-levels', 'intermediate', 'advanced', 'competition'],
    beginnerGuidance: {
      hu: 'Minden gyakorlat több nehézségi fokozatra skálázható, így nulla súlyzós múlttal is biztonságosan követhető.',
      en: 'Every movement is scaled to your current capacity, making sessions accessible even with zero lifting background.',
    },
    advancedGuidance: {
      hu: 'Robbanékony erőátvitel, egyoldalas terhelések és specifikus felkészítő blokkok.',
      en: 'Rate-of-force development, unilateral power, and structured peak-conditioning blocks.',
    },
    requiredEquipment: {
      hu: ['Tiszta edzőcipő', 'Kényelmes sportruházat', 'Törölköző és vizespalack'],
      en: ['Clean indoor training shoes', 'Athletic apparel', 'Towel & water bottle'],
    },
    optionalEquipment: {
      hu: ['Csuklószorító', 'Saját edzésnapló'],
      en: ['Wrist wraps', 'Training log'],
    },
    imageId: 'discipline-strength',
  },
];
