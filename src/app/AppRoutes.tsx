import { lazy, Suspense, type ComponentType } from 'react';
import { Navigate, Route, Routes } from 'react-router-dom';
import { PageShell } from '../components/layout/PageShell';

// Útvonal-alapú code splitting minden oldalhoz.
const HomePage = lazy(() => import('../pages/HomePage').then((m) => ({ default: m.HomePage })));
const DisciplinesPage = lazy(() =>
  import('../pages/DisciplinesPage').then((m) => ({ default: m.DisciplinesPage }))
);
const DisciplineDetailPage = lazy(() =>
  import('../pages/DisciplineDetailPage').then((m) => ({ default: m.DisciplineDetailPage }))
);
const SchedulePage = lazy(() =>
  import('../pages/SchedulePage').then((m) => ({ default: m.SchedulePage }))
);
const CoachesPage = lazy(() =>
  import('../pages/CoachesPage').then((m) => ({ default: m.CoachesPage }))
);
const CoachDetailPage = lazy(() =>
  import('../pages/CoachDetailPage').then((m) => ({ default: m.CoachDetailPage }))
);
const MembershipsPage = lazy(() =>
  import('../pages/MembershipsPage').then((m) => ({ default: m.MembershipsPage }))
);
const MembershipFinderPage = lazy(() =>
  import('../pages/MembershipFinderPage').then((m) => ({ default: m.MembershipFinderPage }))
);
const FirstSessionPage = lazy(() =>
  import('../pages/FirstSessionPage').then((m) => ({ default: m.FirstSessionPage }))
);
const TrialPage = lazy(() => import('../pages/TrialPage').then((m) => ({ default: m.TrialPage })));
const FacilitiesPage = lazy(() =>
  import('../pages/FacilitiesPage').then((m) => ({ default: m.FacilitiesPage }))
);
const CompetitionTeamPage = lazy(() =>
  import('../pages/CompetitionTeamPage').then((m) => ({ default: m.CompetitionTeamPage }))
);
const PersonalTrainingPage = lazy(() =>
  import('../pages/PersonalTrainingPage').then((m) => ({ default: m.PersonalTrainingPage }))
);
const AboutPage = lazy(() => import('../pages/AboutPage').then((m) => ({ default: m.AboutPage })));
const JournalPage = lazy(() =>
  import('../pages/JournalPage').then((m) => ({ default: m.JournalPage }))
);
const JournalArticlePage = lazy(() =>
  import('../pages/JournalArticlePage').then((m) => ({ default: m.JournalArticlePage }))
);
const FaqPage = lazy(() => import('../pages/FaqPage').then((m) => ({ default: m.FaqPage })));
const ContactPage = lazy(() =>
  import('../pages/ContactPage').then((m) => ({ default: m.ContactPage }))
);
const NotFoundPage = lazy(() =>
  import('../pages/NotFoundPage').then((m) => ({ default: m.NotFoundPage }))
);

function RouteLoader() {
  return (
    <div className="mx-auto max-w-[1440px] px-4 py-24 text-center text-xs font-bold uppercase tracking-widest text-[#929991]">
      APEX // LOADING...
    </div>
  );
}

function localizedRouteBlock(prefix: 'hu' | 'en') {
  const wrap = (Component: ComponentType) => <Component />;
  return (
    <Route path={`/${prefix}`}>
      <Route index element={wrap(HomePage)} />
      <Route path="disciplines" element={wrap(DisciplinesPage)} />
      <Route path="disciplines/:slug" element={wrap(DisciplineDetailPage)} />
      <Route path="schedule" element={wrap(SchedulePage)} />
      <Route path="coaches" element={wrap(CoachesPage)} />
      <Route path="coaches/:slug" element={wrap(CoachDetailPage)} />
      <Route path="memberships" element={wrap(MembershipsPage)} />
      <Route path="membership-finder" element={wrap(MembershipFinderPage)} />
      <Route path="first-session" element={wrap(FirstSessionPage)} />
      <Route path="trial" element={wrap(TrialPage)} />
      <Route path="facilities" element={wrap(FacilitiesPage)} />
      <Route path="competition-team" element={wrap(CompetitionTeamPage)} />
      <Route path="personal-training" element={wrap(PersonalTrainingPage)} />
      <Route path="about" element={wrap(AboutPage)} />
      <Route path="journal" element={wrap(JournalPage)} />
      <Route path="journal/:slug" element={wrap(JournalArticlePage)} />
      <Route path="faq" element={wrap(FaqPage)} />
      <Route path="contact" element={wrap(ContactPage)} />
      <Route path="*" element={wrap(NotFoundPage)} />
    </Route>
  );
}

export function AppRoutes() {
  return (
    <PageShell>
      <Suspense fallback={<RouteLoader />}>
        <Routes>
          <Route path="/" element={<HomePage />} />
          {localizedRouteBlock('hu')}
          {localizedRouteBlock('en')}

          {/* Nyelvi előtag nélküli közvetlen aloldalak átirányítása alapértelmezett magyar útvonalra */}
          <Route path="/disciplines" element={<Navigate to="/hu/disciplines" replace />} />
          <Route path="/schedule" element={<Navigate to="/hu/schedule" replace />} />
          <Route path="/coaches" element={<Navigate to="/hu/coaches" replace />} />
          <Route path="/memberships" element={<Navigate to="/hu/memberships" replace />} />
          <Route path="/membership-finder" element={<Navigate to="/hu/membership-finder" replace />} />
          <Route path="/first-session" element={<Navigate to="/hu/first-session" replace />} />
          <Route path="/trial" element={<Navigate to="/hu/trial" replace />} />
          <Route path="/facilities" element={<Navigate to="/hu/facilities" replace />} />
          <Route path="/competition-team" element={<Navigate to="/hu/competition-team" replace />} />
          <Route path="/personal-training" element={<Navigate to="/hu/personal-training" replace />} />
          <Route path="/about" element={<Navigate to="/hu/about" replace />} />
          <Route path="/journal" element={<Navigate to="/hu/journal" replace />} />
          <Route path="/faq" element={<Navigate to="/hu/faq" replace />} />
          <Route path="/contact" element={<Navigate to="/hu/contact" replace />} />

          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </Suspense>
    </PageShell>
  );
}
