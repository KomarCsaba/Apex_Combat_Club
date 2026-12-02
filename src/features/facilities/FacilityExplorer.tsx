import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Check, Info } from 'lucide-react';
import { FACILITIES, getClassesForRoom, getDisciplineById } from '../../content';
import { DiagonalFrame } from '../../components/animations/AthleticMotion';
import { ResponsiveImage } from '../../components/ui/ResponsiveImage';
import { useLocale } from '../../hooks/useLocale';

/**
 * Interaktív, sematikus SVG-alaprajz és zónabemutató az Edzőterem oldalhoz.
 */
export function FacilityExplorer() {
  const { locale, t, localizedPath } = useLocale();
  const [selectedId, setSelectedId] = useState<string>(FACILITIES[0]!.id);

  const selected = FACILITIES.find((f) => f.id === selectedId) ?? FACILITIES[0]!;
  const relatedClasses = selected.roomId ? getClassesForRoom(selected.roomId).slice(0, 6) : [];

  return (
    <div className="space-y-8">
      <div
        role="note"
        className="flex items-center gap-2.5 border border-[#303630] bg-[#171A18] px-4 py-3 text-xs text-[#929991]"
      >
        <Info className="h-4 w-4 shrink-0 text-[#C6F432]" aria-hidden="true" />
        <span>{t('facilities.blueprintDisclaimer')}</span>
      </div>

      <div className="grid gap-8 lg:grid-cols-12">
        {/* Sematikus SVG alaprajz */}
        <div className="lg:col-span-7 border border-[#303630] bg-[#171A18] p-4 sm:p-6">
          <svg
            viewBox="0 0 1000 560"
            role="img"
            aria-label={t('facilities.pageTitle')}
            className="w-full h-auto bg-[#0B0D0C] border border-[#303630]"
          >
            {/* Háttérrács */}
            <defs>
              <pattern id="apex-grid" width="40" height="40" patternUnits="userSpaceOnUse">
                <path
                  d="M 40 0 L 0 0 0 40"
                  fill="none"
                  stroke="#303630"
                  strokeWidth="0.6"
                  strokeOpacity="0.45"
                />
              </pattern>
            </defs>
            <rect width="1000" height="560" fill="url(#apex-grid)" />

            {FACILITIES.map((zone) => {
              const active = zone.id === selected.id;
              const { x, y, width, height } = zone.svgRect;
              return (
                <g
                  key={zone.id}
                  role="button"
                  tabIndex={0}
                  aria-pressed={active}
                  aria-label={zone.name[locale]}
                  data-testid={`floor-zone-${zone.id}`}
                  onClick={() => setSelectedId(zone.id)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setSelectedId(zone.id);
                    }
                  }}
                  className="cursor-pointer focus:outline-none"
                >
                  <rect
                    x={x}
                    y={y}
                    width={width}
                    height={height}
                    fill={active ? '#C6F432' : zone.isTrainingZone ? '#171A18' : '#101210'}
                    fillOpacity={active ? 0.95 : 0.9}
                    stroke={active ? '#F5F7F2' : '#303630'}
                    strokeWidth={active ? 3 : 1.5}
                  />
                  <text
                    x={x + 14}
                    y={y + 34}
                    fill={active ? '#101210' : '#C6F432'}
                    fontSize="11"
                    fontWeight="700"
                    letterSpacing="1.6"
                  >
                    {zone.isTrainingZone ? 'TRAINING ZONE' : 'SUPPORT'}
                  </text>
                  <text
                    x={x + 14}
                    y={y + 62}
                    fill={active ? '#101210' : '#F5F7F2'}
                    fontSize={width < 260 ? '14.5' : '21'}
                    fontWeight="800"
                  >
                    {zone.name[locale].toUpperCase()}
                  </text>
                  <text
                    x={x + 14}
                    y={y + 86}
                    fill={active ? '#101210' : '#929991'}
                    fontSize="11"
                  >
                    {zone.subtitle[locale]}
                  </text>
                </g>
              );
            })}
          </svg>

          {/* Gomb-alternatíva mobilon és billentyűzetre */}
          <div className="mt-4 flex flex-wrap gap-2">
            {FACILITIES.map((zone) => (
              <button
                key={zone.id}
                type="button"
                onClick={() => setSelectedId(zone.id)}
                aria-pressed={zone.id === selected.id}
                className={`border px-3 py-1.5 text-xs font-bold uppercase tracking-wider cursor-pointer ${
                  zone.id === selected.id
                    ? 'border-[#C6F432] bg-[#C6F432] text-[#101210]'
                    : 'border-[#303630] bg-[#0B0D0C] text-[#F5F7F2] hover:border-[#C6F432]'
                }`}
              >
                {zone.name[locale]}
              </button>
            ))}
          </div>
        </div>

        {/* Kiválasztott zóna részletei */}
        <div
          data-testid="facility-detail-panel"
          className="lg:col-span-5 border border-[#303630] bg-[#171A18] flex flex-col justify-between"
        >
          <div>
            <DiagonalFrame className="aspect-video">
              <ResponsiveImage
                imageId={selected.imageId}
                sizes="(max-width: 1024px) 100vw, 40vw"
              />
            </DiagonalFrame>

            <div className="p-6 space-y-5">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#C6F432]">
                  {selected.subtitle[locale]}
                </p>
                <h2 className="mt-1 font-display text-4xl font-extrabold uppercase">
                  {selected.name[locale]}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-[#929991]">
                  {selected.description[locale]}
                </p>
              </div>

              <ul className="grid grid-cols-1 gap-2 sm:grid-cols-2 text-xs">
                {selected.features[locale].map((feat) => (
                  <li key={feat} className="flex items-start gap-2">
                    <Check className="mt-0.5 h-3.5 w-3.5 text-[#C6F432] shrink-0" aria-hidden="true" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>

              {selected.disciplineIds.length > 0 && (
                <div className="border-t border-[#303630] pt-4 space-y-2">
                  <p className="text-[11px] font-bold uppercase tracking-widest text-[#929991]">
                    {t('facilities.availableDisciplines')}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {selected.disciplineIds.map((did) => {
                      const d = getDisciplineById(did);
                      if (!d) return null;
                      return (
                        <Link
                          key={did}
                          to={localizedPath(`disciplines/${d.slug}`)}
                          className="border border-[#C6F432]/40 bg-[#0B0D0C] px-2.5 py-1 text-xs font-bold uppercase text-[#C6F432] hover:bg-[#C6F432] hover:text-[#101210]"
                        >
                          {d.name[locale]}
                        </Link>
                      );
                    })}
                  </div>
                </div>
              )}

              {relatedClasses.length > 0 && (
                <div className="border-t border-[#303630] pt-4 space-y-2">
                  <p className="text-[11px] font-bold uppercase tracking-widest text-[#929991]">
                    {t('facilities.relatedClasses')}
                  </p>
                  <ul className="space-y-1 text-xs">
                    {relatedClasses.map((cls) => (
                      <li key={cls.id} className="flex justify-between">
                        <span>{cls.title[locale]}</span>
                        <span className="text-[#C6F432] font-semibold">
                          {t(`days.${cls.dayOfWeek}`).slice(0, 3)} {cls.startTime}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </div>

          <div className="border-t border-[#303630] p-6">
            <Link
              to={`${localizedPath('schedule')}${
                selected.roomId ? `?room=${selected.roomId}` : ''
              }`}
              className="inline-flex w-full items-center justify-center gap-2 bg-[#C6F432] py-3 text-xs font-extrabold uppercase tracking-widest text-[#101210] clip-chamfer hover:bg-[#d8ff5c]"
            >
              <span>{t('common.viewSchedule')}</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
