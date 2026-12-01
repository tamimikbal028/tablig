import { ShieldCheck, X } from 'lucide-react';
import { TOPICS, UI_COPY } from '../data/topics';
import type { FontScale, Language, PageRoute, TopicId } from '../types/content';

interface SidebarProps {
  activeRoute: PageRoute;
  lang: Language;
  fontScale: FontScale;
  mobileOpen: boolean;
  onSelectOverview: () => void;
  onSelectTopic: (topicId: TopicId) => void;
  onChangeLanguage: (lang: Language) => void;
  onChangeFontScale: (scale: FontScale) => void;
  onCloseMobile: () => void;
}

const FONT_SCALE_KEYS: FontScale[] = ['sm', 'md', 'lg', 'xl'];

export function Sidebar({
  activeRoute,
  lang,
  fontScale,
  mobileOpen,
  onSelectOverview,
  onSelectTopic,
  onChangeLanguage,
  onChangeFontScale,
  onCloseMobile,
}: SidebarProps) {
  const handleOverviewClick = () => {
    onSelectOverview();
    onCloseMobile();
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
            {UI_COPY.brandTitle[lang]}
          </span>
          <span className="mt-0.5 block text-[12px] font-medium leading-tight text-[#5A6560] group-hover:text-[#0F5C43] transition-colors duration-150">
            {UI_COPY.brandSubtitle}
          </span>
        </button>

        {isMobile && (
          <button
            type="button"
            onClick={onCloseMobile}
            aria-label={UI_COPY.navigation.closeMenu[lang]}
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#E5DFD3] bg-[#FAF8F4] text-[#5A6560] hover:border-[#9CC7B4] hover:text-[#1C2421] transition-colors duration-150"
          >
            <X className="h-4 w-4" strokeWidth={2} />
          </button>
        )}
      </div>

      {/* Scrollable Navigation + Verification Box */}
      <div className="flex-1 overflow-y-auto px-3 py-3.5">
        <nav aria-label={UI_COPY.navigation.sidebarLabel[lang]}>
          <ul className="space-y-1">
            {TOPICS.map((topic) => {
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
                    {topic.title[lang]}
                  </button>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* Highlighted Attribution / Verification Box */}
        <div className="mt-5 rounded-xl border border-[#9CC7B4] bg-[#EAF5F0] px-3.5 py-3">
          <div className="flex items-center gap-1.5 text-[#0F5C43]">
            <ShieldCheck className="h-4 w-4 shrink-0" strokeWidth={2} aria-hidden="true" />
            <span className="text-[12.5px] font-semibold leading-tight">
              {UI_COPY.verification.heading[lang]}
            </span>
          </div>

          <p className="mt-2 text-[12.5px] leading-[1.65] text-[#1C2421]">
            {lang === 'bn' ? (
              <>
                {UI_COPY.verification.bnBefore}
                <span className="font-semibold text-[#0F5C43]">
                  {UI_COPY.verification.bnHighlight}
                </span>
                {UI_COPY.verification.bnAfter}
              </>
            ) : (
              <>
                {UI_COPY.verification.enBefore}
                <span className="font-semibold text-[#0F5C43]">
                  {UI_COPY.verification.enHighlight}
                </span>
                {UI_COPY.verification.enAfter}
              </>
            )}
          </p>
        </div>
      </div>

      {/* Footer Controls: Font Size + Language Switcher */}
      <div className="space-y-2.5 border-t border-[#E5DFD3] px-3 py-3">
        <div>
          <div className="mb-1 px-0.5 text-[11.5px] font-medium text-[#5A6560]">
            {UI_COPY.fontSize.label[lang]}
          </div>
          <div
            role="group"
            aria-label={UI_COPY.fontSize.label[lang]}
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
                {UI_COPY.fontSize.options[scaleKey][lang]}
              </button>
            ))}
          </div>
        </div>

        <div
          role="group"
          aria-label={UI_COPY.language.ariaLabel[lang]}
          className="grid grid-cols-2 gap-1 rounded-lg border border-[#E5DFD3] bg-[#EAE4D8]/75 p-1"
        >
          <button
            type="button"
            onClick={() => onChangeLanguage('bn')}
            aria-pressed={lang === 'bn'}
            className={`min-h-[36px] whitespace-nowrap rounded-md px-3 py-1.5 text-[13.5px] transition-colors duration-150 ${
              lang === 'bn'
                ? 'bg-white font-semibold text-[#0F5C43] shadow-[0_1px_2px_rgba(28,36,33,0.06)]'
                : 'font-medium text-[#5A6560] hover:text-[#1C2421]'
            }`}
          >
            {UI_COPY.language.bnLabel}
          </button>
          <button
            type="button"
            onClick={() => onChangeLanguage('en')}
            aria-pressed={lang === 'en'}
            className={`min-h-[36px] whitespace-nowrap rounded-md px-3 py-1.5 text-[13.5px] transition-colors duration-150 ${
              lang === 'en'
                ? 'bg-white font-semibold text-[#0F5C43] shadow-[0_1px_2px_rgba(28,36,33,0.06)]'
                : 'font-medium text-[#5A6560] hover:text-[#1C2421]'
            }`}
          >
            {UI_COPY.language.enLabel}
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
          aria-label={UI_COPY.navigation.sidebarLabel[lang]}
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
