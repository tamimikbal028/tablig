import { useEffect, useRef } from 'react';
import { Download, MessageSquare, X } from 'lucide-react';
import { VISIBLE_TOPICS, UI_COPY } from '../data/topics';
import type { FontScale, PageRoute, TopicId } from '../types/content';

interface SidebarProps {
  activeRoute: PageRoute;
  fontScale: FontScale;
  mobileOpen: boolean;
  canInstall: boolean;
  onSelectOverview: () => void;
  onSelectTopic: (topicId: TopicId) => void;
  onChangeFontScale: (scale: FontScale) => void;
  onInstallApp: () => void;
  onOpenFeedback: () => void;
  onOpenAdmin: () => void;
  onCloseMobile: () => void;
}

const FONT_SCALE_KEYS: FontScale[] = ['sm', 'md', 'lg', 'xl'];
const ADMIN_TAP_THRESHOLD = 5;

export function Sidebar({
  activeRoute,
  fontScale,
  mobileOpen,
  canInstall,
  onSelectOverview,
  onSelectTopic,
  onChangeFontScale,
  onInstallApp,
  onOpenFeedback,
  onOpenAdmin,
  onCloseMobile,
}: SidebarProps) {
  const tapCountRef = useRef(0);
  const resetTimerRef = useRef<number | null>(null);
  const singleTapTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (resetTimerRef.current !== null) {
        window.clearTimeout(resetTimerRef.current);
      }
      if (singleTapTimerRef.current !== null) {
        window.clearTimeout(singleTapTimerRef.current);
      }
    };
  }, []);

  const handleOverviewClick = () => {
    if (singleTapTimerRef.current !== null) {
      window.clearTimeout(singleTapTimerRef.current);
      singleTapTimerRef.current = null;
    }
    if (resetTimerRef.current !== null) {
      window.clearTimeout(resetTimerRef.current);
    }

    tapCountRef.current += 1;

    if (tapCountRef.current >= ADMIN_TAP_THRESHOLD) {
      tapCountRef.current = 0;
      onOpenAdmin();
      onCloseMobile();
      return;
    }

    if (tapCountRef.current === 1) {
      singleTapTimerRef.current = window.setTimeout(() => {
        singleTapTimerRef.current = null;
        onSelectOverview();
        onCloseMobile();
      }, 320);
    }

    resetTimerRef.current = window.setTimeout(() => {
      tapCountRef.current = 0;
      resetTimerRef.current = null;
    }, 1200);
  };

  const handleTopicClick = (topicId: TopicId) => {
    onSelectTopic(topicId);
    onCloseMobile();
  };

  const renderSidebarInner = (isMobile: boolean) => (
    <div className="flex h-full flex-col bg-[#F3EFE6] text-[#1C2421]">
      {/* Compact Brand Header */}
      <div className="flex items-center justify-between gap-2 border-b border-[#E5DFD3] px-4 py-3.5">
        <button
          type="button"
          onClick={handleOverviewClick}
          className="group text-left focus-visible:rounded-md"
        >
          <span className="block text-[20px] font-bold leading-tight tracking-tight text-[#1C2421] group-hover:text-[#0F5C43] transition-colors duration-150">
            {UI_COPY.brandTitle}
          </span>
          <span className="mt-0.5 block text-[12px] font-medium leading-tight text-[#5A6560] group-hover:text-[#0F5C43] transition-colors duration-150">
            {UI_COPY.brandSubtitle}
          </span>
        </button>

        {isMobile && (
          <button
            type="button"
            onClick={onCloseMobile}
            aria-label={UI_COPY.navigation.closeMenu}
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#E5DFD3] bg-[#FAF8F4] text-[#5A6560] hover:border-[#9CC7B4] hover:text-[#1C2421] transition-colors duration-150"
          >
            <X className="h-4 w-4" strokeWidth={2} />
          </button>
        )}
      </div>

      {/* Scrollable Navigation */}
      <div className="flex-1 overflow-y-auto px-3 py-3.5">
        <nav aria-label={UI_COPY.navigation.sidebarLabel}>
          <ul className="space-y-1">
            {VISIBLE_TOPICS.map((topic) => {
              const isActive = activeRoute === topic.id;
              return (
                <li key={topic.id}>
                  <button
                    type="button"
                    onClick={() => handleTopicClick(topic.id)}
                    aria-current={isActive ? 'page' : undefined}
                    className={`flex min-h-[42px] w-full items-center rounded-lg px-3 py-2 text-left text-[15px] leading-snug transition-colors duration-150 ${
                      isActive
                        ? 'bg-[#E8F3EE] font-semibold text-[#0F5C43]'
                        : 'font-normal text-[#1C2421] hover:bg-[#EAE4D8]/80 hover:text-[#0F5C43]'
                    }`}
                  >
                    {topic.title}
                  </button>
                </li>
              );
            })}
          </ul>
        </nav>
      </div>

      {/* Footer Controls: Optional Install Button + Font Size */}
      <div className="space-y-2.5 border-t border-[#E5DFD3] px-3 py-3">
        {canInstall && (
          <button
            type="button"
            onClick={() => {
              onInstallApp();
              onCloseMobile();
            }}
            className="flex min-h-10 w-full items-center justify-center gap-2 rounded-lg border border-[#9CC7B4] bg-[#EAF5F0] px-3 py-2 text-[13px] font-semibold text-[#0F5C43] transition-colors duration-150 hover:border-[#0F5C43] hover:bg-[#E1F1E9]"
          >
            <Download className="h-4 w-4 shrink-0" strokeWidth={2} aria-hidden="true" />
            <span>{UI_COPY.installApp}</span>
          </button>
        )}

        <div>
          <div className="mb-1 px-0.5 text-[11.5px] font-medium text-[#5A6560]">
            {UI_COPY.fontSize.label}
          </div>
          <div
            role="group"
            aria-label={UI_COPY.fontSize.label}
            className="grid grid-cols-4 gap-1 rounded-lg border border-[#E5DFD3] bg-[#EAE4D8]/75 p-1"
          >
            {FONT_SCALE_KEYS.map((scaleKey) => (
              <button
                key={scaleKey}
                type="button"
                onClick={() => onChangeFontScale(scaleKey)}
                aria-pressed={fontScale === scaleKey}
                className={`min-h-[32px] whitespace-nowrap rounded-md px-1.5 py-1 text-[12px] transition-colors duration-150 ${
                  fontScale === scaleKey
                    ? 'bg-white font-semibold text-[#0F5C43] shadow-[0_1px_2px_rgba(28,36,33,0.06)]'
                    : 'font-medium text-[#5A6560] hover:text-[#1C2421]'
                }`}
              >
                {UI_COPY.fontSize.options[scaleKey]}
              </button>
            ))}
          </div>
        </div>

        <div className="rounded-lg border border-[#E5DFD3] bg-[#FAF8F4] p-2.5">
          <p className="text-[12px] leading-snug text-[#5A6560]">
            {UI_COPY.feedback.sidebarPrompt}
          </p>
          <button
            type="button"
            onClick={() => {
              onCloseMobile();
              onOpenFeedback();
            }}
            className="mt-2 flex min-h-9 w-full items-center justify-center gap-1.5 rounded-md border border-[#9CC7B4] bg-[#EAF5F0] px-2.5 py-1.5 text-[12.5px] font-semibold text-[#0F5C43] transition-colors duration-150 hover:border-[#0F5C43] hover:bg-[#E1F1E9]"
          >
           
            <span>{UI_COPY.feedback.buttonLabel}</span>
          </button>
        </div>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop Fixed Sidebar */}
      <aside className="hidden lg:fixed lg:inset-y-0 lg:left-0 lg:z-30 lg:block lg:w-64 lg:border-r lg:border-[#E5DFD3]">
        {renderSidebarInner(false)}
      </aside>

      {/* Mobile Slide-Over Drawer */}
      <div
        className={`fixed inset-0 z-50 lg:hidden transition-opacity duration-200 ${
          mobileOpen ? 'pointer-events-auto opacity-100' : 'pointer-events-none opacity-0'
        }`}
        aria-hidden={!mobileOpen}
      >
        {/* Backdrop */}
        <div
          onClick={onCloseMobile}
          className="absolute inset-0 bg-[#1C2421]/35 backdrop-blur-[1px]"
        />

        {/* Drawer Panel */}
        <aside
          role="dialog"
          aria-modal="true"
          aria-label={UI_COPY.navigation.sidebarLabel}
          className={`relative h-full w-72 max-w-[84vw] border-r border-[#E5DFD3] shadow-xl transition-transform duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] ${
            mobileOpen ? 'translate-x-0' : '-translate-x-full'
          }`}
        >
          {renderSidebarInner(true)}
        </aside>
      </div>
    </>
  );
}
