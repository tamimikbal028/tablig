import { useEffect, useState } from 'react';
import { ArrowLeft, ArrowRight, ChevronDown } from 'lucide-react';
import { VISIBLE_TOPICS, UI_COPY } from '../data/topics';
import type { TopicData, TopicId } from '../types/content';
import { formatBadgeNumber, formatNumber } from '../utils/formatters';
import { PageHeader } from './PageHeader';
import { MicrobusDirectory } from './MicrobusDirectory';
import { SamanaDirectory } from './SamanaDirectory';
import { VarsityDirectory } from './VarsityDirectory';

interface TopicPageProps {
  topic: TopicData;
  onSelectOverview: () => void;
  onSelectTopic: (topicId: TopicId) => void;
  onOpenMenu: () => void;
}

export function TopicPage({
  topic,
  onSelectOverview,
  onSelectTopic,
  onOpenMenu,
}: TopicPageProps) {
  const currentIndex = VISIBLE_TOPICS.findIndex((item) => item.id === topic.id);
  const prevTopic = currentIndex > 0 ? VISIBLE_TOPICS[currentIndex - 1] : null;
  const nextTopic =
    currentIndex >= 0 && currentIndex < VISIBLE_TOPICS.length - 1
      ? VISIBLE_TOPICS[currentIndex + 1]
      : null;

  const isCollapsible = Boolean(topic.collapsibleCards);
  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>({});

  useEffect(() => {
    setExpandedIds({});
  }, [topic.id]);

  const toggleSection = (sectionId: string) => {
    setExpandedIds((prev) => ({
      ...prev,
      [sectionId]: !prev[sectionId],
    }));
  };

  const allExpanded =
    isCollapsible &&
    topic.sections.length > 0 &&
    topic.sections.every((section) => Boolean(expandedIds[section.id]));

  const handleToggleAll = () => {
    if (allExpanded) {
      setExpandedIds({});
      return;
    }
    const nextState: Record<string, boolean> = {};
    for (const section of topic.sections) {
      nextState[section.id] = true;
    }
    setExpandedIds(nextState);
  };

  const isHeadingOnlyList =
    !isCollapsible &&
    topic.sections.length > 0 &&
    topic.sections.every((section) => {
      const hasGroups = (section.groups?.length ?? 0) > 0;
      const hasParagraphs = (section.paragraphs?.length ?? 0) > 0;
      return Boolean(section.heading) && !hasGroups && !hasParagraphs;
    });

  const showExpandToggle = isCollapsible && topic.sections.length > 1;

  return (
    <article className="mx-auto w-full max-w-3xl">
      <PageHeader title={topic.title} onOpenMenu={onOpenMenu} />

      {showExpandToggle && (
        <div className="mb-3.5 flex justify-end">
          <button
            type="button"
            onClick={handleToggleAll}
            className="inline-flex min-h-[36px] items-center rounded-lg px-2.5 py-1 text-[13.5px] font-medium text-[#0F5C43] transition-colors duration-150 hover:bg-[#EAF5F0]"
          >
            {allExpanded
              ? UI_COPY.navigation.collapseAll
              : UI_COPY.navigation.expandAll}
          </button>
        </div>
      )}

      {topic.intro && topic.intro.length > 0 && (
        <div className="mb-5 rounded-xl border border-[#E5DFD3] bg-white px-5 py-5 sm:mb-6 sm:px-6 sm:py-6">
          <div className="space-y-3.5 text-[calc(15.5px*var(--reading-scale))] leading-[1.9] text-[#1C2421] sm:text-[calc(16px*var(--reading-scale))]">
            {topic.intro.map((paragraph, idx) => (
              <p key={idx}>{paragraph}</p>
            ))}
          </div>
        </div>
      )}

      {topic.note && (
        <div className="mb-5 rounded-xl border border-[#9CC7B4] bg-[#EAF5F0] px-5 py-4 sm:mb-6 sm:px-6">
          <p className="text-[calc(14.5px*var(--reading-scale))] font-medium leading-[1.8] text-[#0F5C43] sm:text-[calc(15px*var(--reading-scale))]">
            {topic.note}
          </p>
        </div>
      )}

      {topic.sections.length > 0 &&
        (isHeadingOnlyList ? (
          <div className="overflow-hidden rounded-xl border border-[#E5DFD3] bg-white">
            <div className="grid grid-cols-1 sm:grid-cols-2">
              {topic.sections.map((section, idx) => {
                const isLastMobile = idx === topic.sections.length - 1;
                const lastDesktopRowStart =
                  topic.sections.length % 2 === 0
                    ? topic.sections.length - 2
                    : topic.sections.length - 1;
                const isLastDesktopRow = idx >= lastDesktopRowStart;
                const isLeftColumn = idx % 2 === 0;

                return (
                  <div
                    key={section.id}
                    className={`flex items-center gap-3 px-4 py-2.5 ${
                      !isLastMobile ? 'border-b border-[#EFEBE2]' : ''
                    } ${isLastDesktopRow ? 'sm:border-b-0' : 'sm:border-b sm:border-[#EFEBE2]'} ${
                      isLeftColumn ? 'sm:border-r sm:border-[#EFEBE2]' : ''
                    }`}
                  >
                    <span className="inline-flex h-7 min-w-[30px] shrink-0 items-center justify-center rounded-md border border-[#9CC7B4] bg-[#E6F3EC] px-1.5 text-[12.5px] font-semibold tabular-nums text-[#0F5C43]">
                      {formatBadgeNumber(section.number)}
                    </span>
                    {section.heading && (
                      <h2 className="text-[calc(15px*var(--reading-scale))] font-medium leading-snug text-[#1C2421]">
                        {section.heading}
                      </h2>
                    )}
                  </div>
                );
              })}
              {topic.sections.length % 2 === 1 && (
                <div aria-hidden="true" className="hidden bg-white sm:block" />
              )}
            </div>
          </div>
        ) : (
          <div className="space-y-4 sm:space-y-5">
            {topic.sections.map((section) => {
              const paragraphs = section.paragraphs ?? [];
              const groups = section.groups ?? [];
              const hasContent = groups.length > 0 || paragraphs.length > 0;
              const isExpanded = !isCollapsible || Boolean(expandedIds[section.id]);
              const contentId = `${section.id}-content`;

              return (
                <section
                  key={section.id}
                  className="overflow-hidden rounded-xl border border-[#E5DFD3] bg-white"
                >
                  {isCollapsible ? (
                    <button
                      type="button"
                      onClick={() => toggleSection(section.id)}
                      aria-expanded={isExpanded}
                      aria-controls={contentId}
                      className={`flex min-h-[64px] w-full items-center justify-between gap-3 px-5 py-3.5 text-left transition-colors duration-150 ${
                        isExpanded
                          ? 'border-b border-[#D6E6DE] bg-[#F6FAF8]'
                          : 'bg-white hover:bg-[#F6FAF8]'
                      }`}
                    >
                      <span className="flex min-w-0 items-center gap-3">
                        <span className="inline-flex h-8 min-w-[34px] shrink-0 items-center justify-center rounded-lg border border-[#9CC7B4] bg-[#E6F3EC] px-2 text-[13.5px] font-semibold tabular-nums text-[#0F5C43]">
                          {formatBadgeNumber(section.number)}
                        </span>
                        {section.heading && (
                          <h2 className="text-[calc(18px*var(--reading-scale))] font-semibold leading-snug text-[#1C2421] sm:text-[calc(19px*var(--reading-scale))]">
                            {section.heading}
                          </h2>
                        )}
                      </span>

                      <ChevronDown
                        className={`h-5 w-5 shrink-0 text-[#0F5C43] transition-transform duration-150 ${
                          isExpanded ? 'rotate-180' : ''
                        }`}
                        strokeWidth={1.9}
                        aria-hidden="true"
                      />
                    </button>
                  ) : (
                    <div className="flex items-center gap-3 border-b border-[#D6E6DE] bg-[#F6FAF8] px-5 py-3.5">
                      <span className="inline-flex h-8 min-w-[34px] shrink-0 items-center justify-center rounded-lg border border-[#9CC7B4] bg-[#E6F3EC] px-2 text-[13.5px] font-semibold tabular-nums text-[#0F5C43]">
                        {formatBadgeNumber(section.number)}
                      </span>
                      {section.heading && (
                        <h2 className="text-[calc(18px*var(--reading-scale))] font-semibold leading-snug text-[#1C2421] sm:text-[calc(19px*var(--reading-scale))]">
                          {section.heading}
                        </h2>
                      )}
                    </div>
                  )}

                  {isExpanded && (
                    <div
                      id={contentId}
                      className={
                        hasContent
                          ? 'px-5 py-5 sm:px-6 sm:py-6'
                          : 'min-h-[112px] px-5 py-6 sm:px-6 sm:py-7'
                      }
                    >
                      {groups.length > 0 && (
                        <div className="divide-y divide-[#E5DFD3]">
                          {groups.map((group, groupIdx) => (
                            <div
                              key={groupIdx}
                              className={`space-y-5 ${groupIdx > 0 ? 'pt-6' : ''} ${
                                groupIdx < groups.length - 1 ? 'pb-6' : ''
                              }`}
                            >
                              {group.parts.map((part, partIdx) => (
                                <div key={partIdx}>
                                  <h3 className="mb-2 text-[calc(14.5px*var(--reading-scale))] font-semibold leading-snug text-[#0F5C43]">
                                    {part.label}
                                  </h3>

                                  {part.body && (
                                    <p className="text-[calc(15.5px*var(--reading-scale))] leading-[1.88] text-[#1C2421] sm:text-[calc(16px*var(--reading-scale))]">
                                      {part.body}
                                    </p>
                                  )}

                                  {part.paragraphs && part.paragraphs.length > 0 && (
                                    <div className="space-y-3.5 text-[calc(15.5px*var(--reading-scale))] leading-[1.88] text-[#1C2421] sm:text-[calc(16px*var(--reading-scale))]">
                                      {part.paragraphs.map((paragraph, pIdx) => (
                                        <p key={pIdx}>{paragraph}</p>
                                      ))}
                                    </div>
                                  )}

                                  {part.items && part.items.length > 0 && (
                                    <ol className="space-y-2.5">
                                      {part.items.map((item, itemIdx) => (
                                        <li
                                          key={itemIdx}
                                          className="flex items-start gap-2.5 text-[calc(15.5px*var(--reading-scale))] leading-[1.88] text-[#1C2421] sm:text-[calc(16px*var(--reading-scale))]"
                                        >
                                          <span className="min-w-[22px] shrink-0 font-semibold tabular-nums text-[#0F5C43]">
                                            {formatNumber(itemIdx + 1)})
                                          </span>
                                          <span>{item}</span>
                                        </li>
                                      ))}
                                    </ol>
                                  )}
                                </div>
                              ))}
                            </div>
                          ))}
                        </div>
                      )}

                      {paragraphs.length > 0 && (
                        <div className="space-y-3.5 text-[calc(16px*var(--reading-scale))] leading-[1.85] text-[#1C2421]">
                          {paragraphs.map((paragraph, idx) => (
                            <p key={idx}>{paragraph}</p>
                          ))}
                        </div>
                      )}
                    </div>
                  )}
                </section>
              );
            })}
          </div>
        ))}

      {topic.id === 'samana' && <SamanaDirectory />}

      {topic.id === 'microbus-contacts' && <MicrobusDirectory />}

      {topic.id === 'varsity-contacts' && <VarsityDirectory />}

      {topic.actionLink && (
        <div className="mt-6">
          <button
            type="button"
            onClick={() => onSelectTopic(topic.actionLink!.targetTopicId)}
            className="group inline-flex min-h-[44px] items-center gap-2.5 rounded-xl border border-[#9CC7B4] bg-[#EAF5F0] px-5 py-2.5 text-[15px] font-semibold text-[#0F5C43] transition-colors duration-150 hover:border-[#0F5C43] hover:bg-[#E1F1E9]"
          >
            <span>{topic.actionLink.label}</span>
            <ArrowRight
              className="h-4 w-4 shrink-0 transition-transform duration-150 group-hover:translate-x-0.5"
              strokeWidth={2}
              aria-hidden="true"
            />
          </button>
        </div>
      )}

      {/* Bottom Topic Navigation */}
      <nav
        aria-label={UI_COPY.navigation.sidebarLabel}
        className="mt-10 flex flex-wrap items-center justify-between gap-3 border-t border-[#E5DFD3] pt-6"
      >
        {prevTopic ? (
          <button
            type="button"
            onClick={() => onSelectTopic(prevTopic.id)}
            className="group inline-flex min-h-[42px] items-center gap-2 rounded-lg border border-[#E5DFD3] bg-white px-4 py-2 text-[14.5px] font-medium text-[#1C2421] transition-colors duration-150 hover:border-[#9CC7B4] hover:text-[#0F5C43]"
          >
            <ArrowLeft
              className="h-4 w-4 shrink-0 text-[#5A6560] transition-transform duration-150 group-hover:-translate-x-0.5 group-hover:text-[#0F5C43]"
              strokeWidth={1.9}
              aria-hidden="true"
            />
            <span className="whitespace-nowrap">{prevTopic.title}</span>
          </button>
        ) : (
          <button
            type="button"
            onClick={onSelectOverview}
            className="group inline-flex min-h-[42px] items-center gap-2 rounded-lg border border-[#E5DFD3] bg-white px-4 py-2 text-[14.5px] font-medium text-[#1C2421] transition-colors duration-150 hover:border-[#9CC7B4] hover:text-[#0F5C43]"
          >
            <ArrowLeft
              className="h-4 w-4 shrink-0 text-[#5A6560] transition-transform duration-150 group-hover:-translate-x-0.5 group-hover:text-[#0F5C43]"
              strokeWidth={1.9}
              aria-hidden="true"
            />
            <span className="whitespace-nowrap">{UI_COPY.navigation.backToOverview}</span>
          </button>
        )}

        {nextTopic ? (
          <button
            type="button"
            onClick={() => onSelectTopic(nextTopic.id)}
            className="group ml-auto inline-flex min-h-[42px] items-center gap-2 rounded-lg border border-[#E5DFD3] bg-white px-4 py-2 text-[14.5px] font-medium text-[#1C2421] transition-colors duration-150 hover:border-[#9CC7B4] hover:text-[#0F5C43]"
          >
            <span className="whitespace-nowrap">{nextTopic.title}</span>
            <ArrowRight
              className="h-4 w-4 shrink-0 text-[#5A6560] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:text-[#0F5C43]"
              strokeWidth={1.9}
              aria-hidden="true"
            />
          </button>
        ) : (
          <button
            type="button"
            onClick={onSelectOverview}
            className="group ml-auto inline-flex min-h-[42px] items-center gap-2 rounded-lg border border-[#E5DFD3] bg-white px-4 py-2 text-[14.5px] font-medium text-[#1C2421] transition-colors duration-150 hover:border-[#9CC7B4] hover:text-[#0F5C43]"
          >
            <span className="whitespace-nowrap">{UI_COPY.navigation.backToOverview}</span>
            <ArrowRight
              className="h-4 w-4 shrink-0 text-[#5A6560] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:text-[#0F5C43]"
              strokeWidth={1.9}
              aria-hidden="true"
            />
          </button>
        )}
      </nav>
    </article>
  );
}
