import { Check, Clock, MapPin, Plus, User } from 'lucide-react';
import { getCoachById, getDisciplineById, getRoomById } from '../../content';
import { useLocale } from '../../hooks/useLocale';
import { formatDateLocalized, formatShortDate } from '../../lib/formatters';
import { DAYS_ORDER, getWeekDates } from '../../lib/scheduleEngine';
import { usePlannerStore } from '../../stores/plannerStore';
import type { ClassOccurrence, DayOfWeek } from '../../types';
import { LevelBadge } from '../ui/LevelBadge';

interface DailyListProps {
  weekStartIso: string;
  todayIso: string;
  selectedDay: DayOfWeek;
  onSelectDay: (day: DayOfWeek) => void;
  occurrences: ClassOccurrence[];
  onSelectClass: (occ: ClassOccurrence) => void;
}

/**
 * Mobilbarát és akadálymentes napi órarendlistanézet időrendi sorrendben.
 */
export function DailyList({
  weekStartIso,
  todayIso,
  selectedDay,
  onSelectDay,
  occurrences,
  onSelectClass,
}: DailyListProps) {
  const { locale, t } = useLocale();
  const weekDates = getWeekDates(weekStartIso);
  const { selectedOccurrenceIds, toggleOccurrence } = usePlannerStore();

  const dayIndex = DAYS_ORDER.indexOf(selectedDay);
  const activeDateIso = weekDates[dayIndex >= 0 ? dayIndex : 0]!;
  const dayEvents = occurrences
    .filter((occ) => occ.date === activeDateIso)
    .sort((a, b) => a.startTimestampMs - b.startTimestampMs);

  return (
    <div className="space-y-4">
      {/* Napválasztó fülek */}
      <div
        role="tablist"
        aria-label={t('schedule.dayFilter')}
        className="grid grid-cols-4 gap-1.5 sm:grid-cols-7"
      >
        {weekDates.map((dateIso, i) => {
          const dayKey = DAYS_ORDER[i]!;
          const active = dayKey === selectedDay;
          const isToday = dateIso === todayIso;
          const count = occurrences.filter((occ) => occ.date === dateIso).length;

          return (
            <button
              key={dateIso}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => onSelectDay(dayKey)}
              className={`border px-2.5 py-2.5 text-left transition-colors cursor-pointer ${
                active
                  ? 'border-[#C6F432] bg-[#C6F432] text-[#101210]'
                  : 'border-[#303630] bg-[#171A18] text-[#F5F7F2] hover:border-[#C6F432]/60'
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="font-display text-base font-extrabold uppercase">
                  {t(`days.${dayKey}`).slice(0, 3)}
                </span>
                {isToday && (
                  <span
                    className={`px-1 text-[9px] font-extrabold uppercase ${
                      active ? 'bg-[#101210] text-[#C6F432]' : 'bg-[#C6F432] text-[#101210]'
                    }`}
                  >
                    {t('schedule.todayBadge')}
                  </span>
                )}
              </div>
              <div
                className={`text-[11px] ${
                  active ? 'text-[#101210]/80 font-semibold' : 'text-[#929991]'
                }`}
              >
                {formatShortDate(dateIso, locale)} · {count}
              </div>
            </button>
          );
        })}
      </div>

      <div className="flex items-center justify-between border-b border-[#303630] pb-2">
        <h3 className="font-display text-2xl font-extrabold uppercase">
          {formatDateLocalized(activeDateIso, locale)}
        </h3>
        <span className="text-xs font-semibold text-[#929991]">
          {t('schedule.showingCount', { count: dayEvents.length })}
        </span>
      </div>

      {dayEvents.length === 0 ? (
        <div className="border border-[#303630] bg-[#171A18] p-8 text-center text-sm text-[#929991]">
          {t('schedule.emptyBody')}
        </div>
      ) : (
        <ul className="space-y-3">
          {dayEvents.map((occ) => {
            const disc = getDisciplineById(occ.disciplineId);
            const coach = getCoachById(occ.coachId);
            const room = getRoomById(occ.roomId);
            const isSelected = selectedOccurrenceIds.includes(occ.occurrenceId);
            const isCancelled = occ.status === 'cancelled';

            return (
              <li
                key={occ.occurrenceId}
                className={`border border-[#303630] bg-[#171A18] p-4 transition-colors ${
                  isCancelled ? 'opacity-60' : 'hover:border-[#C6F432]/70'
                }`}
              >
                <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                  <button
                    type="button"
                    onClick={() => onSelectClass(occ)}
                    className="flex-1 text-left cursor-pointer"
                  >
                    <div className="flex flex-wrap items-center gap-2 text-xs">
                      <span className="inline-flex items-center gap-1 font-bold tabular-nums text-[#C6F432]">
                        <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                        {occ.startTime} – {occ.endTime} ({occ.durationMinutes} {t('common.minutes')})
                      </span>
                      <span className="text-[#929991]">· {disc?.name[locale]}</span>
                      {occ.status === 'cancelled' && (
                        <span className="bg-rose-500/20 px-2 py-0.5 text-[10px] font-bold uppercase text-rose-200">
                          {t('schedule.statusCancelled')}
                        </span>
                      )}
                      {occ.status === 'modified' && (
                        <span className="bg-amber-400/20 px-2 py-0.5 text-[10px] font-bold uppercase text-amber-200">
                          {t('schedule.statusModified')}
                        </span>
                      )}
                      {occ.status === 'special' && (
                        <span className="bg-[#C6F432] px-2 py-0.5 text-[10px] font-extrabold uppercase text-[#101210]">
                          {t('schedule.statusSpecial')}
                        </span>
                      )}
                    </div>

                    <h4
                      className={`mt-1.5 font-display text-2xl font-extrabold uppercase ${
                        isCancelled ? 'line-through text-[#929991]' : 'text-[#F5F7F2]'
                      }`}
                    >
                      {occ.title[locale]}
                    </h4>

                    <div className="mt-2 flex flex-wrap items-center gap-4 text-xs text-[#929991]">
                      <span className="inline-flex items-center gap-1">
                        <User className="h-3.5 w-3.5 text-[#C6F432]" aria-hidden="true" />
                        {coach?.name}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <MapPin className="h-3.5 w-3.5 text-[#C6F432]" aria-hidden="true" />
                        {room?.name[locale]}
                      </span>
                      <LevelBadge level={occ.level} />
                    </div>
                  </button>

                  {!isCancelled && (
                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        type="button"
                        onClick={() => toggleOccurrence(occ.occurrenceId)}
                        aria-pressed={isSelected}
                        className={`inline-flex min-h-[42px] items-center gap-1.5 border px-3.5 py-2 text-xs font-bold uppercase tracking-wider cursor-pointer ${
                          isSelected
                            ? 'border-[#C6F432] bg-[#C6F432] text-[#101210]'
                            : 'border-[#303630] bg-[#0B0D0C] text-[#F5F7F2] hover:border-[#C6F432]'
                        }`}
                      >
                        {isSelected ? (
                          <>
                            <Check className="h-4 w-4" aria-hidden="true" />
                            <span>{t('schedule.inPlanner')}</span>
                          </>
                        ) : (
                          <>
                            <Plus className="h-4 w-4" aria-hidden="true" />
                            <span>{t('schedule.addToPlanner')}</span>
                          </>
                        )}
                      </button>
                    </div>
                  )}
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
