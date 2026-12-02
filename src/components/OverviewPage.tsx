import { ArrowRight } from 'lucide-react';
import { VISIBLE_TOPICS, UI_COPY } from '../data/topics';
import type { Language, TopicId } from '../types/content';
import { formatBadgeNumber } from '../utils/formatters';
import { PageHeader } from './PageHeader';

interface OverviewPageProps {
  lang: Language;
  onSelectTopic: (topicId: TopicId) => void;
  onOpenMenu: () => void;
}

export function OverviewPage({ lang, onSelectTopic, onOpenMenu }: OverviewPageProps) {
  return (
    <div className="mx-auto w-full max-w-3xl">
      <PageHeader
        title={UI_COPY.brandTitle[lang]}
        lang={lang}
        onOpenMenu={onOpenMenu}
        maxWidthClass="max-w-3xl"
      />

      <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
        {VISIBLE_TOPICS.map((topic) => (
          <button
            key={topic.id}
            type="button"
            onClick={() => onSelectTopic(topic.id)}
            className="group flex min-h-[54px] w-full items-center justify-between gap-3 rounded-xl border border-[#E5DFD3] bg-white px-4 py-2.5 text-left transition-colors duration-150 hover:border-[#9CC7B4] hover:bg-[#FCFDFC]"
          >
            <span className="flex min-w-0 items-center gap-3">
              <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-md border border-[#9CC7B4] bg-[#E6F3EC] text-[12.5px] font-semibold tabular-nums text-[#0F5C43]">
                {formatBadgeNumber(topic.order, lang)}
              </span>
              <span className="text-[15.5px] font-semibold leading-snug text-[#1C2421] transition-colors duration-150 group-hover:text-[#0F5C43]">
                {topic.title[lang]}
              </span>
            </span>

            <ArrowRight
              className="h-4 w-4 shrink-0 text-[#5A6560] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:text-[#0F5C43]"
              strokeWidth={1.9}
              aria-hidden="true"
            />
          </button>
        ))}
      </div>
    </div>
  );
}
