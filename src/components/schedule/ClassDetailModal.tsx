import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { CalendarPlus, Check, Clock, MapPin, User, X, ArrowUpRight } from 'lucide-react';
import { getCoachById, getDisciplineById, getRoomById } from '../../content';
import { useLocale } from '../../hooks/useLocale';
import { formatDateLocalized } from '../../lib/formatters';
import { usePlannerStore } from '../../stores/plannerStore';
import type { ClassOccurrence } from '../../types';
import { LevelBadge } from '../ui/LevelBadge';

interface ClassDetailModalProps {
  occurrence: ClassOccurrence | null;
  onClose: () => void;
}

// Akadálymentes modális ablak az órarendi edzés részleteivel és közvetlen műveletekkel.
export function ClassDetailModal({ occurrence, onClose }: ClassDetailModalProps) {
  const { locale, t, localizedPath } = useLocale();
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const { selectedOccurrenceIds, toggleOccurrence } = usePlannerStore();

  useEffect(() => {
    if (!occurrence) return;
    closeBtnRef.current?.focus();
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [occurrence, onClose]);

  if (!occurrence) return null;

  const discipline = getDisciplineById(occurrence.disciplineId);
  const coach = getCoachById(occurrence.coachId);
  const originalCoach = occurrence.originalCoachId
    ? getCoachById(occurrence.originalCoachId)
    : undefined;
  const room = getRoomById(occurrence.roomId);
  const isSelected = selectedOccurrenceIds.includes(occurrence.occurrenceId);
  const isCancelled = occurrence.status === 'cancelled';

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-xs"
      onClick={onClose}
      role="presentation"
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="class-modal-title"
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-xl border border-[#303630] bg-[#171A18] text-[#F5F7F2] shadow-2xl clip-chamfer-lg"
      >
        <div className="flex items-start justify-between border-b border-[#303630] px-6 py-5">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#C6F432]">
              {discipline?.code} · {discipline?.name[locale]}
            </p>
            <h2
              id="class-modal-title"
              className="mt-1 font-display text-3xl font-extrabold uppercase tracking-tight"
            >
              {occurrence.title[locale]}
            </h2>
          </div>
          <button
            ref={closeBtnRef}
            type="button"
            onClick={onClose}
            aria-label={t('common.close')}
            className="border border-[#303630] bg-[#0B0D0C] p-2 text-[#F5F7F2] hover:border-[#C6F432] hover:text-[#C6F432] cursor-pointer"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <div className="space-y-5 p-6">
          <div className="flex flex-wrap items-center gap-2">
            <LevelBadge level={occurrence.level} />
            {occurrence.status === 'cancelled' && (
              <span className="border border-rose-500/60 bg-rose-500/20 px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider text-rose-200">
                {t('schedule.statusCancelled')}
              </span>
            )}
            {occurrence.status === 'modified' && (
              <span className="border border-amber-400/60 bg-amber-400/15 px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider text-amber-200">
                {t('schedule.statusModified')}
              </span>
            )}
            {occurrence.status === 'special' && (
              <span className="border border-[#C6F432] bg-[#C6F432] px-2.5 py-0.5 text-[11px] font-extrabold uppercase tracking-wider text-[#101210]">
                {t('schedule.statusSpecial')}
              </span>
            )}
            {occurrence.trialEligible && !isCancelled && (
              <span className="border border-[#303630] bg-[#0B0D0C] px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wider text-[#C6F432]">
                {t('common.trialEligibleBadge')}
              </span>
            )}
          </div>

          {occurrence.statusNote && (
            <div className="border-l-2 border-[#C6F432] bg-[#0B0D0C] px-4 py-3 text-xs text-[#F5F7F2]">
              {occurrence.statusNote[locale]}
            </div>
          )}

          <p className="text-sm leading-relaxed text-[#F5F7F2]/85">
            {occurrence.description[locale]}
          </p>

          <dl className="grid gap-3 border-y border-[#303630] py-4 text-sm sm:grid-cols-2">
            <div className="flex items-start gap-2.5">
              <Clock className="mt-0.5 h-4 w-4 text-[#C6F432]" aria-hidden="true" />
              <div>
                <dt className="text-[11px] uppercase tracking-wider text-[#929991]">
                  {formatDateLocalized(occurrence.date, locale)}
                </dt>
                <dd className="font-semibold">
                  {occurrence.startTime} – {occurrence.endTime} ({occurrence.durationMinutes}{' '}
                  {t('common.minutes')})
                </dd>
              </div>
            </div>

            <div className="flex items-start gap-2.5">
              <MapPin className="mt-0.5 h-4 w-4 text-[#C6F432]" aria-hidden="true" />
              <div>
                <dt className="text-[11px] uppercase tracking-wider text-[#929991]">
                  {t('schedule.roomFilter')}
                </dt>
                <dd className="font-semibold">{room?.name[locale]}</dd>
              </div>
            </div>

            <div className="flex items-start gap-2.5">
              <User className="mt-0.5 h-4 w-4 text-[#C6F432]" aria-hidden="true" />
              <div>
                <dt className="text-[11px] uppercase tracking-wider text-[#929991]">
                  {t('schedule.coachFilter')}
                </dt>
                <dd className="font-semibold">
                  {coach ? (
                    <Link
                      to={localizedPath(`coaches/${coach.slug}`)}
                      className="underline decoration-[#303630] underline-offset-4 hover:text-[#C6F432]"
                    >
                      {coach.name}
                    </Link>
                  ) : null}
                  {originalCoach && (
                    <span className="ml-2 text-xs text-[#929991] line-through">
                      {originalCoach.name}
                    </span>
                  )}
                </dd>
              </div>
            </div>

            <div>
              <dt className="text-[11px] uppercase tracking-wider text-[#929991]">
                {t('common.demoBadge')}
              </dt>
              <dd className="font-semibold">
                {t('schedule.demoCapacity', { count: occurrence.demoCapacity })}
              </dd>
            </div>
          </dl>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
            {!isCancelled && (
              <button
                type="button"
                onClick={() => toggleOccurrence(occurrence.occurrenceId)}
                className={`inline-flex items-center gap-2 border px-4 py-2.5 text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer ${
                  isSelected
                    ? 'border-[#C6F432] bg-[#C6F432]/15 text-[#C6F432]'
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
                    <CalendarPlus className="h-4 w-4" aria-hidden="true" />
                    <span>{t('schedule.addToPlanner')}</span>
                  </>
                )}
              </button>
            )}

            <div className="flex flex-wrap gap-2 ml-auto">
              {discipline && (
                <Link
                  to={localizedPath(`disciplines/${discipline.slug}`)}
                  className="border border-[#303630] px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-[#F5F7F2] hover:border-[#C6F432]"
                >
                  {discipline.name[locale]}
                </Link>
              )}
              {occurrence.trialEligible && !isCancelled && (
                <Link
                  to={`${localizedPath('trial')}?occurrence=${encodeURIComponent(
                    occurrence.occurrenceId
                  )}&discipline=${encodeURIComponent(occurrence.disciplineId)}`}
                  className="inline-flex items-center gap-1.5 bg-[#C6F432] px-4 py-2.5 text-xs font-extrabold uppercase tracking-wider text-[#101210] clip-chamfer hover:bg-[#d8ff5c]"
                >
                  <span>{t('schedule.bookThisTrial')}</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
