import { describe, expect, it } from 'vitest';
import {
  COACHES,
  DISCIPLINES,
  RECURRING_CLASSES,
  SCHEDULE_EXCEPTIONS,
  TRAINING_ROOMS,
} from '../src/content';
import {
  assignParallelColumns,
  calculateDurationMinutes,
  DEFAULT_SCHEDULE_FILTERS,
  filterOccurrences,
  generateWeekOccurrences,
  getNextUpcomingClass,
  getWeekStartBudapest,
  parseScheduleSearchParams,
  splitTodayOccurrences,
  zonedBudapestToUtcMs,
} from '../src/lib/scheduleEngine';
import type { ScheduleException } from '../src/types';

describe('scheduleEngine', () => {
  it('generates all recurring classes for a Budapest week', () => {
    const weekStart = getWeekStartBudapest(new Date('2026-12-02T12:00:00Z'), 0);
    expect(weekStart).toBe('2026-11-30');
    const occs = generateWeekOccurrences(weekStart, RECURRING_CLASSES, []);
    expect(occs).toHaveLength(RECURRING_CLASSES.length);
  });

  it('handles winter CET (UTC+1) and summer CEST (UTC+2) DST offsets accurately', () => {
    // 2026. január 14. 18:00 CET = 17:00 UTC
    const winterMs = zonedBudapestToUtcMs('2026-01-14', '18:00');
    expect(new Date(winterMs).toISOString()).toBe('2026-01-14T17:00:00.000Z');

    // 2026. július 15. 18:00 CEST = 16:00 UTC
    const summerMs = zonedBudapestToUtcMs('2026-07-15', '18:00');
    expect(new Date(summerMs).toISOString()).toBe('2026-07-15T16:00:00.000Z');

    // 2026. március 29. (óraátállítás napja: 02:00 -> 03:00): a 10:00-s vasárnapi edzés már CEST (08:00 UTC)
    const dstSpringMs = zonedBudapestToUtcMs('2026-03-29', '10:00');
    expect(new Date(dstSpringMs).toISOString()).toBe('2026-03-29T08:00:00.000Z');
  });

  it('applies cancelled, substitute-coach, time-change, holiday, and special-class exceptions', () => {
    const weekStart = '2026-11-30'; // 2026-11-30 .. 2026-12-06
    const occs = generateWeekOccurrences(weekStart, RECURRING_CLASSES, SCHEDULE_EXCEPTIONS);

    const sub = occs.find((o) => o.occurrenceId === '2026-12-03__thu-1630-boxing');
    expect(sub?.status).toBe('modified');
    expect(sub?.coachId).toBe('bence-kardos');
    expect(sub?.originalCoachId).toBe('levente-molnar');

    const timeChanged = occs.find((o) => o.occurrenceId === '2026-12-04__fri-1630-kickboxing');
    expect(timeChanged?.status).toBe('modified');
    expect(timeChanged?.startTime).toBe('16:15');
    expect(timeChanged?.endTime).toBe('17:15');
    expect(timeChanged?.durationMinutes).toBe(60);

    const cancelled = occs.find((o) => o.occurrenceId === '2026-12-04__fri-1200-boxing');
    expect(cancelled?.status).toBe('cancelled');
    expect(cancelled?.trialEligible).toBe(false);

    const special = occs.find((o) => o.occurrenceId === '2026-12-05__special-dec-05-workshop');
    expect(special?.status).toBe('special');
    expect(special?.durationMinutes).toBe(75);

    // Ünnepnapi teszt (2026-12-25)
    const holidayWeek = generateWeekOccurrences('2026-12-21', RECURRING_CLASSES, SCHEDULE_EXCEPTIONS);
    const dec25 = holidayWeek.filter((o) => o.date === '2026-12-25');
    expect(dec25.length).toBeGreaterThan(0);
    expect(dec25.every((o) => o.status === 'cancelled')).toBe(true);
  });

  it('determines next upcoming class and splits completed vs upcoming today in Budapest time', () => {
    // 2026-12-02 (szerda) 18:00 CET = 17:00 UTC
    const now = new Date('2026-12-02T17:00:00.000Z');
    const occs = generateWeekOccurrences('2026-11-30', RECURRING_CLASSES, SCHEDULE_EXCEPTIONS);
    const { todayIso, completed, upcoming, nextClass } = splitTodayOccurrences(now, occs);

    expect(todayIso).toBe('2026-12-02');
    expect(completed.some((o) => o.startTime === '17:30')).toBe(true);
    expect(upcoming.every((o) => o.startTimestampMs > now.getTime())).toBe(true);
    expect(nextClass?.startTime).toBe('19:00');

    // Ha az utolsó előtti óra elmaradna, a getNextUpcomingClass átugorja
    const customExceptions: ScheduleException[] = [
      {
        id: 'cancel-1900-a',
        date: '2026-12-02',
        type: 'cancelled',
        recurringClassId: 'wed-1900-boxing',
        reason: { hu: 'Teszt', en: 'Test' },
      },
      {
        id: 'cancel-1900-b',
        date: '2026-12-02',
        type: 'cancelled',
        recurringClassId: 'wed-1900-wrestling',
        reason: { hu: 'Teszt', en: 'Test' },
      },
    ];
    const occsWithCancel = generateWeekOccurrences('2026-11-30', RECURRING_CLASSES, customExceptions);
    const next = getNextUpcomingClass(now, occsWithCancel);
    expect(next?.startTime).toBe('20:15');
  });

  it('assigns non-overlapping columns to parallel classes', () => {
    const occs = generateWeekOccurrences('2026-11-30', RECURRING_CLASSES, []);
    const monday = occs.filter((o) => o.dayOfWeek === 'monday');
    const positioned = assignParallelColumns(monday);

    const boxing1730 = positioned.find((p) => p.occurrence.recurringClassId === 'mon-1730-boxing');
    const wrestling1730 = positioned.find((p) => p.occurrence.recurringClassId === 'mon-1730-wrestling');
    expect(boxing1730?.totalCols).toBe(2);
    expect(wrestling1730?.totalCols).toBe(2);
    expect(boxing1730?.colIndex).not.toBe(wrestling1730?.colIndex);
  });

  it('filters occurrences and safely ignores invalid URL parameters', () => {
    const occs = generateWeekOccurrences('2026-11-30', RECURRING_CLASSES, SCHEDULE_EXCEPTIONS);
    const filtered = filterOccurrences(occs, {
      ...DEFAULT_SCHEDULE_FILTERS,
      disciplineId: 'muay-thai',
      beginnerOnly: true,
    });
    expect(filtered.length).toBeGreaterThan(0);
    expect(filtered.every((o) => o.disciplineId === 'muay-thai' && (o.level === 'beginner' || o.level === 'all-levels'))).toBe(true);

    const parsed = parseScheduleSearchParams(
      new URLSearchParams('discipline=invalid-xyz&coach=nobody&week=999&level=godmode&view=daily'),
      {
        disciplines: DISCIPLINES,
        coachIds: COACHES.map((c) => c.id),
        roomIds: TRAINING_ROOMS.map((r) => r.id),
      }
    );
    expect(parsed.filters.disciplineId).toBe('all');
    expect(parsed.filters.coachId).toBe('all');
    expect(parsed.filters.level).toBe('all');
    expect(parsed.weekOffset).toBe(0);
    expect(parsed.view).toBe('daily');
  });

  it('calculates positive durations and rejects inverted times', () => {
    expect(calculateDurationMinutes('17:30', '18:45')).toBe(75);
    expect(() => calculateDurationMinutes('19:00', '18:00')).toThrow();
  });
});
