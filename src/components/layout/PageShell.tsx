import type { ReactNode } from 'react';
import { MotionConfig } from 'motion/react';
import { useLocale } from '../../hooks/useLocale';
import { Footer } from './Footer';
import { MobileBottomNav } from './MobileBottomNav';
import { Navbar } from './Navbar';

export function PageShell({ children }: { children: ReactNode }) {
  const { t } = useLocale();

  return (
    <MotionConfig reducedMotion="user">
      <div className="flex min-h-screen flex-col bg-[#0B0D0C] text-[#F5F7F2]">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:bg-[#C6F432] focus:px-4 focus:py-2 focus:text-xs focus:font-extrabold focus:uppercase focus:text-[#101210]"
        >
          {t('common.skipToContent')}
        </a>
        <Navbar />
        <main id="main-content" className="flex-1">
          {children}
        </main>
        <Footer />
        <MobileBottomNav />
      </div>
    </MotionConfig>
  );
}
