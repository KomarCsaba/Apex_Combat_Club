import { Calendar, Dumbbell, CreditCard, Flame } from 'lucide-react';
import { NavLink } from 'react-router-dom';
import { useLocale } from '../../hooks/useLocale';

// Visszafogott mobilos alsó gyorsnavigáció; nem takarja a tartalmat (PageShell pb-20).
export function MobileBottomNav() {
  const { t, localizedPath } = useLocale();

  const items = [
    { to: localizedPath('schedule'), label: t('nav.schedule'), icon: Calendar },
    { to: localizedPath('disciplines'), label: t('nav.disciplines'), icon: Dumbbell },
    { to: localizedPath('memberships'), label: t('nav.memberships'), icon: CreditCard },
    { to: localizedPath('trial'), label: t('nav.trial'), icon: Flame, accent: true },
  ];

  return (
    <nav
      aria-label="Mobile quick navigation"
      className="md:hidden fixed bottom-0 inset-x-0 z-30 border-t border-[#303630] bg-[#0B0D0C]/95 backdrop-blur-md"
    >
      <ul className="grid grid-cols-4">
        {items.map((item) => {
          const Icon = item.icon;
          return (
            <li key={item.to}>
              <NavLink
                to={item.to}
                className={({ isActive }) =>
                  `flex min-h-[58px] flex-col items-center justify-center gap-1 px-1 text-[10px] font-bold uppercase tracking-wider transition-colors ${
                    isActive
                      ? 'bg-[#C6F432] text-[#101210]'
                      : item.accent
                        ? 'text-[#C6F432]'
                        : 'text-[#F5F7F2]/80 hover:text-[#C6F432]'
                  }`
                }
              >
                <Icon className="h-4 w-4" aria-hidden="true" />
                <span className="truncate max-w-full">{item.label}</span>
              </NavLink>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
