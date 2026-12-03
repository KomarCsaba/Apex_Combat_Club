import { Suspense } from 'react';
import { renderToString } from 'react-dom/server';
import { Route, Routes, StaticRouter } from 'react-router-dom';
import i18n from './i18n';
import { PageShell } from './components/layout/PageShell';
import { AboutPage } from './pages/AboutPage';
import { CoachDetailPage } from './pages/CoachDetailPage';
import { CoachesPage } from './pages/CoachesPage';
import { CompetitionTeamPage } from './pages/CompetitionTeamPage';
import { ContactPage } from './pages/ContactPage';
import { DisciplineDetailPage } from './pages/DisciplineDetailPage';
import { DisciplinesPage } from './pages/DisciplinesPage';
import { FacilitiesPage } from './pages/FacilitiesPage';
import { FaqPage } from './pages/FaqPage';
import { FirstSessionPage } from './pages/FirstSessionPage';
import { HomePage } from './pages/HomePage';
import { JournalArticlePage } from './pages/JournalArticlePage';
import { JournalPage } from './pages/JournalPage';
import { MembershipFinderPage } from './pages/MembershipFinderPage';
import { MembershipsPage } from './pages/MembershipsPage';
import { NotFoundPage } from './pages/NotFoundPage';
import { PersonalTrainingPage } from './pages/PersonalTrainingPage';
import { SchedulePage } from './pages/SchedulePage';
import { TrialPage } from './pages/TrialPage';
import { RouteLoader } from './app/RouteLoader';

// Szinkron SSR belépési pont a build-idejű statikus HTML prerendereléshez.
export function renderRoute(url: string): string {
  const locale = url.startsWith('/en') ? 'en' : 'hu';
  void i18n.changeLanguage(locale);

  return renderToString(
    <StaticRouter location={url}>
      <PageShell>
        <Suspense fallback={<RouteLoader />}>
          <Routes>
          <Route path="/" element={<HomePage />} />
          {(['hu', 'en'] as const).map((lng) => (
            <Route key={lng} path={`/${lng}`}>
              <Route index element={<HomePage />} />
              <Route path="disciplines" element={<DisciplinesPage />} />
              <Route path="disciplines/:slug" element={<DisciplineDetailPage />} />
              <Route path="schedule" element={<SchedulePage />} />
              <Route path="coaches" element={<CoachesPage />} />
              <Route path="coaches/:slug" element={<CoachDetailPage />} />
              <Route path="memberships" element={<MembershipsPage />} />
              <Route path="membership-finder" element={<MembershipFinderPage />} />
              <Route path="first-session" element={<FirstSessionPage />} />
              <Route path="trial" element={<TrialPage />} />
              <Route path="facilities" element={<FacilitiesPage />} />
              <Route path="competition-team" element={<CompetitionTeamPage />} />
              <Route path="personal-training" element={<PersonalTrainingPage />} />
              <Route path="about" element={<AboutPage />} />
              <Route path="journal" element={<JournalPage />} />
              <Route path="journal/:slug" element={<JournalArticlePage />} />
              <Route path="faq" element={<FaqPage />} />
              <Route path="contact" element={<ContactPage />} />
              <Route path="*" element={<NotFoundPage />} />
            </Route>
          ))}
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
        </Suspense>
      </PageShell>
    </StaticRouter>
  );
}
