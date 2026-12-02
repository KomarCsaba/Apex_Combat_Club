import { describe, expect, it } from 'vitest';
import { MEMBERSHIPS, RECURRING_CLASSES, SCHEDULE_EXCEPTIONS } from '../src/content';
import {
  detectPlanConflicts,
  generateIcsCalendar,
  summarizePlan,
} from '../src/lib/plannerEngine';
import { generateWeekOccurrences } from '../src/lib/scheduleEngine';

describe('plannerEngine', () => {
  it('detects overlapping classes in the personal plan', () => {
    const occs = generateWeekOccurrences('2026-11-30', RECURRING_CLASSES, SCHEDULE_EXCEPTIONS);
    const monA = occs.find((o) => o.occurrenceId === '2026-11-30__mon-1730-boxing')!;
    const monB = occs.find((o) => o.occurrenceId === '2026-11-30__mon-1730-wrestling')!;
    const tue = occs.find((o) => o.occurrenceId === '2026-12-01__tue-0700-muaythai')!;

    const conflicts = detectPlanConflicts([monA, monB, tue]);
    expect(conflicts).toHaveLength(1);
    expect(conflicts[0]?.a.occurrenceId).toBe(monA.occurrenceId);
    expect(conflicts[0]?.b.occurrenceId).toBe(monB.occurrenceId);
  });

  it('summarizes total minutes, disciplines, compatible memberships, and exports .ics demo events', () => {
    const occs = generateWeekOccurrences('2026-11-30', RECURRING_CLASSES, []);
    const box = occs.find((o) => o.recurringClassId === 'mon-1730-boxing')!;
    const mt = occs.find((o) => o.recurringClassId === 'tue-0700-muaythai')!;

    const summary = summarizePlan([box, mt], MEMBERSHIPS);
    expect(summary.totalSessions).toBe(2);
    expect(summary.totalMinutes).toBe(120);
    expect(summary.disciplineIds).toEqual(['boxing', 'muay-thai']);
    expect(summary.compatibleMemberships.some((m) => m.id === 'striking')).toBe(true);
    expect(summary.compatibleMemberships.some((m) => m.id === 'grappling')).toBe(false);

    const ics = generateIcsCalendar([box, mt], 'hu');
    expect(ics).toContain('BEGIN:VCALENDAR');
    expect(ics).toContain('[APEX DEMO]');
    expect(ics).toContain('Demonstrációs edzésterv esemény');
    expect(ics).toContain('END:VCALENDAR');
  });
});
