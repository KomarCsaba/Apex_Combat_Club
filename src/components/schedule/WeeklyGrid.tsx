import { Plus, Check } from 'lucide-react';
import { getCoachById, getDisciplineById, getRoomById } from '../../content';
import { useLocale } from '../../hooks/useLocale';
import { formatShortDate } from '../../lib/formatters';
import {
  assignParallelColumns,
  DAYS_ORDER,
  getWeekDates,
  parseTimeToMinutes,
} from '../../lib/scheduleEngine';
import { usePlannerStore } from '../../stores/plannerStore';
import type { ClassOccurrence } from '../../types';
import { LevelBadge } from '../ui/LevelBadge';

interface WeeklyGridProps {
  weekStartIso: string;
  todayIso: string;
  occurrences: ClassOccurrence[];
  onSelectClass: (occ: ClassOccurrence) => void;
}

const GRID_START_MINS = 6 * 60 + 30; // 06:30
const GRID_END_MINS = 22 * 60; // 22:00
const PIXELS_PER_MINUTE = 1.85;
const TOTAL_HEIGHT = (GRID_END_MINS - GRID_START_MINS) * PIXELS_PER_MINUTE;

const HOUR_MARKERS = [
  '07:00',
  '08:00',
  '09:00',
  '10:00',
  '11:00',
  '12:00',
  '13:00',
  '14:00',
  '15:00',
  '16:00',
  '17:00',
  '18:00',
  '19:00',
  '20:00',
  '21:00',
];

const CATEGORY_BORDER: Record<string, string> = {
  striking: 'border-l-[#C6F432]',
  grappling: 'border-l-sky-400',
  mixed: 'border-l-amber-400',
  conditioning: 'border-l-emerald-400',
};

/**
 * Professzionális asztali heti órarendi táblázat: napok oszlopokban, időpontok függőleges tengelyen,
 * párhuzamos edzések oszlopokra bontásával.
 */
export function WeeklyGrid({
  weekStartIso,
  todayIso,
  occurrences,
  onSelectClass,
}: WeeklyGridProps) {
  const { locale, t } = useLocale();
  const weekDates = getWeekDates(weekStartIso);
  const { selectedOccurrenceIds, toggleOccurrence } = usePlannerStore();

  return (
    <div className="border border-[#303630] bg-[#0B0D0C]">
      <div className="border-b border-[#303630] bg-[#171A18] px-4 py-2 text-[11px] text-[#929991] flex flex-wrap items-center justify-between gap-2">
        <span>{t('schedule.parallelHint')}</span>
        <div className="flex flex-wrap items-center gap-4">
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 bg-[#C6F432]" aria-hidden="true" />
            {t('disciplines.filterStriking')}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 bg-sky-400" aria-hidden="true" />
            {t('disciplines.filterGrappling')}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 bg-amber-400" aria-hidden="true" />
            {t('disciplines.filterMixed')}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 bg-emerald-400" aria-hidden="true" />
            {t('disciplines.filterConditioning')}
          </span>
        </div>
      </div>

      <div className="overflow-x-auto">
        <div className="min-w-[1060px]">
          {/* Napok fejléce */}
          <div className="grid grid-cols-[64px_repeat(7,minmax(0,1fr))] border-b border-[#303630] bg-[#171A18]">
            <div className="border-r border-[#303630] p-3 text-[10px] font-bold uppercase tracking-widest text-[#929991]">
              CET
            </div>
            {weekDates.map((dateIso, index) => {
              const dayKey = DAYS_ORDER[index]!;
              const isToday = dateIso === todayIso;
              return (
                <div
                  key={dateIso}
                  className={`border-r last:border-r-0 border-[#303630] px-3 py-3 ${
                    isToday ? 'bg-[#C6F432]/12' : ''
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span
                      className={`font-display text-lg font-extrabold uppercase tracking-tight ${
                        isToday ? 'text-[#C6F432]' : 'text-[#F5F7F2]'
                      }`}
                    >
                      {t(`days.${dayKey}`)}
                    </span>
                    {isToday && (
                      <span className="bg-[#C6F432] px-1.5 py-0.5 text-[9px] font-extrabold uppercase text-[#101210]">
                        {t('schedule.todayBadge')}
                      </span>
                    )}
                  </div>
                  <p className="text-[11px] font-medium text-[#929991]">
                    {formatShortDate(dateIso, locale)}
                  </p>
                </div>
              );
            })}
          </div>

          {/* Időrács + naposzlopok */}
          <div
            className="relative grid grid-cols-[64px_repeat(7,minmax(0,1fr))]"
            style={{ height: `${TOTAL_HEIGHT}px` }}
          >
            {/* Órajelölő vonalak */}
            <div className="relative border-r border-[#303630] bg-[#0B0D0C]">
              {HOUR_MARKERS.map((hhmm) => {
                const top = (parseTimeToMinutes(hhmm) - GRID_START_MINS) * PIXELS_PER_MINUTE;
                return (
                  <div
                    key={hhmm}
                    style={{ top: `${top}px` }}
                    className="absolute inset-x-0 -translate-y-2 px-2 text-right text-[11px] font-semibold tabular-nums text-[#929991]"
                  >
                    {hhmm}
                  </div>
                );
              })}
            </div>

            {weekDates.map((dateIso) => {
              const dayEvents = occurrences.filter((occ) => occ.date === dateIso);
              const positioned = assignParallelColumns(dayEvents);
              const isToday = dateIso === todayIso;

              return (
                <div
                  key={dateIso}
                  className={`relative border-r last:border-r-0 border-[#303630] ${
                    isToday ? 'bg-[#C6F432]/[0.03]' : ''
                  }`}
                >
                  {HOUR_MARKERS.map((hhmm) => {
                    const top =
                      (parseTimeToMinutes(hhmm) - GRID_START_MINS) * PIXELS_PER_MINUTE;
                    return (
                      <div
                        key={hhmm}
                        style={{ top: `${top}px` }}
                        className="pointer-events-none absolute inset-x-0 border-t border-[#303630]/45"
                      />
                    );
                  })}

                  {positioned.map(({ occurrence, colIndex, totalCols }) => {
                    const startMins = parseTimeToMinutes(occurrence.startTime);
                    const top = (startMins - GRID_START_MINS) * PIXELS_PER_MINUTE;
                    const height = Math.max(
                      84,
                      occurrence.durationMinutes * PIXELS_PER_MINUTE - 4
                    );
                    const widthPct = 100 / totalCols;
                    const leftPct = colIndex * widthPct;
                    const disc = getDisciplineById(occurrence.disciplineId);
                    const coach = getCoachById(occurrence.coachId);
                    const room = getRoomById(occurrence.roomId);
                    const isSelected = selectedOccurrenceIds.includes(occurrence.occurrenceId);
                    const isCancelled = occurrence.status === 'cancelled';

                    const borderAccent =
                      CATEGORY_BORDER[disc?.category ?? 'striking'] ?? 'border-l-[#C6F432]';

                    return (
                      <div
                        key={occurrence.occurrenceId}
                        style={{
                          top: `${top}px`,
                          height: `${height}px`,
                          left: `calc(${leftPct}% + 2px)`,
                          width: `calc(${widthPct}% - 4px)`,
                        }}
                        className={`absolute z-10 flex flex-col justify-between border border-[#303630] border-l-4 ${borderAccent} p-1.5 text-left transition-colors ${
                          isCancelled
                            ? 'bg-[#171A18]/60 opacity-55'
                            : isSelected
                              ? 'bg-[#1f2618] ring-1 ring-[#C6F432]'
                              : 'bg-[#171A18] hover:border-[#C6F432]/70'
                        }`}
                      >
                        <button
                          type="button"
                          onClick={() => onSelectClass(occurrence)}
                          className="flex-1 text-left focus-visible:outline-2 focus-visible:outline-[#C6F432] cursor-pointer overflow-hidden"
                        >
                          <div className="flex items-center justify-between gap-1 text-[10px] font-bold tabular-nums text-[#C6F432]">
                            <span>
                              {occurrence.startTime}–{occurrence.endTime}
                            </span>
                            <span className="text-[#929991] truncate">{room?.shortName}</span>
                          </div>
                          <p
                            className={`mt-0.5 font-display text-sm font-bold uppercase leading-tight line-clamp-2 ${
                              isCancelled ? 'line-through text-[#929991]' : 'text-[#F5F7F2]'
                            }`}
                          >
                            {occurrence.title[locale]}
                          </p>
                          <p className="mt-0.5 truncate text-[10px] text-[#929991]">
                            {coach?.name}
                          </p>
                        </button>

                        <div className="mt-1 flex items-center justify-between gap-1 overflow-hidden">
                          <div className="min-w-0 truncate">
                            {isCancelled ? (
                              <span className="text-[9px] font-bold uppercase text-rose-300">
                                {t('schedule.statusCancelled')}
                              </span>
                            ) : (
                              <LevelBadge level={occurrence.level} compact />
                            )}
                          </div>
                          {!isCancelled && (
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                toggleOccurrence(occurrence.occurrenceId);
                              }}
                              aria-label={
                                isSelected
                                  ? t('schedule.removeFromPlanner')
                                  : t('schedule.addToPlanner')
                              }
                              aria-pressed={isSelected}
                              className={`shrink-0 p-1 border transition-colors cursor-pointer ${
                                isSelected
                                  ? 'border-[#C6F432] bg-[#C6F432] text-[#101210]'
                                  : 'border-[#303630] bg-[#0B0D0C] text-[#F5F7F2] hover:border-[#C6F432]'
                              }`}
                            >
                              {isSelected ? (
                                <Check className="h-3 w-3" aria-hidden="true" />
                              ) : (
                                <Plus className="h-3 w-3" aria-hidden="true" />
                              )}
                            </button>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
