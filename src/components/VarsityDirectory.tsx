import { useMemo, useState } from 'react';
import { Check, Copy, MapPin, Phone, Search, X } from 'lucide-react';
import { CONTACTS_UI_COPY, VARSITY_DIRECTORY } from '../data/varsityContacts';
import type { Language } from '../types/content';
import { formatBadgeNumber } from '../utils/formatters';

interface VarsityDirectoryProps {
  lang: Language;
}

/**
 * Renders a searchable directory of university Tabligh coordinators with
 * one-tap call and copy actions, styled to match the app's reading surface.
 */
export function VarsityDirectory({ lang }: VarsityDirectoryProps) {
  const [query, setQuery] = useState('');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const filteredGroups = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    if (!normalized) {
      return VARSITY_DIRECTORY;
    }

    return VARSITY_DIRECTORY.filter((group) => {
      const groupMatches =
        group.university.bn.toLowerCase().includes(normalized) ||
        group.university.en.toLowerCase().includes(normalized) ||
        group.shortCode.toLowerCase().includes(normalized) ||
        group.location.bn.toLowerCase().includes(normalized) ||
        group.location.en.toLowerCase().includes(normalized);

      if (groupMatches) {
        return true;
      }

      return group.contacts.some(
        (contact) =>
          contact.name.bn.toLowerCase().includes(normalized) ||
          contact.name.en.toLowerCase().includes(normalized) ||
          (contact.department?.bn.toLowerCase().includes(normalized) ?? false) ||
          (contact.department?.en.toLowerCase().includes(normalized) ?? false) ||
          contact.phone.replace(/\D/g, '').includes(normalized.replace(/\D/g, '') || normalized)
      );
    });
  }, [query]);

  const handleCopyPhone = async (contactId: string, phone: string) => {
    const rawNumber = phone.replace(/[^\d+]/g, '');
    try {
      await navigator.clipboard.writeText(rawNumber);
      setCopiedId(contactId);
      window.setTimeout(() => {
        setCopiedId((prev) => (prev === contactId ? null : prev));
      }, 1800);
    } catch {
      // Ignore clipboard permission errors in restricted contexts
    }
  };

  return (
    <div className="space-y-4 sm:space-y-5">
      {/* Search Bar */}
      <div className="relative">
        <Search
          className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#5A6560]"
          strokeWidth={1.9}
          aria-hidden="true"
        />
        <input
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder={CONTACTS_UI_COPY.searchPlaceholder[lang]}
          aria-label={CONTACTS_UI_COPY.searchPlaceholder[lang]}
          className="min-h-11 w-full rounded-xl border border-[#E5DFD3] bg-white py-2.5 pr-10 pl-10 text-[15px] text-[#1C2421] placeholder:text-[#5A6560]/80 transition-colors duration-150 focus:border-[#0F5C43] focus:outline-none"
        />
        {query && (
          <button
            type="button"
            onClick={() => setQuery('')}
            aria-label={CONTACTS_UI_COPY.clearSearch[lang]}
            className="absolute top-1/2 right-2 inline-flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-lg text-[#5A6560] transition-colors duration-150 hover:bg-[#F3EFE6] hover:text-[#1C2421]"
          >
            <X className="h-4 w-4" strokeWidth={2} />
          </button>
        )}
      </div>

      {/* University Contact Cards */}
      {filteredGroups.length > 0 ? (
        <div className="space-y-4 sm:space-y-5">
          {filteredGroups.map((group, idx) => (
            <section
              key={group.id}
              className="overflow-hidden rounded-xl border border-[#E5DFD3] bg-white"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#D6E6DE] bg-[#F6FAF8] px-5 py-3.5">
                <div className="flex min-w-0 items-center gap-3">
                  <span className="inline-flex h-8 min-w-8.5 shrink-0 items-center justify-center rounded-lg border border-[#9CC7B4] bg-[#E6F3EC] px-2 text-[13.5px] font-semibold tabular-nums text-[#0F5C43]">
                    {formatBadgeNumber(idx + 1, lang)}
                  </span>
                  <h2 className="text-[calc(17.5px*var(--reading-scale))] font-semibold leading-snug text-[#1C2421] sm:text-[calc(18.5px*var(--reading-scale))]">
                    {group.university[lang]}
                  </h2>
                </div>

                <span className="inline-flex items-center gap-1 text-[13px] font-medium text-[#5A6560]">
                  <MapPin className="h-3.5 w-3.5 shrink-0 text-[#0F5C43]" strokeWidth={1.9} aria-hidden="true" />
                  <span>{group.location[lang]}</span>
                </span>
              </div>

              <div className="divide-y divide-[#EFEBE2]">
                {group.contacts.map((contact) => {
                  const isCopied = copiedId === contact.id;
                  const telHref = `tel:${contact.phone.replace(/[^\d+]/g, '')}`;

                  return (
                    <div
                      key={contact.id}
                      className="flex flex-col gap-3 px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6"
                    >
                      <div className="min-w-0">
                        <div className="text-[calc(16px*var(--reading-scale))] font-semibold leading-snug text-[#1C2421]">
                          {contact.name[lang]}
                        </div>
                        {contact.department && (
                          <div className="mt-0.5 text-[calc(13.5px*var(--reading-scale))] leading-snug text-[#5A6560]">
                            {contact.department[lang]}
                          </div>
                        )}
                        <div
                          dir="ltr"
                          className="mt-1.5 inline-block text-[calc(15px*var(--reading-scale))] font-medium tabular-nums tracking-wide text-[#0F5C43]"
                        >
                          {contact.phone}
                        </div>
                      </div>

                      <div className="flex shrink-0 items-center gap-2">
                        <button
                          type="button"
                          onClick={() => handleCopyPhone(contact.id, contact.phone)}
                          className="inline-flex min-h-10 items-center gap-1.5 rounded-lg border border-[#E5DFD3] bg-[#FAF8F4] px-3 py-1.5 text-[13.5px] font-medium text-[#1C2421] transition-colors duration-150 hover:border-[#9CC7B4] hover:text-[#0F5C43]"
                        >
                          {isCopied ? (
                            <Check className="h-4 w-4 shrink-0 text-[#0F5C43]" strokeWidth={2} aria-hidden="true" />
                          ) : (
                            <Copy className="h-4 w-4 shrink-0 text-[#5A6560]" strokeWidth={1.9} aria-hidden="true" />
                          )}
                          <span>
                            {isCopied ? CONTACTS_UI_COPY.copiedLabel[lang] : CONTACTS_UI_COPY.copyLabel[lang]}
                          </span>
                        </button>

                        <a
                          href={telHref}
                          className="inline-flex min-h-10 items-center gap-1.5 rounded-lg border border-[#9CC7B4] bg-[#EAF5F0] px-3.5 py-1.5 text-[13.5px] font-semibold text-[#0F5C43] transition-colors duration-150 hover:border-[#0F5C43] hover:bg-[#E1F1E9]"
                        >
                          <Phone className="h-4 w-4 shrink-0" strokeWidth={2} aria-hidden="true" />
                          <span>{CONTACTS_UI_COPY.callLabel[lang]}</span>
                        </a>
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>
          ))}
        </div>
      ) : (
        <div className="rounded-xl border border-[#E5DFD3] bg-white px-5 py-8 text-center sm:px-6">
          <p className="text-[16px] font-semibold text-[#1C2421]">
            {CONTACTS_UI_COPY.emptyTitle[lang]}
          </p>
          <p className="mt-1.5 text-[14px] text-[#5A6560]">
            {CONTACTS_UI_COPY.emptySubtitle[lang]}
          </p>
          <button
            type="button"
            onClick={() => setQuery('')}
            className="mt-4 inline-flex min-h-10 items-center rounded-lg border border-[#9CC7B4] bg-[#EAF5F0] px-4 py-1.5 text-[14px] font-semibold text-[#0F5C43] transition-colors duration-150 hover:border-[#0F5C43]"
          >
            {CONTACTS_UI_COPY.resetButton[lang]}
          </button>
        </div>
      )}
    </div>
  );
}
