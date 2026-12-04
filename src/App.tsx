import { useCallback, useEffect, useState } from 'react';
import { AdminFeedbackPage } from './components/AdminFeedbackPage';
import { FeedbackModal } from './components/FeedbackModal';
import { OverviewPage } from './components/OverviewPage';
import { Sidebar } from './components/Sidebar';
import { TopicPage } from './components/TopicPage';
import { TOPIC_MAP, UI_COPY } from './data/topics';
import type { FontScale, PageRoute, TopicId } from './types/content';

const FONT_SCALE_STORAGE_KEY = 'tablig_font_scale';

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>;
}

const FONT_SCALE_VALUES: Record<FontScale, string> = {
  sm: '0.9',
  md: '1',
  lg: '1.14',
  xl: '1.28',
};

function parsePathRoute(): PageRoute {
  const pathCleaned = window.location.pathname.replace(/^\/+|\/+$/g, '').trim();
  if (pathCleaned === 'admin') {
    return 'admin';
  }
  if (pathCleaned && pathCleaned in TOPIC_MAP) {
    return pathCleaned as TopicId;
  }
  const hashCleaned = window.location.hash.replace(/^#\/?/, '').trim();
  if (hashCleaned === 'admin') {
    return 'admin';
  }
  if (hashCleaned && hashCleaned in TOPIC_MAP) {
    return hashCleaned as TopicId;
  }
  return 'overview';
}

function getInitialFontScale(): FontScale {
  try {
    const saved = window.localStorage.getItem(FONT_SCALE_STORAGE_KEY);
    if (saved === 'sm' || saved === 'md' || saved === 'lg' || saved === 'xl') {
      return saved;
    }
  } catch {
    // Ignore storage access restrictions
  }
  return 'md';
}

export default function App() {
  const [fontScale, setFontScale] = useState<FontScale>(getInitialFontScale);
  const [activeRoute, setActiveRoute] = useState<PageRoute>(parsePathRoute);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [feedbackOpen, setFeedbackOpen] = useState(false);
  const [installPrompt, setInstallPrompt] = useState<BeforeInstallPromptEvent | null>(null);

  // Sync document title
  useEffect(() => {
    if (activeRoute === 'overview') {
      document.title = `${UI_COPY.brandTitle} — ${UI_COPY.brandSubtitle}`;
    } else if (activeRoute === 'admin') {
      document.title = `ফিডব্যাক ইনবক্স | ${UI_COPY.brandTitle}`;
    } else {
      const topicTitle = TOPIC_MAP[activeRoute].title;
      document.title = `${topicTitle} | ${UI_COPY.brandTitle}`;
    }
  }, [activeRoute]);

  // Sync reading font scale CSS variable and persist preference
  useEffect(() => {
    document.documentElement.style.setProperty(
      '--reading-scale',
      FONT_SCALE_VALUES[fontScale]
    );
    try {
      window.localStorage.setItem(FONT_SCALE_STORAGE_KEY, fontScale);
    } catch {
      // Ignore storage access restrictions
    }
  }, [fontScale]);

  // Listen to browser back/forward navigation
  useEffect(() => {
    const handleRouteChange = () => {
      setActiveRoute(parsePathRoute());
      setMobileMenuOpen(false);
    };
    window.addEventListener('popstate', handleRouteChange);
    return () => {
      window.removeEventListener('popstate', handleRouteChange);
    };
  }, []);

  // Close mobile drawer on Escape and lock body scroll while open
  useEffect(() => {
    if (!mobileMenuOpen) {
      return;
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileMenuOpen(false);
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [mobileMenuOpen]);

  const navigateTo = useCallback((route: PageRoute) => {
    setActiveRoute(route);
    const nextPath = route === 'overview' ? '/' : `/${route}`;
    if (window.location.pathname !== nextPath || window.location.hash) {
      window.history.pushState(null, '', nextPath);
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  const handleSelectOverview = useCallback(() => {
    navigateTo('overview');
  }, [navigateTo]);

  const handleSelectTopic = useCallback(
    (topicId: TopicId) => {
      navigateTo(topicId);
    },
    [navigateTo]
  );

  // Capture browser PWA install prompt when available
  useEffect(() => {
    const handleBeforeInstallPrompt = (event: Event) => {
      event.preventDefault();
      setInstallPrompt(event as BeforeInstallPromptEvent);
    };
    const handleAppInstalled = () => {
      setInstallPrompt(null);
    };

    window.addEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
    window.addEventListener('appinstalled', handleAppInstalled);
    return () => {
      window.removeEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
      window.removeEventListener('appinstalled', handleAppInstalled);
    };
  }, []);

  const handleInstallApp = useCallback(async () => {
    if (!installPrompt) {
      return;
    }
    await installPrompt.prompt();
    const { outcome } = await installPrompt.userChoice;
    if (outcome === 'accepted') {
      setInstallPrompt(null);
    }
  }, [installPrompt]);

  const handleOpenMenu = useCallback(() => {
    setMobileMenuOpen(true);
  }, []);

  const handleCloseMenu = useCallback(() => {
    setMobileMenuOpen(false);
  }, []);

  const handleOpenFeedback = useCallback(() => {
    setFeedbackOpen(true);
  }, []);

  const handleCloseFeedback = useCallback(() => {
    setFeedbackOpen(false);
  }, []);

  const handleOpenAdmin = useCallback(() => {
    navigateTo('admin');
  }, [navigateTo]);

  return (
    <div className="min-h-screen bg-[#FAF8F4] text-[#1C2421]">
      <Sidebar
        activeRoute={activeRoute}
        fontScale={fontScale}
        mobileOpen={mobileMenuOpen}
        canInstall={Boolean(installPrompt)}
        onSelectOverview={handleSelectOverview}
        onSelectTopic={handleSelectTopic}
        onChangeFontScale={setFontScale}
        onInstallApp={handleInstallApp}
        onOpenFeedback={handleOpenFeedback}
        onOpenAdmin={handleOpenAdmin}
        onCloseMobile={handleCloseMenu}
      />

      <div className="lg:pl-64">
        <main className="min-h-screen px-4 pb-16 pt-20 sm:px-8 sm:pt-20 lg:px-12 lg:pt-12">
          {activeRoute === 'overview' ? (
            <OverviewPage
              onSelectTopic={handleSelectTopic}
              onOpenMenu={handleOpenMenu}
            />
          ) : activeRoute === 'admin' ? (
            <AdminFeedbackPage
              onSelectOverview={handleSelectOverview}
              onOpenMenu={handleOpenMenu}
            />
          ) : (
            <TopicPage
              topic={TOPIC_MAP[activeRoute]}
              onSelectOverview={handleSelectOverview}
              onSelectTopic={handleSelectTopic}
              onOpenMenu={handleOpenMenu}
            />
          )}
        </main>
      </div>

      <FeedbackModal
        open={feedbackOpen}
        activeRoute={activeRoute}
        onClose={handleCloseFeedback}
      />
    </div>
  );
}
