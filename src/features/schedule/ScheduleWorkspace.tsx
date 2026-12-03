import { useEffect, useMemo, useRef, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  Calendar,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  Filter,
  List,
} from 'lucide-react';
import {
  COACHES,
  DISCIPLINES,
  RECURRING_CLASSES,
  SCHEDULE_EXCEPTIONS,
  TRAINING_ROOMS,
} from '../../content';
import { ClassDetailModal } from '../../components/schedule/ClassDetailModal';
import { DailyList } from '../../components/schedule/DailyList';
import { WeeklyGrid } from '../../components/schedule/WeeklyGrid';
import { useLocale } from '../../hooks/useLocale';
import { useNowBudapest } from '../../hooks/useNowBudapest';
import { formatShortDate } from '../../lib/formatters';
import {
  DAYS_ORDER,
  DEFAULT_SCHEDULE_FILTERS,
  filterOccurrences,
  formatBudapestDateIso,
  generateWeekOccurrences,
  getBudapestDayOfWeek,
  getWeekDates,
  getWeekStartBudapest,
  parseScheduleSearchParams,
  shiftWeekStartIso,
  type ScheduleFilters,
} from '../../lib/scheduleEngine';
import { usePlannerStore } from '../../stores/plannerStore';
import type { ClassOccurrence, DayOfWeek, TimeOfDay, TrainingLevel, TrainingRoomId } from '../../types';
import { TrainingPlannerPanel } from '../training-planner/TrainingPlannerPanel';

/**
 * A teljes interaktív edzésórarend modul: URL-paraméter szinkronizációval,
 * hetek közötti navigációval, 8 szűrővel, mobilos alapértelmezett napi listanézettel
 * és beépített edzéstervezővel.
 */
export function ScheduleWorkspace() {
  const { locale, t } = useLocale();
  const now = useNowBudapest();
  const todayIso = formatBudapestDateIso(now);
  const todayDay = getBudapestDayOfWeek(todayIso);
  const [searchParams, setSearchParams] = useSearchParams();
  const { setSelectedOccurrences } = usePlannerStore();

  const validSets = useMemo(
    () => ({
      disciplines: DISCIPLINES,
      coachIds: COACHES.map((c) => c.id),
      roomIds: TRAINING_ROOMS.map((r) => r.id),
    }),
    []
  );

  // A szerver az URL-paraméterek nélkül, alapértelmezett weekly nézettel
  // prerenderel, ezért az első kliensrender is csak az alapértelmezett állapotot
  // mutathatja; a paramétereket és a mobil nézetet hydration után alkalmazzuk.
  const [filters, setFilters] = useState<ScheduleFilters>({ ...DEFAULT_SCHEDULE_FILTERS });
  const [weekStartIso, setWeekStartIso] = useState<string>(() =>
    getWeekStartBudapest(now, 0)
  );
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [view, setView] = useState<'weekly' | 'daily'>('weekly');
  const [selectedDay, setSelectedDay] = useState<DayOfWeek>(todayDay);
  const [urlParamsApplied, setUrlParamsApplied] = useState(false);
  const didInitFromUrl = useRef(false);
  const [activeOccurrence, setActiveOccurrence] = useState<ClassOccurrence | null>(null);

  useEffect(() => {
    if (didInitFromUrl.current) return;
    const frame = window.requestAnimationFrame(() => {
      didInitFromUrl.current = true;
      if (searchParams.size > 0) {
        const parsed = parseScheduleSearchParams(searchParams, validSets, now);
        setFilters(parsed.filters);
        setWeekStartIso(parsed.weekStartIso ?? getWeekStartBudapest(now, 0));
        setView(parsed.view);
        setSelectedDay(
          parsed.filters.dayOfWeek !== 'all' ? parsed.filters.dayOfWeek : todayDay
        );
      } else if (window.innerWidth < 768) {
        setView('daily');
      }
      setUrlParamsApplied(true);
    });
    return () => window.cancelAnimationFrame(frame);
  }, [searchParams, validSets, now, todayDay]);

  // Megosztható edzésterv ?plan=id1,id2 paraméter betöltése ha jelen van.
  useEffect(() => {
    const planParam = searchParams.get('plan');
    if (planParam) {
      const ids = planParam
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean);
      if (ids.length > 0) {
        setSelectedOccurrences(ids);
      }
    }
  }, [searchParams, setSelectedOccurrences]);

  // URL paraméterek frissítése a szűrések és a hétváltás alapján. Az első
  // kiírást csak az URL-paraméterek alkalmazása után végezzük, különben a
  // megosztott link paraméterei elvesznének.
  useEffect(() => {
    if (!urlParamsApplied) return;
    const next = new URLSearchParams();
    if (filters.disciplineId !== 'all') next.set('discipline', filters.disciplineId);
    if (filters.coachId !== 'all') next.set('coach', filters.coachId);
    if (filters.level !== 'all') next.set('level', filters.level);
    if (filters.dayOfWeek !== 'all') next.set('day', filters.dayOfWeek);
    if (filters.timeOfDay !== 'all') next.set('time', filters.timeOfDay);
    if (filters.roomId !== 'all') next.set('room', filters.roomId);
    if (filters.beginnerOnly) next.set('beginner', '1');
    if (filters.trialOnly) next.set('trial', '1');
    // Abszolút hétazonosító kerül a linkbe, így a megosztott URL mindenkinél
    // ugyanazt a naptári hetet nyitja meg.
    next.set('week', weekStartIso);
    if (view === 'daily') next.set('view', 'daily');

    setSearchParams(next, { replace: true });
  }, [filters, weekStartIso, view, urlParamsApplied, setSearchParams]);

  const currentWeekStartIso = useMemo(() => getWeekStartBudapest(now, 0), [now]);
  const weekDates = useMemo(() => getWeekDates(weekStartIso), [weekStartIso]);
  const weekOccurrences = useMemo(
    () => generateWeekOccurrences(weekStartIso, RECURRING_CLASSES, SCHEDULE_EXCEPTIONS),
    [weekStartIso]
  );
  const filteredOccurrences = useMemo(
    () => filterOccurrences(weekOccurrences, filters),
    [weekOccurrences, filters]
  );

  const hasActiveFilters =
    filters.disciplineId !== 'all' ||
    filters.coachId !== 'all' ||
    filters.level !== 'all' ||
    filters.dayOfWeek !== 'all' ||
    filters.timeOfDay !== 'all' ||
    filters.roomId !== 'all' ||
    filters.beginnerOnly ||
    filters.trialOnly;

  const resetFilters = () => {
    setFilters(DEFAULT_SCHEDULE_FILTERS);
  };

  return (
    <div className="space-y-8">
      {/* Vezérlősáv: hét navigáció + nézetváltó */}
      <div className="flex flex-col gap-4 border border-[#303630] bg-[#171A18] p-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setWeekStartIso((w) => shiftWeekStartIso(w, -1))}
            aria-label={t('schedule.prevWeek')}
            className="inline-flex items-center gap-1 border border-[#303630] bg-[#0B0D0C] px-3 py-2 text-xs font-bold uppercase tracking-wider text-[#F5F7F2] hover:border-[#C6F432] cursor-pointer"
          >
            <ChevronLeft className="h-4 w-4" aria-hidden="true" />
            <span className="hidden sm:inline">{t('schedule.prevWeek')}</span>
          </button>

          <button
            type="button"
            onClick={() => setWeekStartIso(currentWeekStartIso)}
            className={`border px-3.5 py-2 text-xs font-bold uppercase tracking-wider cursor-pointer ${
              weekStartIso === currentWeekStartIso
                ? 'border-[#C6F432] bg-[#C6F432] text-[#101210]'
                : 'border-[#303630] bg-[#0B0D0C] text-[#F5F7F2] hover:border-[#C6F432]'
            }`}
          >
            {t('schedule.currentWeek')}
          </button>

          <button
            type="button"
            onClick={() => setWeekStartIso((w) => shiftWeekStartIso(w, 1))}
            aria-label={t('schedule.nextWeek')}
            className="inline-flex items-center gap-1 border border-[#303630] bg-[#0B0D0C] px-3 py-2 text-xs font-bold uppercase tracking-wider text-[#F5F7F2] hover:border-[#C6F432] cursor-pointer"
          >
            <span className="hidden sm:inline">{t('schedule.nextWeek')}</span>
            <ChevronRight className="h-4 w-4" aria-hidden="true" />
          </button>

          <span className="ml-2 text-xs font-semibold text-[#929991]" data-testid="week-range-label">
            {formatShortDate(weekDates[0]!, locale)} – {formatShortDate(weekDates[6]!, locale)}
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <span className="text-xs font-semibold text-[#C6F432]" data-testid="schedule-count">
            {t('schedule.showingCount', { count: filteredOccurrences.length })}
          </span>

          <div
            role="group"
            aria-label="Schedule view"
            className="inline-flex border border-[#303630] bg-[#0B0D0C]"
          >
            <button
              type="button"
              onClick={() => setView('weekly')}
              aria-pressed={view === 'weekly'}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-bold uppercase tracking-wider cursor-pointer ${
                view === 'weekly'
                  ? 'bg-[#C6F432] text-[#101210]'
                  : 'text-[#F5F7F2] hover:text-[#C6F432]'
              }`}
            >
              <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{t('schedule.weeklyView')}</span>
            </button>
            <button
              type="button"
              onClick={() => setView('daily')}
              aria-pressed={view === 'daily'}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-bold uppercase tracking-wider cursor-pointer ${
                view === 'daily'
                  ? 'bg-[#C6F432] text-[#101210]'
                  : 'text-[#F5F7F2] hover:text-[#C6F432]'
              }`}
            >
              <List className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{t('schedule.dailyView')}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Szűrőpanel */}
      <div className="border border-[#303630] bg-[#171A18] p-4 space-y-4">
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#C6F432]">
            <Filter className="h-4 w-4" aria-hidden="true" />
            <span>{t('schedule.filtersTitle')}</span>
          </div>
          <div className="flex items-center gap-3">
            {hasActiveFilters && (
              <button
                type="button"
                onClick={resetFilters}
                className="text-xs font-bold uppercase tracking-wider text-[#C6F432] underline underline-offset-4 hover:text-white cursor-pointer"
              >
                {t('common.resetFilters')}
              </button>
            )}
            <button
              type="button"
              onClick={() => setFiltersOpen((open) => !open)}
              aria-expanded={filtersOpen}
              aria-controls="schedule-filter-panel"
              className="inline-flex items-center gap-1.5 border border-[#303630] bg-[#0B0D0C] px-3 py-2 text-xs font-bold uppercase tracking-wider text-[#F5F7F2] hover:border-[#C6F432] lg:hidden cursor-pointer"
            >
              <span>{filtersOpen ? t('schedule.hideFilters') : t('schedule.showFilters')}</span>
              {filtersOpen ? (
                <ChevronUp className="h-4 w-4" aria-hidden="true" />
              ) : (
                <ChevronDown className="h-4 w-4" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        <div
          id="schedule-filter-panel"
          className={`${filtersOpen ? 'block' : 'hidden'} space-y-4 lg:block`}
        >
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-6">
          <div>
            <label
              htmlFor="filter-discipline"
              className="mb-1 block text-[11px] font-semibold uppercase tracking-wider text-[#929991]"
            >
              {t('schedule.disciplineFilter')}
            </label>
            <select
              id="filter-discipline"
              value={filters.disciplineId}
              onChange={(e) =>
                setFilters((f) => ({ ...f, disciplineId: e.target.value }))
              }
              className="w-full border border-[#303630] bg-[#0B0D0C] px-3 py-2 text-xs text-[#F5F7F2]"
            >
              <option value="all">{t('schedule.allOption')}</option>
              {DISCIPLINES.map((d) => (
                <option key={d.id} value={d.id}>
                  {d.name[locale]}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label
              htmlFor="filter-coach"
              className="mb-1 block text-[11px] font-semibold uppercase tracking-wider text-[#929991]"
            >
              {t('schedule.coachFilter')}
            </label>
            <select
              id="filter-coach"
              value={filters.coachId}
              onChange={(e) => setFilters((f) => ({ ...f, coachId: e.target.value }))}
              className="w-full border border-[#303630] bg-[#0B0D0C] px-3 py-2 text-xs text-[#F5F7F2]"
            >
              <option value="all">{t('schedule.allOption')}</option>
              {COACHES.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label
              htmlFor="filter-level"
              className="mb-1 block text-[11px] font-semibold uppercase tracking-wider text-[#929991]"
            >
              {t('schedule.levelFilter')}
            </label>
            <select
              id="filter-level"
              value={filters.level}
              onChange={(e) =>
                setFilters((f) => ({ ...f, level: e.target.value as TrainingLevel | 'all' }))
              }
              className="w-full border border-[#303630] bg-[#0B0D0C] px-3 py-2 text-xs text-[#F5F7F2]"
            >
              <option value="all">{t('schedule.allOption')}</option>
              {(['beginner', 'all-levels', 'intermediate', 'advanced', 'competition'] as const).map(
                (lvl) => (
                  <option key={lvl} value={lvl}>
                    {t(`levels.${lvl}`)}
                  </option>
                )
              )}
            </select>
          </div>

          <div>
            <label
              htmlFor="filter-day"
              className="mb-1 block text-[11px] font-semibold uppercase tracking-wider text-[#929991]"
            >
              {t('schedule.dayFilter')}
            </label>
            <select
              id="filter-day"
              value={filters.dayOfWeek}
              onChange={(e) => {
                const val = e.target.value as DayOfWeek | 'all';
                setFilters((f) => ({ ...f, dayOfWeek: val }));
                if (val !== 'all') setSelectedDay(val);
              }}
              className="w-full border border-[#303630] bg-[#0B0D0C] px-3 py-2 text-xs text-[#F5F7F2]"
            >
              <option value="all">{t('schedule.allOption')}</option>
              {DAYS_ORDER.map((day) => (
                <option key={day} value={day}>
                  {t(`days.${day}`)}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label
              htmlFor="filter-time"
              className="mb-1 block text-[11px] font-semibold uppercase tracking-wider text-[#929991]"
            >
              {t('schedule.timeOfDayFilter')}
            </label>
            <select
              id="filter-time"
              value={filters.timeOfDay}
              onChange={(e) =>
                setFilters((f) => ({ ...f, timeOfDay: e.target.value as TimeOfDay | 'all' }))
              }
              className="w-full border border-[#303630] bg-[#0B0D0C] px-3 py-2 text-xs text-[#F5F7F2]"
            >
              <option value="all">{t('timeOfDay.all')}</option>
              {(['morning', 'midday', 'afternoon', 'evening', 'weekend'] as const).map((tod) => (
                <option key={tod} value={tod}>
                  {t(`timeOfDay.${tod}`)}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label
              htmlFor="filter-room"
              className="mb-1 block text-[11px] font-semibold uppercase tracking-wider text-[#929991]"
            >
              {t('schedule.roomFilter')}
            </label>
            <select
              id="filter-room"
              value={filters.roomId}
              onChange={(e) =>
                setFilters((f) => ({ ...f, roomId: e.target.value as TrainingRoomId | 'all' }))
              }
              className="w-full border border-[#303630] bg-[#0B0D0C] px-3 py-2 text-xs text-[#F5F7F2]"
            >
              <option value="all">{t('schedule.allOption')}</option>
              {TRAINING_ROOMS.map((r) => (
                <option key={r.id} value={r.id}>
                  {r.name[locale]}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="flex flex-wrap gap-4 pt-1">
          <label className="inline-flex items-center gap-2 text-xs font-semibold cursor-pointer">
            <input
              type="checkbox"
              checked={filters.beginnerOnly}
              onChange={(e) =>
                setFilters((f) => ({ ...f, beginnerOnly: e.target.checked }))
              }
              className="h-4 w-4 accent-[#C6F432]"
            />
            <span>{t('schedule.beginnerOnly')}</span>
          </label>
          <label className="inline-flex items-center gap-2 text-xs font-semibold cursor-pointer">
            <input
              type="checkbox"
              checked={filters.trialOnly}
              onChange={(e) => setFilters((f) => ({ ...f, trialOnly: e.target.checked }))}
              className="h-4 w-4 accent-[#C6F432]"
            />
            <span>{t('schedule.trialOnly')}</span>
          </label>
        </div>
        </div>
      </div>

      {/* Üres állapot vagy kiválasztott nézet */}
      {filteredOccurrences.length === 0 ? (
        <div
          data-testid="schedule-empty-state"
          className="border border-[#303630] bg-[#171A18] p-10 text-center space-y-4"
        >
          <h3 className="font-display text-3xl font-extrabold uppercase">
            {t('schedule.emptyTitle')}
          </h3>
          <p className="text-sm text-[#929991]">{t('schedule.emptyBody')}</p>
          <button
            type="button"
            onClick={resetFilters}
            className="bg-[#C6F432] px-5 py-2.5 text-xs font-extrabold uppercase tracking-wider text-[#101210] clip-chamfer cursor-pointer"
          >
            {t('common.resetFilters')}
          </button>
        </div>
      ) : view === 'weekly' ? (
        <WeeklyGrid
          weekStartIso={weekStartIso}
          todayIso={todayIso}
          occurrences={filteredOccurrences}
          onSelectClass={setActiveOccurrence}
        />
      ) : (
        <DailyList
          weekStartIso={weekStartIso}
          todayIso={todayIso}
          selectedDay={selectedDay}
          onSelectDay={setSelectedDay}
          occurrences={filteredOccurrences}
          onSelectClass={setActiveOccurrence}
        />
      )}

      {/* Személyes heti edzéstervező */}
      <TrainingPlannerPanel weekOccurrences={weekOccurrences} />

      {/* Részletes edzés modális ablak */}
      <ClassDetailModal
        occurrence={activeOccurrence}
        onClose={() => setActiveOccurrence(null)}
      />
    </div>
  );
}
