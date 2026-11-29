import React, { Suspense, lazy, useEffect, useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'motion/react';
import { CertificateData, DomainTrack, TaskItem, ViewMode } from './types';
import {
  getActiveDomainId,
  getStoredCertificates,
  getStoredDomains,
  getStoredTasks,
  setActiveDomainId,
} from './lib/storage';
import { RouterProvider, useRouter } from './lib/router';
import { CorporateHeader } from './components/CorporateHeader';
import { CorporateFooter } from './components/CorporateFooter';
import { PageMeta } from './components/PageMeta';
import { HomePage } from './pages/HomePage';
import { Container } from './components/ui/Container';
import { Section } from './components/ui/Section';
import { Button } from './components/ui/Button';

// Lazy-load secondary corporate pages and internship workspace modules to keep initial Home load fast
const ServicesPage = lazy(() =>
  import('./pages/ServicesPage').then((m) => ({ default: m.ServicesPage }))
);
const PortfolioPage = lazy(() =>
  import('./pages/PortfolioPage').then((m) => ({ default: m.PortfolioPage }))
);
const AboutPage = lazy(() =>
  import('./pages/AboutPage').then((m) => ({ default: m.AboutPage }))
);
const ContactPage = lazy(() =>
  import('./pages/ContactPage').then((m) => ({ default: m.ContactPage }))
);
const InternshipsLandingPage = lazy(() =>
  import('./pages/InternshipsLandingPage').then((m) => ({ default: m.InternshipsLandingPage }))
);
const LegalPage = lazy(() =>
  import('./pages/LegalPage').then((m) => ({ default: m.LegalPage }))
);
const InternshipWorkspaceLayout = lazy(() =>
  import('./components/InternshipWorkspaceLayout').then((m) => ({
    default: m.InternshipWorkspaceLayout,
  }))
);
const DomainGrid = lazy(() =>
  import('./components/DomainGrid').then((m) => ({ default: m.DomainGrid }))
);
const DomainDetailPage = lazy(() =>
  import('./components/DomainDetailPage').then((m) => ({ default: m.DomainDetailPage }))
);
const CertificateSection = lazy(() =>
  import('./components/CertificateSection').then((m) => ({ default: m.CertificateSection }))
);
const ProcessSteps = lazy(() =>
  import('./components/ProcessSteps').then((m) => ({ default: m.ProcessSteps }))
);

const PageFallback: React.FC = () => (
  <div className="min-h-[60vh] flex items-center justify-center bg-white text-[#6e6e73] text-sm">
    Loading...
  </div>
);

const WorkspaceFallback: React.FC = () => (
  <div className="min-h-[60vh] flex items-center justify-center bg-slate-50 text-slate-500 text-sm">
    Loading internship workspace...
  </div>
);

function AppContent() {
  const { pathname, navigate } = useRouter();

  const [domains, setDomains] = useState<DomainTrack[]>([]);
  const [tasks, setTasks] = useState<TaskItem[]>([]);
  const [certificates, setCertificates] = useState<CertificateData[]>([]);
  const [activeDomainId, setActiveDomainIdState] = useState<string>('react-web-dev');
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    setDomains(getStoredDomains());
    setTasks(getStoredTasks());
    setCertificates(getStoredCertificates());
    setActiveDomainIdState(getActiveDomainId());
  }, []);

  // Redirect legacy paths cleanly
  useEffect(() => {
    if (pathname === '/domains') {
      navigate('/internships/domains', { replace: true });
    } else if (pathname.startsWith('/domains/')) {
      const id = pathname.slice('/domains/'.length);
      navigate(`/internships/domains/${id}`, { replace: true });
    } else if (pathname === '/certificates' || pathname === '/verify' || pathname === '/verify_cert') {
      navigate('/internships/certificates', { replace: true });
    } else if (pathname === '/how-it-works') {
      navigate('/internships/how-it-works', { replace: true });
    }
  }, [pathname, navigate]);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    window.setTimeout(() => setToastMessage(null), 3200);
  };

  // Compatibility bridge for legacy ViewMode callbacks inside DomainGrid
  const handleLegacyViewMode = (mode: ViewMode) => {
    switch (mode) {
      case 'landing':
        navigate('/internships');
        break;
      case 'domains':
        navigate('/internships/domains');
        break;
      case 'domain_detail':
        navigate(`/internships/domains/${activeDomainId}`);
        break;
      case 'verify_cert':
        navigate('/internships/certificates');
        break;
      case 'about':
        navigate('/about');
        break;
    }
  };

  const handleSelectDomainClick = (domain: DomainTrack) => {
    navigate(`/internships/domains/${domain.id}`);
  };

  const handleEnrollDomainTrack = (domain: DomainTrack) => {
    setActiveDomainId(domain.id);
    setActiveDomainIdState(domain.id);
    showToast(`Enrolled in ${domain.title} track!`);
  };

  const activeDomain =
    domains.find((d) => d.id === activeDomainId) || domains[0] || {
      id: 'react-web-dev',
      title: 'React.js Web Development',
      icon: '⚛️',
      desc: 'Build modern responsive SPA web apps with React.js, Hooks, state management, and API integrations.',
      longDesc:
        'Master modern React.js client development, component design patterns, Redux/Zustand state management, and REST API integration.',
      tags: ['React.js', 'JavaScript', 'Hooks', 'Web'],
      totalTasks: 5,
      category: 'Software' as const,
    };

  const isInternshipSubRoute =
    pathname === '/internships/domains' ||
    pathname.startsWith('/internships/domains/') ||
    pathname === '/internships/certificates' ||
    pathname === '/internships/how-it-works';

  const renderRoute = () => {
    if (pathname === '/') {
      return <HomePage />;
    }

    if (pathname === '/services') {
      return <ServicesPage />;
    }

    if (pathname.startsWith('/services/')) {
      const slug = pathname.slice('/services/'.length);
      return <ServicesPage selectedSlug={slug} />;
    }

    if (pathname === '/portfolio') {
      return <PortfolioPage />;
    }

    if (pathname === '/about') {
      return <AboutPage />;
    }

    if (pathname === '/contact') {
      return <ContactPage />;
    }

    if (pathname === '/privacy') {
      return <LegalPage type="privacy" />;
    }

    if (pathname === '/terms') {
      return <LegalPage type="terms" />;
    }

    if (pathname === '/internships') {
      return <InternshipsLandingPage />;
    }

    if (pathname === '/internships/domains') {
      return (
        <Suspense fallback={<WorkspaceFallback />}>
          <PageMeta
            title="Internship Domain Tracks — Axentra Technologies"
            description="Browse specialized virtual internship tracks across software development, data science, cloud, and design."
          />
          <InternshipWorkspaceLayout>
            <DomainGrid
              domains={domains}
              selectedDomainId={activeDomainId}
              onSelectDomain={handleSelectDomainClick}
              setViewMode={handleLegacyViewMode}
            />
          </InternshipWorkspaceLayout>
        </Suspense>
      );
    }

    if (pathname.startsWith('/internships/domains/')) {
      const domainId = pathname.slice('/internships/domains/'.length);
      const matchedDomain = domains.find((d) => d.id === domainId) || activeDomain;

      return (
        <Suspense fallback={<WorkspaceFallback />}>
          <PageMeta
            title={`${matchedDomain.title} Internship — Axentra Technologies`}
            description={matchedDomain.desc}
          />
          <InternshipWorkspaceLayout>
            <DomainDetailPage
              domain={matchedDomain}
              tasks={tasks}
              onBack={() => navigate('/internships/domains')}
              onEnroll={handleEnrollDomainTrack}
              isEnrolled={activeDomainId === matchedDomain.id}
              onToast={showToast}
            />
          </InternshipWorkspaceLayout>
        </Suspense>
      );
    }

    if (pathname === '/internships/certificates') {
      return (
        <Suspense fallback={<WorkspaceFallback />}>
          <PageMeta
            title="Verify Certificates — Axentra Technologies"
            description="Verify Axentra Technologies internship completion certificates using their unique verification ID."
          />
          <InternshipWorkspaceLayout>
            <CertificateSection certificates={certificates} />
          </InternshipWorkspaceLayout>
        </Suspense>
      );
    }

    if (pathname === '/internships/how-it-works') {
      return (
        <Suspense fallback={<WorkspaceFallback />}>
          <PageMeta
            title="How Internships Work — Axentra Technologies"
            description="Learn how the Axentra Technologies experiential internship roadmap, deliverables, and certificate verification work."
          />
          <InternshipWorkspaceLayout>
            <ProcessSteps />
          </InternshipWorkspaceLayout>
        </Suspense>
      );
    }

    // Fallback 404 page
    return (
      <Section variant="white" className="py-28">
        <PageMeta
          title="Page Not Found — Axentra Technologies"
          description="The requested page could not be found on Axentra Technologies."
        />
        <Container size="narrow">
          <div className="text-center space-y-5">
            <p className="text-[13px] font-medium text-[#6e6e73]">404</p>
            <h1 className="text-[clamp(2rem,4vw,3rem)] font-semibold tracking-[-0.025em] text-[#1d1d1f]">
              The page you’re looking for can’t be found.
            </h1>
            <p className="text-[16px] text-[#6e6e73]">
              Explore our software services or return to the Axentra Technologies homepage.
            </p>
            <div className="pt-2 flex items-center justify-center gap-4">
              <Button to="/" variant="primary">
                Go to Home
              </Button>
              <Button to="/services" variant="link">
                Explore Services
              </Button>
            </div>
          </div>
        </Container>
      </Section>
    );
  };

  return (
    <div className={isInternshipSubRoute ? 'min-h-screen flex flex-col bg-slate-50' : 'corp-theme min-h-screen flex flex-col'}>
      <CorporateHeader />

      <main className="flex-1">
        <motion.div
          key={isInternshipSubRoute ? 'internship-workspace' : pathname}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
        >
          <Suspense fallback={<PageFallback />}>{renderRoute()}</Suspense>
        </motion.div>
      </main>

      <CorporateFooter />

      {/* Global Toast Notification */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.95 }}
            transition={{ duration: 0.25 }}
            className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 px-5 py-3 rounded-full bg-[#1d1d1f]/95 backdrop-blur-md border border-white/10 text-xs text-white shadow-2xl flex items-center gap-2.5"
          >
            <span className="font-medium">{toastMessage}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <RouterProvider>
        <AppContent />
      </RouterProvider>
    </MotionConfig>
  );
}
