import type { Facility, TrainingRoom } from '../types';

// A központ edzőtermei (az órarend által hivatkozott 4 edzőzóna).
export const TRAINING_ROOMS: TrainingRoom[] = [
  {
    id: 'striking-zone',
    name: { hu: 'Striking Zone', en: 'Striking Zone' },
    shortName: 'STRIKE',
    areaSqm: 260,
    summary: {
      hu: 'Ökölvívó ring, 18 felfüggesztett nehéz boxzsák, tükörfal és rezgéscsillapított sportpadló állóharc-edzésekhez.',
      en: 'Full boxing ring, 18 suspended heavy bags, mirror wall, and shock-absorbing floor dedicated to stand-up disciplines.',
    },
    equipment: {
      hu: ['Versenyméretű ökölvívó ring', '18 nehéz bőr boxzsák', 'Thai pajzsok és kézpajzsok', 'Időmérő körjelző kijelzők'],
      en: ['Full-size boxing ring', '18 heavy leather punching bags', 'Thai pads & focus mitts', 'Synchronized round timers'],
    },
    imageId: 'facility-striking-zone',
  },
  {
    id: 'grappling-arena',
    name: { hu: 'Grappling Arena', en: 'Grappling Arena' },
    shortName: 'MAT',
    areaSqm: 240,
    summary: {
      hu: 'Varratmentes, nagy sűrűségű tatamifelület párnázott falvédelemmel BJJ, No-Gi és birkózóedzésekhez.',
      en: 'Seamless high-density tatami surface with padded wall protection built for BJJ, No-Gi, and wrestling.',
    },
    equipment: {
      hu: ['240 m² zártcellás tatami', 'Párnázott oldalfalak', 'Napi fertőtlenítő rendszer', 'Külön öltözői papucszóna'],
      en: ['240 sqm closed-cell tatami', 'Padded perimeter walls', 'Daily mat sanitation protocol', 'Dedicated footwear perimeter'],
    },
    imageId: 'facility-grappling-arena',
  },
  {
    id: 'mma-area',
    name: { hu: 'MMA Training Area', en: 'MMA Training Area' },
    shortName: 'MMA',
    areaSqm: 170,
    summary: {
      hu: 'Demonstrációs ketrecfal-szekció, fal melletti birkózóterület és átmeneti gyakorlótér vegyes harcművészetekhez.',
      en: 'Dedicated cage-wall panels, wall-wrestling strip, and mixed-range mat floor for MMA transitions.',
    },
    equipment: {
      hu: ['Párnázott demonstrációs ketrecfal', 'Nagy teherbírású birkózószőnyeg', 'Birkózó- és ütőbábuk'],
      en: ['Padded demonstration cage-wall panels', 'High-density wrestling mats', 'Wall frames & grappling dummies'],
    },
    imageId: 'facility-mma-area',
  },
  {
    id: 'performance-lab',
    name: { hu: 'Performance Lab', en: 'Performance Lab' },
    shortName: 'LAB',
    areaSqm: 190,
    summary: {
      hu: 'Erőkeretek, versenysúlyzók, kettlebellek, műfüves szánpálya és ergométerek az erőnléti felkészítéshez.',
      en: 'Power racks, calibrated weights, kettlebells, turf sled track, and ergometers for athletic conditioning.',
    },
    equipment: {
      hu: ['4 fél-keretes erőállvány', 'Verseny kettlebell-sorozat (8–32 kg)', '20 m műfüves tolószán-pálya', 'Evező- és síergométerek'],
      en: ['4 half-rack stations', 'Competition kettlebells (8–32 kg)', '20 m turf sled lane', 'Rowing & ski ergometers'],
    },
    imageId: 'facility-performance-lab',
  },
];

// Az interaktív SVG alaprajzon választható terek (4 edzőzóna + 3 kiszolgáló tér).
export const FACILITIES: Facility[] = [
  {
    id: 'striking-zone',
    roomId: 'striking-zone',
    name: { hu: 'Striking Zone', en: 'Striking Zone' },
    subtitle: { hu: '260 m² // Állóharc & Ring', en: '260 sqm // Stand-Up & Ring' },
    description: {
      hu: 'Az APEX első számú állóharc-terme: egy központi ökölvívó ringgel, 18 egyenletesen elosztott nehéz boxzsákkal és tágas párhuzamos gyakorlósávokkal.',
      en: 'APEX’s primary stand-up floor featuring a central boxing ring, 18 spaced heavy bags, and wide partner-drill lanes.',
    },
    features: {
      hu: ['Ökölvívó ring', '18 nehéz boxzsák', 'Ütéstechnikai tükörzóna', 'Automata menetszámlálók'],
      en: ['Full boxing ring', '18 heavy bags', 'Mirror footwork strip', 'Automated round timers'],
    },
    disciplineIds: ['boxing', 'kickboxing', 'k1', 'muay-thai'],
    imageId: 'facility-striking-zone',
    svgRect: { x: 40, y: 40, width: 340, height: 280 },
    isTrainingZone: true,
  },
  {
    id: 'grappling-arena',
    roomId: 'grappling-arena',
    name: { hu: 'Grappling Arena', en: 'Grappling Arena' },
    subtitle: { hu: '240 m² // Tatami & Birkózás', en: '240 sqm // Tatami & Wrestling' },
    description: {
      hu: 'Kontinuitásra tervezett, 5 cm vastagságú rezgéscsillapított tatami, amelyet magas kopásállóságú, higiénikus ponyva fed a biztonságos esésekért.',
      en: 'Continuous 5 cm shock-absorbing tatami floor wrapped in seamless medical-grade vinyl for safe breakfalls and ground flow.',
    },
    features: {
      hu: ['Varratmentes tatamifelület', 'Párnázott falvédelem', 'Napi ózonos és felületi higiénia'],
      en: ['Seamless tatami surface', 'Padded perimeter walls', 'Daily floor sanitation protocol'],
    },
    disciplineIds: ['bjj', 'nogi', 'wrestling'],
    imageId: 'facility-grappling-arena',
    svgRect: { x: 400, y: 40, width: 320, height: 280 },
    isTrainingZone: true,
  },
  {
    id: 'mma-area',
    roomId: 'mma-area',
    name: { hu: 'MMA Training Area', en: 'MMA Training Area' },
    subtitle: { hu: '170 m² // Ketrecfal & Átmenetek', en: '170 sqm // Cage-Wall & Mixed Range' },
    description: {
      hu: 'Kifejezetten a távolságok összekapcsolására kialakított tér párnázott ketrecfal-panelekkel és szabad gyakorlózónával.',
      en: 'Engineered specifically for range transitions, combining padded cage-wall panels with open transition mats.',
    },
    features: {
      hu: ['Demonstrációs ketrecfal-szekció', 'Fal melletti birkózósáv', 'Kis kesztyűs technikai zóna'],
      en: ['Demonstration cage-wall panels', 'Wall-wrestling strip', 'Small-glove transition lanes'],
    },
    disciplineIds: ['mma', 'wrestling', 'nogi'],
    imageId: 'facility-mma-area',
    svgRect: { x: 740, y: 40, width: 220, height: 280 },
    isTrainingZone: true,
  },
  {
    id: 'performance-lab',
    roomId: 'performance-lab',
    name: { hu: 'Performance Lab', en: 'Performance Lab' },
    subtitle: { hu: '190 m² // Erőnlét & Mobilitás', en: '190 sqm // Strength & Conditioning' },
    description: {
      hu: 'Erőállványok, szabad súlyok, kettlebellek és 20 méteres műfüves sprint- és szánpálya a sportágtámogató fizikai felkészüléshez.',
      en: 'Half-racks, calibrated plates, kettlebells, and a 20-meter turf sled lane supporting durable combat-sport conditioning.',
    },
    features: {
      hu: ['Szabad súlyos erőállványok', 'Kettlebell & medicinlabda zóna', '20 m műfüves szánpálya', 'Kardió ergométerek'],
      en: ['Free-weight power racks', 'Kettlebell & slam-ball bay', '20 m turf sled track', 'Cardio ergometers'],
    },
    disciplineIds: ['strength-conditioning'],
    imageId: 'facility-performance-lab',
    svgRect: { x: 40, y: 340, width: 410, height: 180 },
    isTrainingZone: true,
  },
  {
    id: 'reception',
    name: { hu: 'Recepció és Közösségi tér', en: 'Reception & Athlete Lounge' },
    subtitle: { hu: '90 m² // Bejelentkezés & Pihenő', en: '90 sqm // Check-in & Lounge' },
    description: {
      hu: 'Gyors belépési pont első látogatóknak, bemutató bandázs- és védőfelszerelés-sarok, valamint nyugodt közösségi tér edzés előtt és után.',
      en: 'Welcoming check-in desk for newcomers, loaner-gear info counter, and quiet seating area before and after training.',
    },
    features: {
      hu: ['Kezdő orientációs pult', 'Vizespalack-utántöltő állomás', 'Közösségi pihenőpadok'],
      en: ['Newcomer check-in desk', 'Filtered hydration station', 'Pre/post-class seating'],
    },
    disciplineIds: [],
    imageId: 'community-group',
    svgRect: { x: 470, y: 340, width: 240, height: 180 },
    isTrainingZone: false,
  },
  {
    id: 'lockers',
    name: { hu: 'Öltözők és Zuhanyzók', en: 'Locker Rooms & Showers' },
    subtitle: { hu: '130 m² // Női & Férfi öltözőblokk', en: '130 sqm // Men & Women Changing Areas' },
    description: {
      hu: 'Tágas, zárható szekrényekkel, külön vizesblokkal és szellőztetett sporttáska-tárolókkal felszerelt öltözőzóna.',
      en: 'Spacious changing areas with full-height lockers, private shower stalls, and ventilated gear storage.',
    },
    features: {
      hu: ['Zárható öltözőszekrények', 'Egyéni zuhanyfülkék', 'Hajszárító és ivóvíz'],
      en: ['Full-height lockers', 'Private shower stalls', 'Ventilation & drying racks'],
    },
    disciplineIds: [],
    imageId: 'first-session-gear',
    svgRect: { x: 730, y: 340, width: 230, height: 180 },
    isTrainingZone: false,
  },
];
