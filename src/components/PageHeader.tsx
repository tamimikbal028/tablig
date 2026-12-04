import { Menu } from 'lucide-react';
import { UI_COPY } from '../data/topics';

interface PageHeaderProps {
  title: string;
  onOpenMenu: () => void;
  maxWidthClass?: string;
}

export function PageHeader({
  title,
  onOpenMenu,
  maxWidthClass = 'max-w-3xl',
}: PageHeaderProps) {
  return (
    <header className="fixed top-0 left-0 right-0 z-20 flex h-14 transform-gpu items-center border-b border-[#E5DFD3] bg-[#FAF8F4] px-4 sm:px-8 lg:static lg:mb-4 lg:h-auto lg:transform-none lg:border-b-0 lg:bg-transparent lg:px-0">
      <div className={`mx-auto flex w-full items-center gap-2.5 sm:gap-3 ${maxWidthClass}`}>
        <button
          type="button"
          onClick={onOpenMenu}
          aria-label={UI_COPY.navigation.openMenu}
          className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#E5DFD3] bg-white text-[#1C2421] transition-colors duration-150 hover:border-[#9CC7B4] hover:text-[#0F5C43] lg:hidden"
        >
          <Menu className="h-5 w-5" strokeWidth={1.85} aria-hidden="true" />
        </button>

        <h1 className="min-w-0 truncate text-[22px] font-bold leading-snug tracking-tight text-[#1C2421] sm:text-[28px] lg:whitespace-normal lg:text-[30px]">
          {title}
        </h1>
      </div>
    </header>
  );
}
