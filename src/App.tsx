import { useCallback, useEffect, useRef, useState } from 'react';
import {
  BrowserRouter,
  Navigate,
  Route,
  Routes,
  useLocation,
  useNavigate,
} from 'react-router-dom';
import { Footer } from './components/layout/Footer';
import { Header } from './components/layout/Header';
import { MobileDrawer } from './components/layout/MobileDrawer';
import { useScrolled } from './hooks/useScrolled';
import { AboutPage } from './pages/AboutPage';
// import { ArticlePage } from './pages/ArticlePage';
// import { BlogsPage } from './pages/BlogsPage';
import { CancellationRefundPolicyPage } from './pages/CancellationRefundPolicyPage';
import { DeleteAccountPage } from './pages/DeleteAccountPage';
import { HomePage } from './pages/HomePage';
import { PrivacyPolicyPage } from './pages/PrivacyPolicyPage';
import { SupportPage } from './pages/SupportPage';
import { TermsAndConditionsPage } from './pages/TermsAndConditionsPage';

function AppShell() {
  const { pathname, hash } = useLocation();
  const navigate = useNavigate();
  const scrolled = useScrolled(20);
  const [menuOpen, setMenuOpen] = useState(false);
  const pendingScrollRef = useRef<string | null>(null);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!hash) return;
    const raw = hash.slice(1);
    if (raw === 'home') {
      navigate('/', { replace: true });
    } else if (
      raw === 'about' ||
      raw === 'support' ||
      raw === 'blogs' ||
      raw === 'privacy-policy' ||
      raw === 'terms-and-conditions' ||
      raw === 'cancellation-and-refund-policy' ||
      raw === 'delete-account'
    ) {
      navigate(`/${raw}`, { replace: true });
    } else if (raw.startsWith('blog/')) {
      navigate(`/${raw}`, { replace: true });
    }
  }, [hash, navigate]);

  useEffect(() => {
    const targetId = pendingScrollRef.current;
    if (targetId) {
      pendingScrollRef.current = null;
      const timer = window.setTimeout(() => {
        const el = document.getElementById(targetId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 60);
      return () => window.clearTimeout(timer);
    }

    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    return undefined;
  }, [pathname]);

  const handleScrollTo = useCallback(
    (targetId: string, pagePath = '/') => {
      setMenuOpen(false);
      const existing = document.getElementById(targetId);
      if (existing) {
        existing.scrollIntoView({ behavior: 'smooth', block: 'start' });
        return;
      }

      pendingScrollRef.current = targetId;
      navigate(pagePath);
    },
    [navigate],
  );

  return (
    <div className="min-h-screen flex flex-col">
      <Header
        scrolled={scrolled}
        isMenuOpen={menuOpen}
        onToggleMenu={() => setMenuOpen((prev) => !prev)}
        onCloseMenu={() => setMenuOpen(false)}
        onScrollTo={(targetId) => handleScrollTo(targetId)}
      />

      <MobileDrawer
        isOpen={menuOpen}
        onClose={() => setMenuOpen(false)}
        onScrollTo={(targetId) => handleScrollTo(targetId)}
      />

      <main className="flex-1">
        <Routes>
          <Route
            path="/"
            element={
              <HomePage onScrollTo={(targetId) => handleScrollTo(targetId, '/')} />
            }
          />
          <Route
            path="/about"
            element={
              <AboutPage
                onScrollTo={(targetId) => handleScrollTo(targetId, '/about')}
              />
            }
          />
          <Route path="/support" element={<SupportPage />} />
          <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
          <Route
            path="/terms-and-conditions"
            element={<TermsAndConditionsPage />}
          />
          <Route
            path="/cancellation-and-refund-policy"
            element={<CancellationRefundPolicyPage />}
          />
          <Route path="/delete-account" element={<DeleteAccountPage />} />
          {/* <Route path="/blogs" element={<BlogsPage />} />
          <Route
            path="/blog/:slug"
            element={<ArticlePage onScrollTo={handleScrollTo} />}
          /> */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>

      <Footer onScrollTo={handleScrollTo} />
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AppShell />
    </BrowserRouter>
  );
}
