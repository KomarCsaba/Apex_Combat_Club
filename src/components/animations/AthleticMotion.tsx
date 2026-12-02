import { useState, type ReactNode } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { Pause, Play } from 'lucide-react';
import { useLocale } from '../../hooks/useLocale';

const ATHLETIC_EASE = [0.22, 1, 0.36, 1] as const;

interface KineticRevealProps {
  children: ReactNode;
  delay?: number;
  className?: string;
}

/**
 * Gyors, dinamikus sportos belépőanimáció. A tartalom JS/animáció nélkül is
 * teljesen olvasható marad; prefers-reduced-motion esetén mozdulatlan.
 */
export function KineticReveal({
  children,
  delay = 0,
  className = '',
}: KineticRevealProps) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0.92, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.08 }}
      transition={{ duration: 0.34, delay, ease: ATHLETIC_EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/**
 * Dinamikus, lecsapott élű képfelfedés finom kontrollált nagyítással.
 */
export function DiagonalFrame({
  children,
  className = '',
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`group relative overflow-hidden bg-[#171A18] clip-chamfer ${className}`}
    >
      <div className="h-full w-full transition-transform duration-300 ease-out group-hover:scale-[1.04]">
        {children}
      </div>
    </div>
  );
}

/**
 * Folyamatosan mozgó sportági tipográfiai szalag leállítási gombbal
 * és teljes prefers-reduced-motion támogatással.
 */
export function DisciplineTicker({ items }: { items: string[] }) {
  const [paused, setPaused] = useState(false);
  const { t } = useLocale();
  const prefersReduced = useReducedMotion();

  const isPaused = paused || Boolean(prefersReduced);

  return (
    <section
      aria-label={t('nav.disciplines')}
      className="relative border-y border-[#303630] bg-[#C6F432] text-[#101210] overflow-hidden"
    >
      <div className="flex items-center">
        <div className="flex-1 overflow-hidden py-3.5">
          <div
            className="animate-apex-marquee items-center gap-8 px-4"
            data-paused={isPaused ? 'true' : 'false'}
          >
            {[...items, ...items].map((label, idx) => (
              <span
                key={`${label}-${idx}`}
                className="inline-flex items-center gap-8 font-display text-2xl sm:text-3xl font-extrabold uppercase tracking-tight whitespace-nowrap"
              >
                <span>{label}</span>
                <span aria-hidden="true" className="text-[#101210]/40">
                  //
                </span>
              </span>
            ))}
          </div>
        </div>
        {!prefersReduced && (
          <button
            type="button"
            onClick={() => setPaused((prev) => !prev)}
            aria-pressed={paused}
            aria-label={paused ? t('common.playMarquee') : t('common.pauseMarquee')}
            className="z-10 flex h-full shrink-0 items-center gap-1.5 border-l border-[#101210]/20 bg-[#C6F432] px-4 py-4 text-xs font-bold uppercase tracking-wider text-[#101210] hover:bg-[#101210] hover:text-[#C6F432] transition-colors cursor-pointer"
          >
            {paused ? (
              <Play className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Pause className="h-4 w-4" aria-hidden="true" />
            )}
            <span className="sr-only">
              {paused ? t('common.playMarquee') : t('common.pauseMarquee')}
            </span>
          </button>
        )}
      </div>
    </section>
  );
}
