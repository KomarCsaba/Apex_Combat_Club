import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Check, Minus } from 'lucide-react';
import { MEMBERSHIPS, getDisciplineById } from '../../content';
import { useLocale } from '../../hooks/useLocale';
import { formatPriceHuf } from '../../lib/formatters';

// Hat bérlettípus + 2–3 bérlet interaktív összehasonlítása asztali és mobilnézetben.
export function MembershipComparison() {
  const { locale, t, localizedPath } = useLocale();
  const [selectedIds, setSelectedIds] = useState<string[]>([
    'starter',
    'striking',
    'unlimited',
  ]);

  const toggleCompare = (id: string) => {
    setSelectedIds((prev) => {
      if (prev.includes(id)) {
        if (prev.length <= 2) return prev;
        return prev.filter((item) => item !== id);
      }
      if (prev.length >= 3) {
        return [...prev.slice(1), id];
      }
      return [...prev, id];
    });
  };

  const comparedPlans = MEMBERSHIPS.filter((m) => selectedIds.includes(m.id));

  return (
    <div className="space-y-16">
      {/* 6 bérletkártya */}
      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {MEMBERSHIPS.map((plan) => {
          const isCompared = selectedIds.includes(plan.id);
          return (
            <article
              key={plan.id}
              className={`flex flex-col justify-between border p-6 transition-colors ${
                plan.highlighted
                  ? 'border-[#C6F432] bg-[#171A18]'
                  : 'border-[#303630] bg-[#171A18]'
              }`}
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-extrabold uppercase tracking-[0.22em] text-[#C6F432]">
                    {plan.code}
                  </span>
                  <button
                    type="button"
                    onClick={() => toggleCompare(plan.id)}
                    aria-pressed={isCompared}
                    data-testid={`compare-toggle-${plan.id}`}
                    className={`inline-flex items-center gap-1 border px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider cursor-pointer transition-colors ${
                      isCompared
                        ? 'border-[#C6F432] bg-[#C6F432] text-[#101210]'
                        : 'border-[#303630] bg-[#0B0D0C] text-[#929991] hover:border-[#C6F432] hover:text-[#F5F7F2]'
                    }`}
                  >
                    {isCompared ? <Check className="h-3 w-3" aria-hidden="true" /> : null}
                    <span>{t('memberships.compareSelect')}</span>
                  </button>
                </div>

                <div>
                  <h2 className="font-display text-4xl font-extrabold uppercase tracking-tight">
                    {plan.name[locale]}
                  </h2>
                  <p className="mt-1 text-xs leading-relaxed text-[#929991]">
                    {plan.tagline[locale]}
                  </p>
                </div>

                <div className="border-y border-[#303630] py-4">
                  <div className="flex items-baseline gap-2">
                    <span className="font-display text-4xl font-extrabold text-[#F5F7F2]">
                      {formatPriceHuf(plan.priceHuf, locale)}
                    </span>
                    <span className="text-xs font-semibold text-[#929991]">
                      {plan.billingPeriod === 'single'
                        ? t('common.perSession')
                        : t('common.perMonth')}
                    </span>
                  </div>
                  <p className="mt-1 text-xs font-semibold text-[#C6F432]">
                    {plan.billingPeriod === 'single'
                      ? t('memberships.singleEntry')
                      : plan.monthlyLimit === null
                        ? t('memberships.unlimited')
                        : t('memberships.limitSessions', { count: plan.monthlyLimit })}
                  </p>
                  <p className="mt-0.5 text-[11px] text-[#929991]">
                    {t('memberships.validity', { days: plan.validityDays })}
                  </p>
                </div>

                <ul className="space-y-2 text-xs">
                  {plan.extras[locale].map((extra) => (
                    <li key={extra} className="flex items-start gap-2 text-[#F5F7F2]/90">
                      <Check
                        className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#C6F432]"
                        aria-hidden="true"
                      />
                      <span>{extra}</span>
                    </li>
                  ))}
                  {plan.restrictions[locale].map((rest) => (
                    <li key={rest} className="flex items-start gap-2 text-[#929991]">
                      <Minus className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>{rest}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 pt-4 border-t border-[#303630]">
                <Link
                  to={localizedPath('trial')}
                  className={`flex items-center justify-center gap-1.5 py-3 text-xs font-extrabold uppercase tracking-widest clip-chamfer transition-colors ${
                    plan.highlighted
                      ? 'bg-[#C6F432] text-[#101210] hover:bg-[#d8ff5c]'
                      : 'border border-[#303630] bg-[#0B0D0C] text-[#F5F7F2] hover:border-[#C6F432] hover:text-[#C6F432]'
                  }`}
                >
                  <span>{t('common.bookTrial')}</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </article>
          );
        })}
      </div>

      {/* Interaktív összehasonlító táblázat */}
      <section aria-labelledby="compare-heading" className="space-y-5">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2
              id="compare-heading"
              className="font-display text-3xl sm:text-4xl font-extrabold uppercase tracking-tight"
            >
              {t('memberships.compareTitle')}
            </h2>
            <p className="text-sm text-[#929991]">{t('memberships.compareLead')}</p>
          </div>
          <span className="text-xs font-semibold text-[#C6F432]">
            {t('memberships.compareHint')} ({comparedPlans.length}/3)
          </span>
        </div>

        {/* Asztali összehasonlító táblázat */}
        <div className="hidden md:block overflow-x-auto border border-[#303630] bg-[#171A18]">
          <table className="w-full text-left text-xs border-collapse" data-testid="comparison-table">
            <thead>
              <tr className="border-b border-[#303630] bg-[#0B0D0C]">
                <th className="p-4 text-[11px] font-bold uppercase tracking-widest text-[#929991]">
                  {t('memberships.tableMetric')}
                </th>
                {comparedPlans.map((plan) => (
                  <th
                    key={plan.id}
                    className="p-4 font-display text-2xl font-extrabold uppercase text-[#C6F432]"
                  >
                    {plan.name[locale]}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-[#303630]">
              <tr>
                <td className="p-4 font-bold text-[#929991]">{t('memberships.tablePrice')}</td>
                {comparedPlans.map((plan) => (
                  <td key={plan.id} className="p-4 font-bold text-sm text-[#F5F7F2]">
                    {formatPriceHuf(plan.priceHuf, locale)}
                  </td>
                ))}
              </tr>
              <tr>
                <td className="p-4 font-bold text-[#929991]">{t('memberships.tableValidity')}</td>
                {comparedPlans.map((plan) => (
                  <td key={plan.id} className="p-4">
                    {t('memberships.validity', { days: plan.validityDays })}
                  </td>
                ))}
              </tr>
              <tr>
                <td className="p-4 font-bold text-[#929991]">{t('memberships.tableLimit')}</td>
                {comparedPlans.map((plan) => (
                  <td key={plan.id} className="p-4">
                    {plan.billingPeriod === 'single'
                      ? t('memberships.singleEntry')
                      : plan.monthlyLimit === null
                        ? t('memberships.unlimited')
                        : t('memberships.limitSessions', { count: plan.monthlyLimit })}
                  </td>
                ))}
              </tr>
              <tr>
                <td className="p-4 font-bold text-[#929991]">
                  {t('memberships.tableDisciplines')}
                </td>
                {comparedPlans.map((plan) => (
                  <td key={plan.id} className="p-4 leading-relaxed">
                    {plan.disciplineIds
                      .map((id) => getDisciplineById(id)?.name[locale])
                      .filter(Boolean)
                      .join(', ')}
                  </td>
                ))}
              </tr>
              <tr>
                <td className="p-4 font-bold text-[#929991]">{t('memberships.tableExtras')}</td>
                {comparedPlans.map((plan) => (
                  <td key={plan.id} className="p-4 space-y-1">
                    {plan.extras[locale].map((x) => (
                      <div key={x}>• {x}</div>
                    ))}
                  </td>
                ))}
              </tr>
              <tr>
                <td className="p-4 font-bold text-[#929991]">
                  {t('memberships.tableRestrictions')}
                </td>
                {comparedPlans.map((plan) => (
                  <td key={plan.id} className="p-4 space-y-1 text-[#929991]">
                    {plan.restrictions[locale].map((x) => (
                      <div key={x}>– {x}</div>
                    ))}
                  </td>
                ))}
              </tr>
            </tbody>
          </table>
        </div>

        {/* Mobilos összehasonlító kártyák */}
        <div className="grid gap-4 md:hidden">
          {comparedPlans.map((plan) => (
            <div key={plan.id} className="border border-[#303630] bg-[#171A18] p-4 space-y-3 text-xs">
              <div className="flex items-baseline justify-between border-b border-[#303630] pb-2">
                <span className="font-display text-2xl font-extrabold uppercase text-[#C6F432]">
                  {plan.name[locale]}
                </span>
                <span className="font-bold text-sm">
                  {formatPriceHuf(plan.priceHuf, locale)}
                </span>
              </div>
              <p>
                <strong>{t('memberships.tableLimit')}:</strong>{' '}
                {plan.billingPeriod === 'single'
                  ? t('memberships.singleEntry')
                  : plan.monthlyLimit === null
                    ? t('memberships.unlimited')
                    : t('memberships.limitSessions', { count: plan.monthlyLimit })}
              </p>
              <p>
                <strong>{t('memberships.tableDisciplines')}:</strong>{' '}
                {plan.disciplineIds
                  .map((id) => getDisciplineById(id)?.name[locale])
                  .filter(Boolean)
                  .join(', ')}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
