import { useCallback, useEffect, useState } from 'react';
import { ArticleModal } from './components/ArticleModal';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { Toast } from './components/Toast';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { HomePage } from './pages/HomePage';
import { PerspectivesPage } from './pages/PerspectivesPage';
import { ProductDetailPage } from './pages/ProductDetailPage';
import { ProductsPage } from './pages/ProductsPage';
import { InquiryTopic, PerspectiveArticle, RouteId } from './types';

const VALID_ROUTES: RouteId[] = [
  'home',
  'about',
  'products',
  'neon',
  'photolens',
  'perspectives',
  'contact',
];

const ROUTE_SEO: Record<
  RouteId,
  { title: string; description: string }
> = {
  home: {
    title: 'Diverge Inc. — Engineering Different Possibilities',
    description:
      'Diverge Inc. is an independent technology company in Nairobi building proprietary software like Neon and PhotoLens Forensics. Explore our products and vision.',
  },
  about: {
    title: 'About Diverge Inc. — Philosophy, Mission & Principles',
    description:
      'Learn about Diverge Inc., our philosophy, mission, vision, core principles, and registered corporate profile in Nairobi.',
  },
  products: {
    title: 'Software Products — Neon & PhotoLens Forensics | Diverge Inc.',
    description:
      'Explore Diverge Inc.’s proprietary software portfolio, including Neon for Android on Google Play and PhotoLens Forensics for Windows desktop.',
  },
  neon: {
    title: 'Neon — Budgeting & Personal Finance App | Diverge Inc.',
    description:
      'Discover Neon, an independent Android budgeting and financial management application developed and owned by Diverge Inc. on Google Play.',
  },
  photolens: {
    title: 'PhotoLens Forensics — Digital Image Forensics | Diverge Inc.',
    description:
      'Explore PhotoLens Forensics, an upcoming Windows desktop application under development by Diverge Inc. for examining digital image authenticity.',
  },
  perspectives: {
    title: 'Perspectives & Company Notes | Diverge Inc.',
    description:
      'Read essays and notes from Diverge Inc. covering company philosophy, software product design, digital forensics, and emerging technology exploration.',
  },
  contact: {
    title: 'Contact Diverge Inc. — Inquiries & Support',
    description:
      'Contact Diverge Inc. in Nairobi via contact@diverge-inc.com or support@diverge-inc.com for product feedback, collaborations, and release updates.',
  },
};

function getInitialRoute(): RouteId {
  const hash = window.location.hash.replace('#', '') as RouteId;
  return VALID_ROUTES.includes(hash) ? hash : 'home';
}

function getInitialTheme(): boolean {
  try {
    const saved = localStorage.getItem('diverge-theme');
    if (saved === 'light') return false;
    if (saved === 'dark') return true;
  } catch {
    // ignore storage errors
  }
  return true;
}

export default function App() {
  const [route, setRoute] = useState<RouteId>(getInitialRoute);
  const [inquiryTopic, setInquiryTopic] =
    useState<InquiryTopic>('collaboration');
  const [activeArticle, setActiveArticle] =
    useState<PerspectiveArticle | null>(null);
  const [toastMsg, setToastMsg] = useState<string | null>(null);
  const [isDark, setIsDark] = useState<boolean>(getInitialTheme);

  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      localStorage.setItem('diverge-theme', isDark ? 'dark' : 'light');
    } catch {
      // ignore storage errors
    }
  }, [isDark]);

  useEffect(() => {
    const seo = ROUTE_SEO[route] ?? ROUTE_SEO.home;
    document.title = seo.title;

    const setMeta = (selector: string, value: string) => {
      const el = document.querySelector(selector);
      if (el) el.setAttribute('content', value);
    };

    const baseUrl = window.location.origin + window.location.pathname;
    const canonicalUrl = route === 'home' ? baseUrl : `${baseUrl}#${route}`;

    setMeta('meta[name="description"]', seo.description);
    setMeta('meta[property="og:title"]', seo.title);
    setMeta('meta[property="og:description"]', seo.description);
    setMeta('meta[property="og:url"]', canonicalUrl);
    setMeta('meta[name="twitter:title"]', seo.title);
    setMeta('meta[name="twitter:description"]', seo.description);

    const canonicalLink = document.querySelector('link[rel="canonical"]');
    if (canonicalLink) {
      canonicalLink.setAttribute('href', canonicalUrl);
    }
  }, [route]);

  useEffect(() => {
    const onHashChange = () => {
      const next = window.location.hash.replace('#', '') as RouteId;
      if (VALID_ROUTES.includes(next)) {
        setRoute(next);
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const navigate = useCallback(
    (target: RouteId, sectionId?: string, topic?: InquiryTopic) => {
      if (topic) {
        setInquiryTopic(topic);
      }
      setRoute(target);
      try {
        window.history.pushState(null, '', `#${target}`);
      } catch {
        // fallback if restricted
      }

      if (sectionId) {
        window.setTimeout(() => {
          const el = document.getElementById(sectionId);
          if (el) {
            el.scrollIntoView({ behavior: 'smooth', block: 'start' });
          } else {
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }
        }, 80);
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    },
    []
  );

  useEffect(() => {
    if (!toastMsg) return;
    const timer = window.setTimeout(() => setToastMsg(null), 5000);
    return () => window.clearTimeout(timer);
  }, [toastMsg]);

  const handleNotify = useCallback((msg: string) => {
    setToastMsg(msg);
  }, []);

  return (
    <div className="flex min-h-screen flex-col bg-surface text-on-surface selection:bg-primary selection:text-on-primary">
      <Header
        currentRoute={route}
        onNavigate={(next) => navigate(next)}
        isDark={isDark}
        onToggleTheme={() => setIsDark((prev) => !prev)}
      />

      <main className="flex flex-1 flex-col">
        {route === 'home' && (
          <HomePage
            onNavigate={navigate}
            onOpenArticle={setActiveArticle}
          />
        )}
        {route === 'about' && <AboutPage onNavigate={navigate} />}
        {route === 'products' && <ProductsPage onNavigate={navigate} />}
        {route === 'neon' && (
          <ProductDetailPage productId="neon" onNavigate={navigate} />
        )}
        {route === 'photolens' && (
          <ProductDetailPage productId="photolens" onNavigate={navigate} />
        )}
        {route === 'perspectives' && (
          <PerspectivesPage
            onOpenArticle={setActiveArticle}
            onNotify={handleNotify}
          />
        )}
        {route === 'contact' && (
          <ContactPage
            initialTopic={inquiryTopic}
            onNotify={handleNotify}
          />
        )}
      </main>

      <Footer onNavigate={navigate} onOpenNotice={setActiveArticle} />

      <ArticleModal
        article={activeArticle}
        onClose={() => setActiveArticle(null)}
      />

      <Toast message={toastMsg} onDismiss={() => setToastMsg(null)} />
    </div>
  );
}
