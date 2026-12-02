import { addDays, format, isValid, parseISO } from 'date-fns';
import { fromZonedTime, toZonedTime } from 'date-fns-tz';
import { SITE_CONFIG } from '../config/site';
import type {
  ClassOccurrence,
  DayOfWeek,
  Discipline,
  RecurringClass,
  ScheduleException,
  TimeOfDay,
  TrainingLevel,
  TrainingRoomId,
} from '../types';

export const DAYS_ORDER: DayOfWeek[] = [
  'monday',
  'tuesday',
  'wednesday',
  'thursday',
  'friday',
  'saturday',
  'sunday',
];

const DAY_INDEX_TO_NAME: Record<number, DayOfWeek> = {
  1: 'monday',
  2: 'tuesday',
  3: 'wednesday',
  4: 'thursday',
  5: 'friday',
  6: 'saturday',
  0: 'sunday',
};

const TZ = SITE_CONFIG.timezone;

/** Óra:perc szöveget percekre konvertál éjféltől számítva. */
export function parseTimeToMinutes(time: string): number {
  const match = /^([01]\d|2[0-3]):([0-5]\d)$/.exec(time.trim());
  if (!match) {
    throw new Error(`Érvénytelen időformátum (elvárt HH:MM): "${time}"`);
  }
  const hours = Number(match[1]);
  const minutes = Number(match[2]);
  return hours * 60 + minutes;
}

/** Pozitív edzésidőtartamot számol két HH:MM időpont között. */
export function calculateDurationMinutes(startTime: string, endTime: string): number {
  const start = parseTimeToMinutes(startTime);
  const end = parseTimeToMinutes(endTime);
  const diff = end - start;
  if (diff <= 0) {
    throw new Error(`Az edzés vége (${endTime}) nem előzheti meg a kezdetét (${startTime}).`);
  }
  return diff;
}

/** Europe/Budapest helyi dátum+idő konvertálása pontos UTC epoch milliszekundumra (DST-biztos). */
export function zonedBudapestToUtcMs(dateIso: string, hhmm: string): number {
  const utcDate = fromZonedTime(`${dateIso} ${hhmm}:00`, TZ);
  return utcDate.getTime();
}

/** Egy tetszőleges Date objektumból kinyeri a budapesti helyi YYYY-MM-DD dátumot. */
export function formatBudapestDateIso(date: Date): string {
  const zoned = toZonedTime(date, TZ);
  return format(zoned, 'yyyy-MM-dd');
}

/** Visszaadja egy budapesti dátum hét napját (monday..sunday). */
export function getBudapestDayOfWeek(dateIso: string): DayOfWeek {
  // Délben kérdezzük le a budapesti időt, így a téli/nyári óraátállítás napja sem okoz elcsúszást.
  const noonUtc = fromZonedTime(`${dateIso} 12:00:00`, TZ);
  const zoned = toZonedTime(noonUtc, TZ);
  const dayNum = zoned.getDay();
  return DAY_INDEX_TO_NAME[dayNum] ?? 'monday';
}

/** Kiszámítja a megadott dátum hetének hétfői napját (YYYY-MM-DD) Budapest időzónában + eltolás hetekben. */
export function getWeekStartBudapest(referenceDate: Date = new Date(), weekOffset = 0): string {
  const zoned = toZonedTime(referenceDate, TZ);
  const jsDay = zoned.getDay(); // 0 = vasárnap, 1 = hétfő ...
  const diffToMonday = jsDay === 0 ? -6 : 1 - jsDay;
  const monday = addDays(zoned, diffToMonday + weekOffset * 7);
  return format(monday, 'yyyy-MM-dd');
}

/** Egy hétfői dátumból előállítja a hét 7 napjának ISO dátumát. */
export function getWeekDates(weekStartIso: string): string[] {
  const base = fromZonedTime(`${weekStartIso} 12:00:00`, TZ);
  return Array.from({ length: 7 }, (_, i) => {
    const dayDate = addDays(toZonedTime(base, TZ), i);
    return format(dayDate, 'yyyy-MM-dd');
  });
}

/** Hétfői ISO dátum eltolása egész hetekkel (negatív értékkel visszafelé). */
export function shiftWeekStartIso(weekStartIso: string, weeks: number): string {
  const base = fromZonedTime(`${weekStartIso} 12:00:00`, TZ);
  const zoned = toZonedTime(base, TZ);
  return format(addDays(zoned, weeks * 7), 'yyyy-MM-dd');
}

/** Tetszőleges érvényes ISO dátumból az adott hét hétfői dátumát adja vissza. */
export function normalizeWeekStartIso(dateIso: string): string {
  const base = fromZonedTime(`${dateIso} 12:00:00`, TZ);
  return getWeekStartBudapest(base, 0);
}

/** Napszak-besorolás az órarendi szűréshez. */
export function classifyTimeOfDay(dayOfWeek: DayOfWeek, startTime: string): TimeOfDay {
  if (dayOfWeek === 'saturday' || dayOfWeek === 'sunday') {
    return 'weekend';
  }
  const mins = parseTimeToMinutes(startTime);
  if (mins < 10 * 60) return 'morning';
  if (mins < 14 * 60) return 'midday';
  if (mins < 17 * 60) return 'afternoon';
  return 'evening';
}

/**
 * Egy adott nap órarendi eseményeinek előállítása az ismétlődő sablonokból
 * és a dátumspecifikus kivételekből (elmaradás, helyettesítés, időpontmódosítás, ünnepnap, különedzés).
 */
export function generateDayOccurrences(
  dateIso: string,
  recurringClasses: RecurringClass[],
  exceptions: ScheduleException[]
): ClassOccurrence[] {
  const dayOfWeek = getBudapestDayOfWeek(dateIso);
  const dayExceptions = exceptions.filter((exc) => exc.date === dateIso);
  const holidayExc = dayExceptions.find((exc) => exc.type === 'holiday');
  const dayClasses = recurringClasses.filter((cls) => cls.dayOfWeek === dayOfWeek);
  const occurrences: ClassOccurrence[] = [];

  for (const cls of dayClasses) {
    if (holidayExc) {
      const duration = calculateDurationMinutes(cls.startTime, cls.endTime);
      occurrences.push({
        occurrenceId: `${dateIso}__${cls.id}`,
        recurringClassId: cls.id,
        date: dateIso,
        dayOfWeek,
        startTime: cls.startTime,
        endTime: cls.endTime,
        startTimestampMs: zonedBudapestToUtcMs(dateIso, cls.startTime),
        endTimestampMs: zonedBudapestToUtcMs(dateIso, cls.endTime),
        durationMinutes: duration,
        title: cls.title,
        disciplineId: cls.disciplineId,
        coachId: cls.coachId,
        roomId: cls.roomId,
        level: cls.level,
        description: cls.description,
        trialEligible: false,
        demoCapacity: 0,
        status: 'cancelled',
        statusNote: holidayExc.reason,
        timeOfDay: classifyTimeOfDay(dayOfWeek, cls.startTime),
      });
      continue;
    }

    const matchingExc = dayExceptions.find((exc) => exc.recurringClassId === cls.id);
    let startTime = cls.startTime;
    let endTime = cls.endTime;
    let coachId = cls.coachId;
    let originalCoachId: string | undefined;
    let status: ClassOccurrence['status'] = 'scheduled';
    const statusNote = matchingExc?.reason;
    let trialEligible = cls.trialEligible;

    if (matchingExc) {
      if (matchingExc.type === 'cancelled') {
        status = 'cancelled';
        trialEligible = false;
      } else if (matchingExc.type === 'substitute-coach' && matchingExc.replacementCoachId) {
        status = 'modified';
        originalCoachId = cls.coachId;
        coachId = matchingExc.replacementCoachId;
      } else if (
        matchingExc.type === 'time-change' &&
        matchingExc.newStartTime &&
        matchingExc.newEndTime
      ) {
        status = 'modified';
        startTime = matchingExc.newStartTime;
        endTime = matchingExc.newEndTime;
      }
    }

    const durationMinutes = calculateDurationMinutes(startTime, endTime);
    occurrences.push({
      occurrenceId: `${dateIso}__${cls.id}`,
      recurringClassId: cls.id,
      date: dateIso,
      dayOfWeek,
      startTime,
      endTime,
      startTimestampMs: zonedBudapestToUtcMs(dateIso, startTime),
      endTimestampMs: zonedBudapestToUtcMs(dateIso, endTime),
      durationMinutes,
      title: cls.title,
      disciplineId: cls.disciplineId,
      coachId,
      originalCoachId,
      roomId: cls.roomId,
      level: cls.level,
      description: cls.description,
      trialEligible,
      demoCapacity: status === 'cancelled' ? 0 : cls.demoCapacity,
      status,
      statusNote,
      timeOfDay: classifyTimeOfDay(dayOfWeek, startTime),
    });
  }

  // Egyszeri különedzések hozzáadása az adott naphoz (hacsak nincs ünnepnap).
  if (!holidayExc) {
    for (const exc of dayExceptions) {
      if (exc.type === 'special-class' && exc.specialClass) {
        const sp = exc.specialClass;
        const durationMinutes = calculateDurationMinutes(sp.startTime, sp.endTime);
        occurrences.push({
          occurrenceId: `${dateIso}__${sp.id}`,
          date: dateIso,
          dayOfWeek,
          startTime: sp.startTime,
          endTime: sp.endTime,
          startTimestampMs: zonedBudapestToUtcMs(dateIso, sp.startTime),
          endTimestampMs: zonedBudapestToUtcMs(dateIso, sp.endTime),
          durationMinutes,
          title: sp.title,
          disciplineId: sp.disciplineId,
          coachId: sp.coachId,
          roomId: sp.roomId,
          level: sp.level,
          description: sp.description,
          trialEligible: sp.trialEligible,
          demoCapacity: sp.demoCapacity,
          status: 'special',
          statusNote: exc.reason,
          timeOfDay: classifyTimeOfDay(dayOfWeek, sp.startTime),
        });
      }
    }
  }

  return occurrences.sort((a, b) => a.startTimestampMs - b.startTimestampMs);
}

/**
 * Egy adott hét összes órarendi eseményének előállítása a napi generátor segítségével.
 */
export function generateWeekOccurrences(
  weekStartIso: string,
  recurringClasses: RecurringClass[],
  exceptions: ScheduleException[]
): ClassOccurrence[] {
  const occurrences = getWeekDates(weekStartIso).flatMap((dateIso) =>
    generateDayOccurrences(dateIso, recurringClasses, exceptions)
  );
  return occurrences.sort((a, b) => a.startTimestampMs - b.startTimestampMs);
}

export interface ScheduleConflict {
  type: 'coach' | 'room';
  resourceId: string;
  /** Csak dátumspecifikus ütközésnél kitöltött ISO dátum. */
  date?: string;
  firstOccurrenceId: string;
  secondOccurrenceId: string;
  message: string;
}

function timesOverlap(a: ClassOccurrence, b: ClassOccurrence): boolean {
  return (
    parseTimeToMinutes(a.startTime) < parseTimeToMinutes(b.endTime) &&
    parseTimeToMinutes(b.startTime) < parseTimeToMinutes(a.endTime)
  );
}

/** Dátumfüggetlen azonosító az ismétlődő és a dátumhoz kötött előfordulások összevetéséhez. */
function stableOccurrenceId(occurrence: ClassOccurrence): string {
  return (
    occurrence.recurringClassId ??
    occurrence.occurrenceId.replace(/^\d{4}-\d{2}-\d{2}__/, '')
  );
}

function collectOccurrenceConflicts(
  occurrences: ClassOccurrence[],
  conflicts: ScheduleConflict[],
  seen: Set<string>,
  date?: string
): void {
  const active = occurrences.filter((occ) => occ.status !== 'cancelled');

  for (let i = 0; i < active.length; i++) {
    for (let j = i + 1; j < active.length; j++) {
      const a = active[i]!;
      const b = active[j]!;
      if (!timesOverlap(a, b)) continue;

      const ids = [stableOccurrenceId(a), stableOccurrenceId(b)].sort();
      const pairKey = ids.join('|');
      const suffix = date ? ` (${date})` : '';

      if (a.coachId === b.coachId) {
        const key = `coach|${a.coachId}|${pairKey}`;
        if (!seen.has(key)) {
          seen.add(key);
          conflicts.push({
            type: 'coach',
            resourceId: a.coachId,
            date,
            firstOccurrenceId: ids[0]!,
            secondOccurrenceId: ids[1]!,
            message: `Edzői időpontütközés (${a.coachId}): ${ids[0]} és ${ids[1]}${suffix}`,
          });
        }
      }

      if (a.roomId === b.roomId) {
        const key = `room|${a.roomId}|${pairKey}`;
        if (!seen.has(key)) {
          seen.add(key);
          conflicts.push({
            type: 'room',
            resourceId: a.roomId,
            date,
            firstOccurrenceId: ids[0]!,
            secondOccurrenceId: ids[1]!,
            message: `Teremütközés (${a.roomId}): ${ids[0]} és ${ids[1]}${suffix}`,
          });
        }
      }
    }
  }
}

/**
 * Teljes edzői és termi ütközésvizsgálat:
 * - az ismétlődő heti sablonok minden napjára,
 * - valamint minden dátumspecifikus kivétel napjára, a helyettesítések,
 *   időpontmódosítások, elmaradások és különedzések alkalmazása után.
 */
export function findScheduleConflicts(
  recurringClasses: RecurringClass[],
  exceptions: ScheduleException[]
): ScheduleConflict[] {
  const conflicts: ScheduleConflict[] = [];
  const seen = new Set<string>();

  // 1. Ismétlődő heti sablonok ütközései (dátumtól függetlenül).
  for (let i = 0; i < recurringClasses.length; i++) {
    const a = recurringClasses[i]!;
    for (let j = i + 1; j < recurringClasses.length; j++) {
      const b = recurringClasses[j]!;
      if (a.dayOfWeek !== b.dayOfWeek) continue;

      const startA = parseTimeToMinutes(a.startTime);
      const endA = parseTimeToMinutes(a.endTime);
      const startB = parseTimeToMinutes(b.startTime);
      const endB = parseTimeToMinutes(b.endTime);
      if (!(startA < endB && startB < endA)) continue;

      const ids = [a.id, b.id].sort();
      if (a.coachId === b.coachId) {
        const key = `coach|${a.coachId}|${ids.join('|')}`;
        if (!seen.has(key)) {
          seen.add(key);
          conflicts.push({
            type: 'coach',
            resourceId: a.coachId,
            firstOccurrenceId: ids[0]!,
            secondOccurrenceId: ids[1]!,
            message: `Edzői időpontütközés (${a.coachId}): ${ids[0]} és ${ids[1]} (${a.dayOfWeek})`,
          });
        }
      }
      if (a.roomId === b.roomId) {
        const key = `room|${a.roomId}|${ids.join('|')}`;
        if (!seen.has(key)) {
          seen.add(key);
          conflicts.push({
            type: 'room',
            resourceId: a.roomId,
            firstOccurrenceId: ids[0]!,
            secondOccurrenceId: ids[1]!,
            message: `Teremütközés (${a.roomId}): ${ids[0]} és ${ids[1]} (${a.dayOfWeek})`,
          });
        }
      }
    }
  }

  // 2. Dátumspecifikus kivételek napjainak teljes újraszámítása.
  const exceptionDates = [...new Set(exceptions.map((exc) => exc.date))].sort();
  for (const date of exceptionDates) {
    collectOccurrenceConflicts(
      generateDayOccurrences(date, recurringClasses, exceptions),
      conflicts,
      seen,
      date
    );
  }

  return conflicts;
}

/** Következő N nap összes órájának előállítása (pl. próbaedzés-választóhoz). */
export function generateUpcomingOccurrences(
  now: Date,
  daysAhead: number,
  recurringClasses: RecurringClass[],
  exceptions: ScheduleException[]
): ClassOccurrence[] {
  const weeksNeeded = Math.ceil(daysAhead / 7) + 1;
  const all: ClassOccurrence[] = [];
  for (let w = 0; w < weeksNeeded; w++) {
    const weekStart = getWeekStartBudapest(now, w);
    all.push(...generateWeekOccurrences(weekStart, recurringClasses, exceptions));
  }
  const nowMs = now.getTime();
  const limitMs = nowMs + daysAhead * 24 * 60 * 60 * 1000;
  return all
    .filter((occ) => occ.startTimestampMs >= nowMs && occ.startTimestampMs <= limitMs)
    .sort((a, b) => a.startTimestampMs - b.startTimestampMs);
}

/** Meghatározza a következő aktív (nem elmaradó) edzést a budapesti aktuális idő alapján. */
export function getNextUpcomingClass(
  now: Date,
  occurrences: ClassOccurrence[]
): ClassOccurrence | null {
  const nowMs = now.getTime();
  const upcoming = occurrences
    .filter((occ) => occ.status !== 'cancelled' && occ.startTimestampMs > nowMs)
    .sort((a, b) => a.startTimestampMs - b.startTimestampMs);
  return upcoming[0] ?? null;
}

/** Szétválasztja a mai nap edzéseit már lezajlott és még hátralévő csoportokra. */
export function splitTodayOccurrences(
  now: Date,
  weekOccurrences: ClassOccurrence[]
): {
  todayIso: string;
  completed: ClassOccurrence[];
  upcoming: ClassOccurrence[];
  nextClass: ClassOccurrence | null;
} {
  const todayIso = formatBudapestDateIso(now);
  const nowMs = now.getTime();
  const todayList = weekOccurrences
    .filter((occ) => occ.date === todayIso)
    .sort((a, b) => a.startTimestampMs - b.startTimestampMs);

  const completed = todayList.filter((occ) => occ.startTimestampMs <= nowMs);
  const upcoming = todayList.filter((occ) => occ.startTimestampMs > nowMs);
  const nextClass = upcoming.find((occ) => occ.status !== 'cancelled') ?? null;

  return { todayIso, completed, upcoming, nextClass };
}

export interface ScheduleFilters {
  disciplineId: string;
  coachId: string;
  level: TrainingLevel | 'all';
  dayOfWeek: DayOfWeek | 'all';
  timeOfDay: TimeOfDay | 'all';
  roomId: TrainingRoomId | 'all';
  beginnerOnly: boolean;
  trialOnly: boolean;
}

export const DEFAULT_SCHEDULE_FILTERS: ScheduleFilters = {
  disciplineId: 'all',
  coachId: 'all',
  level: 'all',
  dayOfWeek: 'all',
  timeOfDay: 'all',
  roomId: 'all',
  beginnerOnly: false,
  trialOnly: false,
};

/** Alkalmazza a többtényezős szűrést az órarendi eseményekre. */
export function filterOccurrences(
  occurrences: ClassOccurrence[],
  filters: ScheduleFilters
): ClassOccurrence[] {
  return occurrences.filter((occ) => {
    if (filters.disciplineId !== 'all' && occ.disciplineId !== filters.disciplineId) {
      return false;
    }
    if (filters.coachId !== 'all' && occ.coachId !== filters.coachId) {
      return false;
    }
    if (filters.level !== 'all' && occ.level !== filters.level) {
      return false;
    }
    if (filters.dayOfWeek !== 'all' && occ.dayOfWeek !== filters.dayOfWeek) {
      return false;
    }
    if (filters.timeOfDay !== 'all' && occ.timeOfDay !== filters.timeOfDay) {
      return false;
    }
    if (filters.roomId !== 'all' && occ.roomId !== filters.roomId) {
      return false;
    }
    if (
      filters.beginnerOnly &&
      occ.level !== 'beginner' &&
      occ.level !== 'all-levels'
    ) {
      return false;
    }
    if (filters.trialOnly && (!occ.trialEligible || occ.status === 'cancelled')) {
      return false;
    }
    return true;
  });
}

/**
 * Biztonságosan beolvassa az URL-paramétereket, figyelmen kívül hagyva a hibás vagy ismeretlen értékeket.
 */
export function parseScheduleSearchParams(
  params: URLSearchParams,
  validSets: {
    disciplines: Discipline[];
    coachIds: string[];
    roomIds: TrainingRoomId[];
  },
  referenceDate: Date = new Date()
): {
  filters: ScheduleFilters;
  /** A kiválasztott hét hétfői ISO dátuma, vagy null, ha nincs érvényes hétparaméter. */
  weekStartIso: string | null;
  view: 'weekly' | 'daily';
} {
  const discParam = params.get('discipline') ?? 'all';
  const disciplineMatch = validSets.disciplines.find(
    (d) => d.id === discParam || d.slug === discParam
  );

  const coachParam = params.get('coach') ?? 'all';
  const coachId = validSets.coachIds.includes(coachParam) ? coachParam : 'all';

  const levelParam = params.get('level') ?? 'all';
  const validLevels: Array<TrainingLevel | 'all'> = [
    'all',
    'beginner',
    'all-levels',
    'intermediate',
    'advanced',
    'competition',
  ];
  const level = validLevels.includes(levelParam as TrainingLevel | 'all')
    ? (levelParam as TrainingLevel | 'all')
    : 'all';

  const dayParam = params.get('day') ?? 'all';
  const dayOfWeek = DAYS_ORDER.includes(dayParam as DayOfWeek)
    ? (dayParam as DayOfWeek)
    : 'all';

  const todParam = params.get('time') ?? 'all';
  const validTod: Array<TimeOfDay | 'all'> = [
    'all',
    'morning',
    'midday',
    'afternoon',
    'evening',
    'weekend',
  ];
  const timeOfDay = validTod.includes(todParam as TimeOfDay | 'all')
    ? (todParam as TimeOfDay | 'all')
    : 'all';

  const roomParam = params.get('room') ?? 'all';
  const roomId = validSets.roomIds.includes(roomParam as TrainingRoomId)
    ? (roomParam as TrainingRoomId)
    : 'all';

  const beginnerOnly = params.get('beginner') === '1' || params.get('beginner') === 'true';
  const trialOnly = params.get('trial') === '1' || params.get('trial') === 'true';

  // A hét paraméter abszolút ISO dátum (YYYY-MM-DD) vagy – visszafelé kompatibilisen –
  // numerikus eltolás. Az abszolút dátum stabil, megosztható linket biztosít.
  const rawWeek = params.get('week');
  let weekStartIso: string | null = null;

  if (rawWeek) {
    const isIsoDate = /^\d{4}-\d{2}-\d{2}$/.test(rawWeek);
    if (isIsoDate) {
      // Hiányos/nem létező dátumot (pl. 2026-02-31) csendben elvetünk.
      if (isValid(parseISO(rawWeek))) {
        weekStartIso = normalizeWeekStartIso(rawWeek);
      }
    } else {
      const offset = Number(rawWeek);
      if (Number.isInteger(offset) && offset >= -12 && offset <= 12) {
        weekStartIso = getWeekStartBudapest(referenceDate, offset);
      }
    }
  }

  const viewParam = params.get('view');
  const view = viewParam === 'daily' ? 'daily' : 'weekly';

  return {
    filters: {
      disciplineId: disciplineMatch ? disciplineMatch.id : 'all',
      coachId,
      level,
      dayOfWeek,
      timeOfDay,
      roomId,
      beginnerOnly,
      trialOnly,
    },
    weekStartIso,
    view,
  };
}

export interface PositionedOccurrence {
  occurrence: ClassOccurrence;
  colIndex: number;
  totalCols: number;
}

/**
 * Az egy napon belül egymással időben átfedő (párhuzamos) edzéseket oszlopokba rendezi,
 * így a heti órarendi rácsban vizuálisan nem csúsznak egymásra.
 */
export function assignParallelColumns(dayOccurrences: ClassOccurrence[]): PositionedOccurrence[] {
  const sorted = [...dayOccurrences].sort(
    (a, b) =>
      parseTimeToMinutes(a.startTime) - parseTimeToMinutes(b.startTime) ||
      parseTimeToMinutes(a.endTime) - parseTimeToMinutes(b.endTime)
  );

  // Összefüggő átfedési klaszterekbe bontjuk az eseményeket.
  const clusters: ClassOccurrence[][] = [];
  let currentCluster: ClassOccurrence[] = [];
  let clusterMaxEnd = -1;

  for (const occ of sorted) {
    const start = parseTimeToMinutes(occ.startTime);
    const end = parseTimeToMinutes(occ.endTime);
    if (currentCluster.length === 0 || start < clusterMaxEnd) {
      currentCluster.push(occ);
      clusterMaxEnd = Math.max(clusterMaxEnd, end);
    } else {
      clusters.push(currentCluster);
      currentCluster = [occ];
      clusterMaxEnd = end;
    }
  }
  if (currentCluster.length > 0) {
    clusters.push(currentCluster);
  }

  const result: PositionedOccurrence[] = [];
  for (const cluster of clusters) {
    const laneEnds: number[] = [];
    const placed: Array<{ occurrence: ClassOccurrence; colIndex: number }> = [];

    for (const occ of cluster) {
      const start = parseTimeToMinutes(occ.startTime);
      const end = parseTimeToMinutes(occ.endTime);
      let assignedLane = laneEnds.findIndex((laneEnd) => laneEnd <= start);
      if (assignedLane === -1) {
        assignedLane = laneEnds.length;
        laneEnds.push(end);
      } else {
        laneEnds[assignedLane] = end;
      }
      placed.push({ occurrence: occ, colIndex: assignedLane });
    }

    const totalCols = Math.max(1, laneEnds.length);
    for (const item of placed) {
      result.push({
        occurrence: item.occurrence,
        colIndex: item.colIndex,
        totalCols,
      });
    }
  }

  return result;
}
