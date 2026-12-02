import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Search, X } from 'lucide-react';
import { COACHES, DISCIPLINES, getDisciplineById } from '../../content';
import { DiagonalFrame } from '../../components/animations/AthleticMotion';
import { LevelBadge } from '../../components/ui/LevelBadge';
import { ResponsiveImage } from '../../components/ui/ResponsiveImage';
import { useLocale } from '../../hooks/useLocale';
import type { SpokenLanguage, TrainingLevel } from '../../types';

// Szűrhető, sportmagazin-stílusú edzői katalógus.
export function CoachExplorer() {
  const { locale, t, localizedPath } = useLocale();
  const [query, setQuery] = useState('');
  const [disciplineId, setDisciplineId] = useState<string>('all');
  const [level, setLevel] = useState<TrainingLevel | 'all'>('all');
  const [language, setLanguage] = useState<SpokenLanguage | 'all'>('all');
  const [ptOnly, setPtOnly] = useState(false);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return COACHES.filter((coach) => {
      if (q) {
        const hay = [
          coach.name,
          coach.role[locale],
          coach.shortBio[locale],
          ...coach.competencies[locale],
        ]
          .join(' ')
          .toLowerCase();
        if (!hay.includes(q)) return false;
      }
      if (disciplineId !== 'all' && !coach.disciplineIds.includes(disciplineId)) {
        return false;
      }
      if (level !== 'all' && !coach.levelsTaught.includes(level)) {
        return false;
      }
      if (language !== 'all' && !coach.languages.includes(language)) {
        return false;
      }
      if (ptOnly && !coach.offersPersonalTraining) {
        return false;
      }
      return true;
    });
  }, [query, disciplineId, level, language, ptOnly, locale]);

  const activeFilters: Array<{ label: string; clear: () => void }> = [];
  if (query.trim()) activeFilters.push({ label: `"${query.trim()}"`, clear: () => setQuery('') });
  if (disciplineId !== 'all') {
    activeFilters.push({
      label: getDisciplineById(disciplineId)?.name[locale] ?? disciplineId,
      clear: () => setDisciplineId('all'),
    });
  }
  if (level !== 'all') {
    activeFilters.push({ label: t(`levels.${level}`), clear: () => setLevel('all') });
  }
  if (language !== 'all') {
    activeFilters.push({ label: t(`languages.${language}`), clear: () => setLanguage('all') });
  }
  if (ptOnly) {
    activeFilters.push({ label: t('coaches.filterPtOnly'), clear: () => setPtOnly(false) });
  }

  const resetAll = () => {
    setQuery('');
    setDisciplineId('all');
    setLevel('all');
    setLanguage('all');
    setPtOnly(false);
  };

  return (
    <div className="space-y-8">
      {/* Szűrőrendszer */}
      <div className="border border-[#303630] bg-[#171A18] p-5 space-y-4">
        <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-5">
          <div className="lg:col-span-2">
            <label htmlFor="coach-search" className="sr-only">
              {t('coaches.searchPlaceholder')}
            </label>
            <div className="relative">
              <Search
                className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#929991]"
                aria-hidden="true"
              />
              <input
                id="coach-search"
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={t('coaches.searchPlaceholder')}
                className="w-full border border-[#303630] bg-[#0B0D0C] py-2.5 pl-9 pr-3 text-sm text-[#F5F7F2] placeholder:text-[#929991]"
              />
            </div>
          </div>

          <div>
            <label htmlFor="coach-disc" className="sr-only">
              {t('coaches.filterDiscipline')}
            </label>
            <select
              id="coach-disc"
              value={disciplineId}
              onChange={(e) => setDisciplineId(e.target.value)}
              className="w-full border border-[#303630] bg-[#0B0D0C] px-3 py-2.5 text-xs text-[#F5F7F2]"
            >
              <option value="all">{t('coaches.filterDiscipline')}: {t('schedule.allOption')}</option>
              {DISCIPLINES.map((d) => (
                <option key={d.id} value={d.id}>
                  {d.name[locale]}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="coach-lvl" className="sr-only">
              {t('coaches.filterLevel')}
            </label>
            <select
              id="coach-lvl"
              value={level}
              onChange={(e) => setLevel(e.target.value as TrainingLevel | 'all')}
              className="w-full border border-[#303630] bg-[#0B0D0C] px-3 py-2.5 text-xs text-[#F5F7F2]"
            >
              <option value="all">{t('coaches.filterLevel')}: {t('schedule.allOption')}</option>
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
            <label htmlFor="coach-lang" className="sr-only">
              {t('coaches.filterLanguage')}
            </label>
            <select
              id="coach-lang"
              value={language}
              onChange={(e) => setLanguage(e.target.value as SpokenLanguage | 'all')}
              className="w-full border border-[#303630] bg-[#0B0D0C] px-3 py-2.5 text-xs text-[#F5F7F2]"
            >
              <option value="all">{t('coaches.filterLanguage')}: {t('schedule.allOption')}</option>
              {(['hu', 'en', 'de', 'pt'] as const).map((lng) => (
                <option key={lng} value={lng}>
                  {t(`languages.${lng}`)}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#303630] pt-3">
          <label className="inline-flex items-center gap-2 text-xs font-semibold cursor-pointer">
            <input
              type="checkbox"
              checked={ptOnly}
              onChange={(e) => setPtOnly(e.target.checked)}
              className="h-4 w-4 accent-[#C6F432]"
            />
            <span>{t('coaches.filterPtOnly')}</span>
          </label>

          <span className="text-xs font-bold uppercase tracking-wider text-[#C6F432]">
            {t('coaches.resultsCount', { count: filtered.length })}
          </span>
        </div>

        {activeFilters.length > 0 && (
          <div className="flex flex-wrap items-center gap-2 pt-1">
            <span className="text-[11px] uppercase tracking-wider text-[#929991]">
              {t('coaches.activeFilters')}:
            </span>
            {activeFilters.map((f) => (
              <button
                key={f.label}
                type="button"
                onClick={f.clear}
                className="inline-flex items-center gap-1 border border-[#C6F432]/50 bg-[#C6F432]/10 px-2.5 py-1 text-xs font-semibold text-[#C6F432] cursor-pointer"
              >
                <span>{f.label}</span>
                <X className="h-3 w-3" aria-hidden="true" />
              </button>
            ))}
            <button
              type="button"
              onClick={resetAll}
              className="text-xs font-bold uppercase text-[#929991] hover:text-[#F5F7F2] underline ml-2 cursor-pointer"
            >
              {t('common.resetFilters')}
            </button>
          </div>
        )}
      </div>

      {/* Találatok vagy üres állapot */}
      {filtered.length === 0 ? (
        <div className="border border-[#303630] bg-[#171A18] p-12 text-center space-y-4">
          <p className="font-display text-3xl font-extrabold uppercase">{t('common.noResults')}</p>
          <button
            type="button"
            onClick={resetAll}
            className="bg-[#C6F432] px-5 py-2.5 text-xs font-extrabold uppercase tracking-wider text-[#101210] clip-chamfer cursor-pointer"
          >
            {t('common.resetFilters')}
          </button>
        </div>
      ) : (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {filtered.map((coach, idx) => (
            <article
              key={coach.id}
              className={`group flex flex-col border border-[#303630] bg-[#171A18] transition-colors hover:border-[#C6F432] ${
                idx % 2 === 1 ? 'lg:mt-6' : ''
              }`}
            >
              <Link to={localizedPath(`coaches/${coach.slug}`)} className="block">
                <DiagonalFrame className="aspect-[3/4]">
                  <ResponsiveImage
                    imageId={coach.imageId}
                    sizes="(max-width: 768px) 100vw, 25vw"
                  />
                </DiagonalFrame>
              </Link>

              <div className="flex flex-1 flex-col justify-between p-5 space-y-4">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-[#C6F432]">
                      {coach.role[locale]}
                    </span>
                    <span className="text-[10px] font-bold uppercase text-[#929991]">
                      {coach.languages.map((l) => l.toUpperCase()).join(' / ')}
                    </span>
                  </div>

                  <h2 className="mt-1 font-display text-3xl font-extrabold uppercase tracking-tight">
                    <Link
                      to={localizedPath(`coaches/${coach.slug}`)}
                      className="hover:text-[#C6F432] transition-colors"
                    >
                      {coach.name}
                    </Link>
                  </h2>

                  <p className="mt-2 text-xs leading-relaxed text-[#929991]">
                    {coach.shortBio[locale]}
                  </p>
                </div>

                <div className="space-y-3 border-t border-[#303630] pt-3">
                  <div className="flex flex-wrap gap-1.5">
                    {coach.disciplineIds.map((did) => (
                      <span
                        key={did}
                        className="border border-[#303630] bg-[#0B0D0C] px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#F5F7F2]"
                      >
                        {getDisciplineById(did)?.name[locale]}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center justify-between pt-1">
                    <LevelBadge level={coach.levelsTaught[0] ?? 'all-levels'} />
                    <Link
                      to={localizedPath(`coaches/${coach.slug}`)}
                      className="inline-flex items-center gap-1 text-xs font-extrabold uppercase tracking-wider text-[#C6F432] hover:underline"
                    >
                      <span>{t('common.learnMore')}</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
