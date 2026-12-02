import { ShieldCheck, Sparkles, Flame, Award, Layers } from 'lucide-react';
import { useLocale } from '../../hooks/useLocale';
import type { TrainingLevel } from '../../types';

// Szín mellett ikonnal és egyértelmű szöveggel jelzi az edzésszintet (WCAG 1.4.1 megfelelés).
export function LevelBadge({
  level,
  compact = false,
}: {
  level: TrainingLevel;
  compact?: boolean;
}) {
  const { t } = useLocale();

  const config: Record<
    TrainingLevel,
    { classes: string; icon: typeof ShieldCheck }
  > = {
    beginner: {
      classes: 'border-[#C6F432]/60 bg-[#C6F432]/15 text-[#C6F432]',
      icon: Sparkles,
    },
    'all-levels': {
      classes: 'border-[#F5F7F2]/30 bg-[#F5F7F2]/10 text-[#F5F7F2]',
      icon: Layers,
    },
    intermediate: {
      classes: 'border-amber-400/50 bg-amber-400/15 text-amber-200',
      icon: ShieldCheck,
    },
    advanced: {
      classes: 'border-orange-400/50 bg-orange-400/15 text-orange-200',
      icon: Flame,
    },
    competition: {
      classes: 'border-rose-400/60 bg-rose-500/20 text-rose-200',
      icon: Award,
    },
  };

  const { classes, icon: Icon } = config[level];

  return (
    <span
      className={`inline-flex items-center gap-1 border font-semibold uppercase whitespace-nowrap ${
        compact ? 'px-1.5 py-0.5 text-[9px] tracking-normal' : 'px-2 py-0.5 text-[11px] tracking-wider'
      } ${classes}`}
    >
      <Icon className={compact ? 'h-2.5 w-2.5 shrink-0' : 'h-3 w-3 shrink-0'} aria-hidden="true" />
      <span>{t(`levels.${level}`)}</span>
    </span>
  );
}
