import { Menu } from 'lucide-react';
import { UI_COPY } from '../data/topics';
import type { Language } from '../types/content';

interface PageHeaderProps {
  title: string;
  lang: Language;
  onOpenMenu: () => void;
  maxWidthClass?: string;
}

export function PageHeader({
  title,
  lang,
  onOpenMenu,
  maxWidthClass = 'max-w-3xl',
}: PageHeaderProps) {
  return (
    <header className="fixed top-0 left-0 right-0 z-20 flex h-16 items-center bg-[#FAF8F4]/95 px-4 backdrop-blur-sm sm:px-8 lg:static lg:mb-8 lg:h-auto lg:bg-transparent lg:px-0 lg:backdrop-blur-none">
      <div className={`mx-auto flex w-full items-center gap-3.5 ${maxWidthClass}`}>
        <button
          type="button"
          onClick={onOpenMenu}
          aria-label={UI_COPY.navigation.openMenu[lang]}
          className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#E5DFD3] bg-white text-[#1C2421] transition-colors duration-150 hover:border-[#9CC7B4] hover:text-[#0F5C43] lg:hidden"
        >
          <Menu className="h-5 w-5" strokeWidth={1.85} aria-hidden="true" />
        </button>

        <h1 className="min-w-0 truncate text-[24px] font-bold leading-snug tracking-tight text-[#1C2421] sm:text-[30px] lg:whitespace-normal lg:text-[32px]">
          {title}
        </h1>
      </div>
    </header>
  );
}
