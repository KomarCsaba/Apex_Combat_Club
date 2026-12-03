import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { AlertTriangle, CalendarCheck, Download, Share2, Trash2 } from 'lucide-react';
import { MEMBERSHIPS, getDisciplineById } from '../../content';
import { useLocale } from '../../hooks/useLocale';
import { generateIcsCalendar, summarizePlan } from '../../lib/plannerEngine';
import { usePlannerStore } from '../../stores/plannerStore';
import type { ClassOccurrence } from '../../types';

interface TrainingPlannerPanelProps {
  weekOccurrences: ClassOccurrence[];
}

/**
 * Személyes heti edzéstervező panel: összesíti a kiválasztott edzéseket,
 * jelzi az ütközéseket, kompatibilis bérleteket javasol és .ics exportot biztosít.
 */
export function TrainingPlannerPanel({ weekOccurrences }: TrainingPlannerPanelProps) {
  const { locale, t, localizedPath } = useLocale();
  const [copied, setCopied] = useState(false);
  const {
    selectedOccurrenceIds,
    toggleOccurrence,
    clearPlan,
    persistenceEnabled,
    setPersistenceEnabled,
  } = usePlannerStore();

  useEffect(() => {
    usePlannerStore.getState().hydrateFromStorage();
  }, []);

  const selectedOccurrences = weekOccurrences.filter((occ) =>
    selectedOccurrenceIds.includes(occ.occurrenceId)
  );
  const summary = summarizePlan(selectedOccurrences, MEMBERSHIPS);

  const handleDownloadIcs = () => {
    const ics = generateIcsCalendar(selectedOccurrences, locale);
    const blob = new Blob([ics], { type: 'text/calendar;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `apex-combat-club-demo-plan-${locale}.ics`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const handleCopyShareLink = async () => {
    const idsParam = encodeURIComponent(selectedOccurrenceIds.join(','));
    const shareUrl = `${window.location.origin}${localizedPath('schedule')}?plan=${idsParam}`;
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(true);
    }
  };

  return (
    <section
      aria-labelledby="planner-heading"
      className="border border-[#303630] bg-[#171A18] p-6"
    >
      <div className="flex flex-col gap-4 border-b border-[#303630] pb-5 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#C6F432]">
            {t('common.demoBadge')}
          </p>
          <h2
            id="planner-heading"
            className="mt-1 font-display text-3xl font-extrabold uppercase tracking-tight"
          >
            {t('planner.title')}
          </h2>
          <p className="mt-1 max-w-2xl text-sm text-[#929991]">{t('planner.subtitle')}</p>
        </div>

        <label className="inline-flex items-center gap-2.5 border border-[#303630] bg-[#0B0D0C] px-3.5 py-2.5 text-xs font-semibold cursor-pointer">
          <input
            type="checkbox"
            checked={persistenceEnabled}
            onChange={(e) => setPersistenceEnabled(e.target.checked)}
            className="h-4 w-4 accent-[#C6F432]"
          />
          <span>{t('planner.saveLocal')}</span>
        </label>
      </div>

      {persistenceEnabled && (
        <p className="mt-3 text-xs text-[#929991]">{t('planner.savedNotice')}</p>
      )}

      {selectedOccurrences.length === 0 ? (
        <div className="mt-6 border border-dashed border-[#303630] bg-[#0B0D0C] p-6 text-sm text-[#929991]">
          {t('planner.empty')}
        </div>
      ) : (
        <div className="mt-6 space-y-6">
          {/* Összesítő KPI-k */}
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            <div className="border border-[#303630] bg-[#0B0D0C] p-4">
              <p className="text-[11px] uppercase tracking-wider text-[#929991]">
                {t('planner.selectedCount')}
              </p>
              <p className="mt-1 font-display text-3xl font-extrabold text-[#C6F432]">
                {summary.totalSessions}
              </p>
            </div>
            <div className="border border-[#303630] bg-[#0B0D0C] p-4">
              <p className="text-[11px] uppercase tracking-wider text-[#929991]">
                {t('planner.totalTime')}
              </p>
              <p className="mt-1 font-display text-3xl font-extrabold text-[#F5F7F2]">
                {summary.totalMinutes} {t('common.minutes')}
              </p>
            </div>
            <div className="border border-[#303630] bg-[#0B0D0C] p-4">
              <p className="text-[11px] uppercase tracking-wider text-[#929991]">
                {t('planner.disciplinesCovered')}
              </p>
              <p className="mt-1 text-sm font-semibold text-[#F5F7F2]">
                {summary.disciplineIds
                  .map((id) => getDisciplineById(id)?.name[locale])
                  .filter(Boolean)
                  .join(', ')}
              </p>
            </div>
            <div className="border border-[#303630] bg-[#0B0D0C] p-4">
              <p className="text-[11px] uppercase tracking-wider text-[#929991]">
                {t('planner.dayBreakdown')}
              </p>
              <p className="mt-1 text-xs text-[#F5F7F2]">
                {Object.entries(summary.byDay)
                  .map(([day, count]) => `${t(`days.${day}`).slice(0, 3)}: ${count}`)
                  .join(' · ')}
              </p>
            </div>
          </div>

          {/* Ütközésjelzés */}
          {summary.conflicts.length > 0 && (
            <div
              role="alert"
              className="border border-amber-400/60 bg-amber-500/10 p-4 text-amber-100"
            >
              <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-amber-300">
                <AlertTriangle className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{t('planner.conflictWarning')}</span>
              </div>
              <ul className="mt-2 space-y-1 text-xs">
                {summary.conflicts.map(({ a, b }) => (
                  <li key={`${a.occurrenceId}-${b.occurrenceId}`}>
                    {t('planner.conflictDetail', {
                      a: a.title[locale],
                      b: b.title[locale],
                      day: t(`days.${a.dayOfWeek}`),
                      timeA: `${a.startTime}–${a.endTime}`,
                      timeB: `${b.startTime}–${b.endTime}`,
                    })}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Kiválasztott órák listája */}
          <ul className="grid gap-2 sm:grid-cols-2">
            {selectedOccurrences.map((occ) => (
              <li
                key={occ.occurrenceId}
                className="flex items-center justify-between border border-[#303630] bg-[#0B0D0C] px-3.5 py-2.5 text-xs"
              >
                <div>
                  <span className="font-bold text-[#C6F432]">
                    {t(`days.${occ.dayOfWeek}`)} {occ.startTime}–{occ.endTime}
                  </span>
                  <p className="font-semibold text-[#F5F7F2]">{occ.title[locale]}</p>
                </div>
                <button
                  type="button"
                  onClick={() => toggleOccurrence(occ.occurrenceId)}
                  aria-label={t('schedule.removeFromPlanner')}
                  className="p-1.5 text-[#929991] hover:text-rose-300 cursor-pointer"
                >
                  <Trash2 className="h-4 w-4" aria-hidden="true" />
                </button>
              </li>
            ))}
          </ul>

          {/* Kompatibilis bérletek + műveletek */}
          <div className="flex flex-col gap-4 border-t border-[#303630] pt-4 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-wider text-[#929991]">
                {t('planner.suggestedMemberships')}
              </p>
              <div className="mt-1.5 flex flex-wrap gap-2">
                {summary.compatibleMemberships.map((m) => (
                  <Link
                    key={m.id}
                    to={localizedPath('memberships')}
                    className="inline-flex items-center gap-1 border border-[#C6F432]/40 bg-[#C6F432]/10 px-2.5 py-1 text-xs font-bold uppercase text-[#C6F432] hover:bg-[#C6F432] hover:text-[#101210]"
                  >
                    <CalendarCheck className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{m.name[locale]}</span>
                  </Link>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={handleDownloadIcs}
                className="inline-flex items-center gap-1.5 bg-[#C6F432] px-4 py-2.5 text-xs font-extrabold uppercase tracking-wider text-[#101210] clip-chamfer hover:bg-[#d8ff5c] cursor-pointer"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                <span>{t('planner.exportIcs')}</span>
              </button>
              <button
                type="button"
                onClick={handleCopyShareLink}
                className="inline-flex items-center gap-1.5 border border-[#303630] bg-[#0B0D0C] px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-[#F5F7F2] hover:border-[#C6F432] cursor-pointer"
              >
                <Share2 className="h-4 w-4" aria-hidden="true" />
                <span>{copied ? t('planner.copied') : t('planner.shareLink')}</span>
              </button>
              <button
                type="button"
                onClick={clearPlan}
                className="border border-[#303630] px-3 py-2.5 text-xs font-bold uppercase tracking-wider text-[#929991] hover:border-rose-400 hover:text-rose-300 cursor-pointer"
              >
                {t('planner.clearPlan')}
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
