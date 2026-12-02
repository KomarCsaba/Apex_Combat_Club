import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { AlertCircle, ArrowLeft, ArrowRight, ArrowUpRight, Check, RotateCcw } from 'lucide-react';
import { DISCIPLINES, MEMBERSHIPS, RECURRING_CLASSES, getDisciplineById } from '../../content';
import { useLocale } from '../../hooks/useLocale';
import { formatPriceHuf } from '../../lib/formatters';
import { recommendMembership } from '../../lib/membershipEngine';
import type { FitnessGoal, WeeklyFrequency } from '../../types';

const GOALS: FitnessGoal[] = [
  'try-new',
  'general-fitness',
  'technique',
  'multi-sport',
  'regular',
  'competition',
];

const FREQUENCIES: WeeklyFrequency[] = ['1x', '2x', '3x', '4plus', 'variable'];

/**
 * Ötlépéses, determinisztikus bérletválasztó varázsló.
 */
export function MembershipFinderWizard() {
  const { locale, t, localizedPath } = useLocale();
  const [step, setStep] = useState(1);
  const [goal, setGoal] = useState<FitnessGoal>('technique');
  const [disciplineIds, setDisciplineIds] = useState<string[]>(['boxing']);
  const [frequency, setFrequency] = useState<WeeklyFrequency>('2x');
  const [weeklySessions, setWeeklySessions] = useState(4);
  const [hasBudgetLimit, setHasBudgetLimit] = useState(false);
  const [budgetSlider, setBudgetSlider] = useState(28000);

  const toggleDiscipline = (id: string) => {
    setDisciplineIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const recommendation = useMemo(
    () =>
      recommendMembership(
        {
          goal,
          disciplineIds,
          frequency,
          weeklySessions: frequency === '4plus' ? weeklySessions : undefined,
          monthlyBudgetHuf: hasBudgetLimit ? budgetSlider : null,
        },
        MEMBERSHIPS
      ),
    [goal, disciplineIds, frequency, weeklySessions, hasBudgetLimit, budgetSlider]
  );

  const matchingClasses = useMemo(() => {
    const scopeIds =
      disciplineIds.length > 0
        ? disciplineIds
        : recommendation.primary?.membership.disciplineIds ?? [];
    return RECURRING_CLASSES.filter((cls) => scopeIds.includes(cls.disciplineId)).slice(0, 4);
  }, [disciplineIds, recommendation]);

  const restart = () => {
    setStep(1);
    setGoal('technique');
    setDisciplineIds(['boxing']);
    setFrequency('2x');
    setWeeklySessions(4);
    setHasBudgetLimit(false);
    setBudgetSlider(28000);
  };

  return (
    <div className="border border-[#303630] bg-[#171A18] p-6 sm:p-8 space-y-8">
      {/* Lépésjelző */}
      <div className="space-y-3 border-b border-[#303630] pb-5">
        <div className="flex items-center justify-between text-xs font-bold uppercase tracking-widest">
          <span className="text-[#C6F432]">
            {t('finder.stepLabel', { current: step, total: 5 })}
          </span>
          <span className="text-[#929991]">{t('common.demoBadge')}</span>
        </div>
        <div className="grid grid-cols-5 gap-1.5">
          {[1, 2, 3, 4, 5].map((n) => (
            <button
              key={n}
              type="button"
              onClick={() => n <= step && setStep(n)}
              disabled={n > step}
              aria-label={t('finder.stepLabel', { current: n, total: 5 })}
              className={`h-2 transition-colors ${
                n <= step ? 'bg-[#C6F432] cursor-pointer' : 'bg-[#303630]'
              }`}
            />
          ))}
        </div>
      </div>

      {/* 1. lépés: Sportolási cél */}
      {step === 1 && (
        <div className="space-y-5">
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold uppercase">
            {t('finder.step1Title')}
          </h2>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {GOALS.map((g) => {
              const selected = goal === g;
              return (
                <button
                  key={g}
                  type="button"
                  onClick={() => setGoal(g)}
                  aria-pressed={selected}
                  data-testid={`finder-goal-${g}`}
                  className={`flex items-center justify-between border p-4 text-left text-sm font-semibold transition-colors cursor-pointer ${
                    selected
                      ? 'border-[#C6F432] bg-[#C6F432]/15 text-[#C6F432]'
                      : 'border-[#303630] bg-[#0B0D0C] text-[#F5F7F2] hover:border-[#C6F432]/60'
                  }`}
                >
                  <span>{t(`finder.goals.${g}`)}</span>
                  {selected && <Check className="h-4 w-4 shrink-0" aria-hidden="true" />}
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* 2. lépés: Sportágak */}
      {step === 2 && (
        <div className="space-y-5">
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold uppercase">
            {t('finder.step2Title')}
          </h2>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {DISCIPLINES.map((d) => {
              const selected = disciplineIds.includes(d.id);
              return (
                <button
                  key={d.id}
                  type="button"
                  onClick={() => toggleDiscipline(d.id)}
                  aria-pressed={selected}
                  data-testid={`finder-disc-${d.id}`}
                  className={`flex items-center justify-between border p-4 text-left transition-colors cursor-pointer ${
                    selected
                      ? 'border-[#C6F432] bg-[#C6F432]/15 text-[#F5F7F2]'
                      : 'border-[#303630] bg-[#0B0D0C] text-[#F5F7F2] hover:border-[#C6F432]/60'
                  }`}
                >
                  <div>
                    <span className="block text-[10px] font-bold uppercase tracking-widest text-[#C6F432]">
                      {d.code}
                    </span>
                    <span className="font-display text-xl font-extrabold uppercase">
                      {d.name[locale]}
                    </span>
                  </div>
                  <span
                    className={`flex h-5 w-5 items-center justify-center border ${
                      selected ? 'border-[#C6F432] bg-[#C6F432] text-[#101210]' : 'border-[#303630]'
                    }`}
                  >
                    {selected && <Check className="h-3.5 w-3.5" aria-hidden="true" />}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* 3. lépés: Heti gyakoriság */}
      {step === 3 && (
        <div className="space-y-5">
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold uppercase">
            {t('finder.step3Title')}
          </h2>
          <div className="grid gap-3 sm:grid-cols-2">
            {FREQUENCIES.map((freq) => {
              const selected = frequency === freq;
              return (
                <button
                  key={freq}
                  type="button"
                  onClick={() => setFrequency(freq)}
                  aria-pressed={selected}
                  data-testid={`finder-freq-${freq}`}
                  className={`flex items-center justify-between border p-4 text-left text-sm font-semibold transition-colors cursor-pointer ${
                    selected
                      ? 'border-[#C6F432] bg-[#C6F432]/15 text-[#C6F432]'
                      : 'border-[#303630] bg-[#0B0D0C] text-[#F5F7F2] hover:border-[#C6F432]/60'
                  }`}
                >
                  <span>{t(`finder.frequencies.${freq}`)}</span>
                  {selected && <Check className="h-4 w-4 shrink-0" aria-hidden="true" />}
                </button>
              );
            })}
          </div>

          {frequency === '4plus' && (
            <div className="border border-[#303630] bg-[#0B0D0C] p-4 space-y-3">
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-[#C6F432]">
                  {t('finder.weeklySessionsLabel')}
                </p>
                <p className="mt-1 text-[11px] text-[#929991]">
                  {t('finder.weeklySessionsHint')}
                </p>
              </div>
              <div className="flex flex-wrap gap-2">
                {[4, 5, 6, 7].map((count) => (
                  <button
                    key={count}
                    type="button"
                    onClick={() => setWeeklySessions(count)}
                    aria-pressed={weeklySessions === count}
                    data-testid={`finder-weekly-sessions-${count}`}
                    className={`min-w-12 border px-4 py-2 text-xs font-bold uppercase tracking-wider cursor-pointer ${
                      weeklySessions === count
                        ? 'border-[#C6F432] bg-[#C6F432] text-[#101210]'
                        : 'border-[#303630] bg-[#0B0D0C] text-[#F5F7F2] hover:border-[#C6F432]'
                    }`}
                  >
                    {count}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {/* 4. lépés: Havi költségkeret */}
      {step === 4 && (
        <div className="space-y-6">
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold uppercase">
            {t('finder.step4Title')}
          </h2>

          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => setHasBudgetLimit(false)}
              aria-pressed={!hasBudgetLimit}
              className={`border px-5 py-3 text-xs font-bold uppercase tracking-wider cursor-pointer ${
                !hasBudgetLimit
                  ? 'border-[#C6F432] bg-[#C6F432] text-[#101210]'
                  : 'border-[#303630] bg-[#0B0D0C] text-[#F5F7F2]'
              }`}
            >
              {t('finder.budgetNoLimit')}
            </button>
            <button
              type="button"
              onClick={() => setHasBudgetLimit(true)}
              aria-pressed={hasBudgetLimit}
              className={`border px-5 py-3 text-xs font-bold uppercase tracking-wider cursor-pointer ${
                hasBudgetLimit
                  ? 'border-[#C6F432] bg-[#C6F432] text-[#101210]'
                  : 'border-[#303630] bg-[#0B0D0C] text-[#F5F7F2]'
              }`}
            >
              {t('finder.budgetLimitLabel', {
                amount: new Intl.NumberFormat('hu-HU').format(budgetSlider),
              })}
            </button>
          </div>

          {hasBudgetLimit && (
            <div className="border border-[#303630] bg-[#0B0D0C] p-6 space-y-4">
              <div className="flex items-center justify-between">
                <label htmlFor="budget-range" className="text-xs font-bold uppercase tracking-wider text-[#929991]">
                  {t('finder.step4Title')}
                </label>
                <span className="font-display text-3xl font-extrabold text-[#C6F432]">
                  {formatPriceHuf(budgetSlider, locale)}
                </span>
              </div>
              <input
                id="budget-range"
                type="range"
                min={5000}
                max={45000}
                step={1000}
                value={budgetSlider}
                onChange={(e) => setBudgetSlider(Number(e.target.value))}
                className="w-full accent-[#C6F432]"
              />
              <div className="flex justify-between text-[11px] text-[#929991]">
                <span>{formatPriceHuf(5000, locale)}</span>
                <span>{formatPriceHuf(25000, locale)}</span>
                <span>{formatPriceHuf(45000, locale)}</span>
              </div>
            </div>
          )}
        </div>
      )}

      {/* 5. lépés: Eredmény */}
      {step === 5 && (
        <div className="space-y-8" data-testid="finder-result">
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold uppercase">
            {t('finder.step5Title')}
          </h2>

          {recommendation.noExactMatch && recommendation.noExactMatchReason ? (
            <div
              role="status"
              className="border border-amber-400/60 bg-amber-500/10 p-5 text-sm text-amber-100 space-y-2"
            >
              <div className="flex items-center gap-2 font-bold uppercase tracking-wider text-amber-300 text-xs">
                <AlertCircle className="h-4 w-4" aria-hidden="true" />
                <span>{t('finder.noExactTitle')}</span>
              </div>
              <p>{recommendation.noExactMatchReason[locale]}</p>
            </div>
          ) : null}

          {recommendation.primary && (
            <div className="border-2 border-[#C6F432] bg-[#0B0D0C] p-6 space-y-5">
              <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#303630] pb-4">
                <div>
                  <span className="text-xs font-extrabold uppercase tracking-[0.22em] text-[#C6F432]">
                    {t('finder.primaryMatch')}
                  </span>
                  <h3
                    data-testid="finder-primary-name"
                    className="mt-1 font-display text-5xl font-extrabold uppercase tracking-tight"
                  >
                    {recommendation.primary.membership.name[locale]}
                  </h3>
                  <p className="mt-1 text-sm text-[#929991]">
                    {recommendation.primary.membership.tagline[locale]}
                  </p>
                </div>

                <div className="text-left sm:text-right">
                  <p className="text-[11px] uppercase tracking-wider text-[#929991]">
                    {t('finder.estimatedCost')}
                  </p>
                  <p className="font-display text-4xl font-extrabold text-[#C6F432]">
                    {formatPriceHuf(recommendation.primary.estimatedMonthlyCostHuf, locale)}
                  </p>
                  <p className="mt-1 text-xs text-[#929991]">
                    {recommendation.primary.estimatedPerSessionHuf !== null
                      ? `${t('finder.estimatedPerSession')}: ${formatPriceHuf(
                          recommendation.primary.estimatedPerSessionHuf,
                          locale
                        )}`
                      : t('finder.unlimitedPerSessionNote')}
                  </p>
                </div>
              </div>

              <div className="grid gap-6 md:grid-cols-2">
                <div>
                  <h4 className="mb-2 text-xs font-bold uppercase tracking-widest text-[#C6F432]">
                    {t('finder.reasonsTitle')}
                  </h4>
                  <ul className="space-y-1.5 text-xs text-[#F5F7F2]/90">
                    {recommendation.primary.reasons[locale].map((r) => (
                      <li key={r} className="flex items-start gap-2">
                        <Check className="mt-0.5 h-3.5 w-3.5 text-[#C6F432] shrink-0" aria-hidden="true" />
                        <span>{r}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="mb-2 text-xs font-bold uppercase tracking-widest text-[#929991]">
                    {t('memberships.tableDisciplines')}
                  </h4>
                  <p className="text-xs leading-relaxed text-[#F5F7F2]/85">
                    {recommendation.primary.membership.disciplineIds
                      .map((id) => getDisciplineById(id)?.name[locale])
                      .filter(Boolean)
                      .join(', ')}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap gap-3 pt-2">
                <Link
                  to={localizedPath('trial')}
                  className="inline-flex items-center gap-1.5 bg-[#C6F432] px-5 py-3 text-xs font-extrabold uppercase tracking-widest text-[#101210] clip-chamfer hover:bg-[#d8ff5c]"
                >
                  <span>{t('common.bookTrial')}</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  to={localizedPath('memberships')}
                  className="border border-[#303630] px-5 py-3 text-xs font-bold uppercase tracking-widest text-[#F5F7F2] hover:border-[#C6F432]"
                >
                  {t('home.membershipsCompareCta')}
                </Link>
              </div>
            </div>
          )}

          {/* Alternatívák */}
          {recommendation.alternatives.length > 0 && (
            <div className="space-y-3">
              <h3 className="text-xs font-bold uppercase tracking-widest text-[#929991]">
                {t('finder.alternativesTitle')}
              </h3>
              <div className="grid gap-4 md:grid-cols-3">
                {recommendation.alternatives.map((alt) => (
                  <div
                    key={alt.membership.id}
                    className="border border-[#303630] bg-[#0B0D0C] p-4 space-y-2"
                  >
                    <div className="flex items-baseline justify-between">
                      <span className="font-display text-2xl font-extrabold uppercase">
                        {alt.membership.name[locale]}
                      </span>
                      <span className="text-sm font-bold text-[#C6F432]">
                        {formatPriceHuf(alt.estimatedMonthlyCostHuf, locale)}
                      </span>
                    </div>
                    <p className="text-xs text-[#929991]">{alt.reasons[locale][0]}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Dokumentált számítási módszertan és kapcsolódó edzések */}
          <div className="grid gap-4 border-t border-[#303630] pt-5 md:grid-cols-2">
            <div className="border border-[#303630] bg-[#0B0D0C] p-4 space-y-1.5">
              <h4 className="text-xs font-bold uppercase tracking-widest text-[#C6F432]">
                {t('finder.methodologyTitle')}
              </h4>
              <p className="text-xs leading-relaxed text-[#929991]">
                {recommendation.methodologyNote[locale]}
              </p>
            </div>

            <div className="border border-[#303630] bg-[#0B0D0C] p-4 space-y-2">
              <h4 className="text-xs font-bold uppercase tracking-widest text-[#929991]">
                {t('finder.relatedClassesTitle')}
              </h4>
              <ul className="space-y-1 text-xs">
                {matchingClasses.map((cls) => (
                  <li key={cls.id} className="flex items-center justify-between">
                    <span>{cls.title[locale]}</span>
                    <span className="text-[#C6F432] font-semibold">
                      {t(`days.${cls.dayOfWeek}`).slice(0, 3)} {cls.startTime}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      )}

      {/* Lépések közötti navigáció */}
      <div className="flex items-center justify-between border-t border-[#303630] pt-5">
        {step > 1 ? (
          <button
            type="button"
            onClick={() => setStep((s) => s - 1)}
            className="inline-flex items-center gap-1.5 border border-[#303630] bg-[#0B0D0C] px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-[#F5F7F2] hover:border-[#C6F432] cursor-pointer"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>{t('common.back')}</span>
          </button>
        ) : (
          <div />
        )}

        {step < 5 ? (
          <button
            type="button"
            onClick={() => setStep((s) => s + 1)}
            data-testid="finder-next-btn"
            className="inline-flex items-center gap-1.5 bg-[#C6F432] px-6 py-3 text-xs font-extrabold uppercase tracking-widest text-[#101210] clip-chamfer hover:bg-[#d8ff5c] cursor-pointer"
          >
            <span>{t('common.next')}</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        ) : (
          <button
            type="button"
            onClick={restart}
            className="inline-flex items-center gap-1.5 border border-[#C6F432] px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-[#C6F432] hover:bg-[#C6F432] hover:text-[#101210] cursor-pointer"
          >
            <RotateCcw className="h-4 w-4" aria-hidden="true" />
            <span>{t('finder.restartFinder')}</span>
          </button>
        )}
      </div>
    </div>
  );
}
