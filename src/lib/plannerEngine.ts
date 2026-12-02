import { formatInTimeZone } from 'date-fns-tz';
import { SITE_CONFIG, WEEKS_PER_MONTH_FACTOR } from '../config/site';
import { parseTimeToMinutes } from './scheduleEngine';
import type { ClassOccurrence, Locale, Membership } from '../types';

export interface PlanConflict {
  a: ClassOccurrence;
  b: ClassOccurrence;
}

export interface PlanSummary {
  totalSessions: number;
  totalMinutes: number;
  disciplineIds: string[];
  byDay: Record<string, number>;
  conflicts: PlanConflict[];
  compatibleMemberships: Membership[];
}

/**
 * Felismeri az időpont-ütközéseket a kiválasztott edzések között (azonos napon átfedő sávok).
 */
export function detectPlanConflicts(selected: ClassOccurrence[]): PlanConflict[] {
  const active = selected.filter((occ) => occ.status !== 'cancelled');
  const conflicts: PlanConflict[] = [];

  for (let i = 0; i < active.length; i++) {
    for (let j = i + 1; j < active.length; j++) {
      const a = active[i]!;
      const b = active[j]!;
      // Csak azonos naptári napon lehet valódi időütközés; a hét napja önmagában
      // nem elég, mert két különböző hét azonos hétköznapjai nem ütköznek.
      if (a.date !== b.date) continue;
      const aStart = parseTimeToMinutes(a.startTime);
      const aEnd = parseTimeToMinutes(a.endTime);
      const bStart = parseTimeToMinutes(b.startTime);
      const bEnd = parseTimeToMinutes(b.endTime);
      if (aStart < bEnd && bStart < aEnd) {
        conflicts.push({ a, b });
      }
    }
  }

  return conflicts;
}

/**
 * Összesíti a személyes heti edzésterv statisztikáit, és meghatározza a kompatibilis bérleteket.
 */
export function summarizePlan(
  selected: ClassOccurrence[],
  memberships: Membership[]
): PlanSummary {
  const active = selected.filter((occ) => occ.status !== 'cancelled');
  const totalSessions = active.length;
  const totalMinutes = active.reduce((sum, occ) => sum + occ.durationMinutes, 0);
  const disciplineIds = Array.from(new Set(active.map((occ) => occ.disciplineId)));

  const byDay: Record<string, number> = {};
  for (const occ of active) {
    byDay[occ.dayOfWeek] = (byDay[occ.dayOfWeek] ?? 0) + 1;
  }

  const conflicts = detectPlanConflicts(active);
  const estimatedMonthlySessions = Math.round(totalSessions * WEEKS_PER_MONTH_FACTOR);

  const compatibleMemberships = memberships.filter((m) => {
    const coversDisciplines = disciplineIds.every((id) => m.disciplineIds.includes(id));
    if (!coversDisciplines) return false;
    if (m.monthlyLimit !== null && estimatedMonthlySessions > m.monthlyLimit) {
      return false;
    }
    return true;
  });

  return {
    totalSessions,
    totalMinutes,
    disciplineIds,
    byDay,
    conflicts,
    compatibleMemberships,
  };
}

function escapeIcsText(text: string): string {
  return text
    .replace(/\\/g, '\\\\')
    .replace(/\n/g, '\\n')
    .replace(/,/g, '\\,')
    .replace(/;/g, '\\;');
}

const ICS_MAX_LINE_OCTETS = 75;
const utf8Encoder = new TextEncoder();

/**
 * RFC 5545 3.1 szerinti sortördelés: legfeljebb 75 oktett hosszú fizikai sorok,
 * a folytatósorokat egy szóköz vezeti be. A UTF-8 karaktereket nem vágjuk szét.
 */
function foldIcsLine(line: string): string {
  const parts: string[] = [];
  let current = '';
  let currentBytes = 0;

  for (const char of line) {
    const charBytes = utf8Encoder.encode(char).length;
    // A folytatósor kezdő szóköze is beleszámít a 75 oktettes korlátba.
    const limit =
      parts.length === 0 ? ICS_MAX_LINE_OCTETS : ICS_MAX_LINE_OCTETS - 1;
    if (currentBytes + charBytes > limit) {
      parts.push(current);
      current = '';
      currentBytes = 0;
    }
    current += char;
    currentBytes += charBytes;
  }

  parts.push(current);
  return parts.join('\r\n ');
}

/**
 * RFC 5545 szabványú .ics naptárfájl előállítása; minden bejegyzés egyértelműen
 * demonstrációs eseményként van megjelölve.
 */
export function generateIcsCalendar(
  selected: ClassOccurrence[],
  locale: Locale
): string {
  const nowUtc = formatInTimeZone(new Date(), 'UTC', "yyyyMMdd'T'HHmmss'Z'");
  const lines: string[] = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//APEX Combat Club//Demo Schedule Planner//EN',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
  ];

  for (const occ of selected) {
    if (occ.status === 'cancelled') continue;
    const dtStart = formatInTimeZone(
      new Date(occ.startTimestampMs),
      'UTC',
      "yyyyMMdd'T'HHmmss'Z'"
    );
    const dtEnd = formatInTimeZone(
      new Date(occ.endTimestampMs),
      'UTC',
      "yyyyMMdd'T'HHmmss'Z'"
    );
    const demoLabel =
      locale === 'hu'
        ? `[APEX DEMO] ${occ.title.hu}`
        : `[APEX DEMO] ${occ.title.en}`;
    const demoDesc =
      locale === 'hu'
        ? `Demonstrációs edzésterv esemény (${SITE_CONFIG.brandName}). Valódi helyfoglalás nem történt. ${occ.description.hu}`
        : `Demonstration training planner event (${SITE_CONFIG.brandName}). No actual reservation was created. ${occ.description.en}`;

    lines.push('BEGIN:VEVENT');
    lines.push(`UID:${occ.occurrenceId}@apex-demo.example`);
    lines.push(`DTSTAMP:${nowUtc}`);
    lines.push(`DTSTART:${dtStart}`);
    lines.push(`DTEND:${dtEnd}`);
    lines.push(`SUMMARY:${escapeIcsText(demoLabel)}`);
    lines.push(`DESCRIPTION:${escapeIcsText(demoDesc)}`);
    lines.push(`LOCATION:${escapeIcsText(`APEX Combat Club (DEMO) - ${occ.roomId}`)}`);
    lines.push('END:VEVENT');
  }

  lines.push('END:VCALENDAR');
  return `${lines.map(foldIcsLine).join('\r\n')}\r\n`;
}
