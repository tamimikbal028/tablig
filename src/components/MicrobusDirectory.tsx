import { useCallback, useEffect, useMemo, useState } from 'react';
import { Check, Copy, MapPin, Phone, RefreshCw, Search, X } from 'lucide-react';
import { isSupabaseConfigured, supabase } from '../lib/supabase';
import type { MicrobusContact } from '../types/content';
import { formatBadgeNumber, toBengaliDigits } from '../utils/formatters';

const MICROBUS_CACHE_KEY = 'tablig_microbus_cache';

function saveMicrobusCache(contacts: MicrobusContact[]): void {
  try {
    window.localStorage.setItem(MICROBUS_CACHE_KEY, JSON.stringify(contacts));
  } catch {
    // Ignore storage quota/restriction errors
  }
}

function loadMicrobusCache(): MicrobusContact[] {
  try {
    const raw = window.localStorage.getItem(MICROBUS_CACHE_KEY);
    if (!raw) {
      return [];
    }
    const parsed = JSON.parse(raw) as unknown;
    return Array.isArray(parsed) ? (parsed as MicrobusContact[]) : [];
  } catch {
    return [];
  }
}

/**
 * Public searchable directory of microbus/transport contacts grouped by
 * Markaz or area, backed by Supabase with offline localStorage cache fallback.
 */
export function MicrobusDirectory() {
  const [contacts, setContacts] = useState<MicrobusContact[]>(loadMicrobusCache);
  const [loading, setLoading] = useState(false);
  const [isOfflineCache, setIsOfflineCache] = useState(false);
  const [errorText, setErrorText] = useState('');
  const [query, setQuery] = useState('');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const loadContacts = useCallback(async () => {
    if (typeof navigator !== 'undefined' && !navigator.onLine) {
      const cached = loadMicrobusCache();
      setContacts(cached);
      setIsOfflineCache(cached.length > 0);
      setErrorText(
        cached.length > 0
          ? ''
          : 'এই মুহূর্তে ইন্টারনেট সংযোগ নেই। অনলাইনে এসে নম্বরগুলো লোড করুন।'
      );
      return;
    }

    if (!isSupabaseConfigured || !supabase) {
      setErrorText('Supabase সংযোগ এখনো কনফিগার করা হয়নি।');
      return;
    }

    setLoading(true);
    setErrorText('');
    setIsOfflineCache(false);

    const { data, error } = await supabase
      .from('microbus_contacts')
      .select('*')
      .order('area', { ascending: true })
      .order('created_at', { ascending: false });

    setLoading(false);

    if (error) {
      const cached = loadMicrobusCache();
      if (cached.length > 0) {
        setContacts(cached);
        setIsOfflineCache(true);
      } else {
        setErrorText(`তথ্য লোড করা যায়নি (${error.message})`);
      }
      return;
    }

    const list = (data ?? []) as MicrobusContact[];
    setContacts(list);
    saveMicrobusCache(list);
  }, []);

  useEffect(() => {
    void loadContacts();
  }, [loadContacts]);

  const filteredContacts = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    if (!normalized) {
      return contacts;
    }
    const numericQuery = normalized.replace(/\D/g, '');

    return contacts.filter((item) => {
      const textMatch =
        item.area.toLowerCase().includes(normalized) ||
        item.driver_name.toLowerCase().includes(normalized) ||
        (item.vehicle_info?.toLowerCase().includes(normalized) ?? false) ||
        (item.notes?.toLowerCase().includes(normalized) ?? false);

      if (textMatch) {
        return true;
      }

      if (numericQuery) {
        return item.phone.replace(/\D/g, '').includes(numericQuery);
      }

      return item.phone.toLowerCase().includes(normalized);
    });
  }, [contacts, query]);

  const groupedByArea = useMemo(() => {
    const map = new Map<string, { area: string; items: MicrobusContact[] }>();

    for (const item of filteredContacts) {
      const label = item.area.trim();
      const key = label.toLowerCase();
      const existing = map.get(key);
      if (existing) {
        existing.items.push(item);
      } else {
        map.set(key, { area: label, items: [item] });
      }
    }

    return Array.from(map.values());
  }, [filteredContacts]);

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
      {/* Search + Refresh Row */}
      <div className="flex items-center gap-2">
        <div className="relative flex-1">
          <Search
            className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#5A6560]"
            strokeWidth={1.9}
            aria-hidden="true"
          />
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="মারকাজ, এলাকা, গাড়ির ধরন বা নাম দিয়ে খুঁজুন..."
            aria-label="মারকাজ, এলাকা, গাড়ির ধরন বা নাম দিয়ে খুঁজুন"
            className="min-h-11 w-full rounded-xl border border-[#E5DFD3] bg-white py-2.5 pr-10 pl-10 text-[15px] text-[#1C2421] placeholder:text-[#5A6560]/80 transition-colors duration-150 focus:border-[#0F5C43] focus:outline-none"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              aria-label="ক্লিয়ার করুন"
              className="absolute top-1/2 right-2 inline-flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-lg text-[#5A6560] transition-colors duration-150 hover:bg-[#F3EFE6] hover:text-[#1C2421]"
            >
              <X className="h-4 w-4" strokeWidth={2} />
            </button>
          )}
        </div>

        <button
          type="button"
          disabled={loading}
          onClick={() => void loadContacts()}
          aria-label="তালিকা রিফ্রেশ করুন"
          className="inline-flex min-h-11 shrink-0 items-center gap-1.5 rounded-xl border border-[#E5DFD3] bg-white px-3.5 py-2 text-[13.5px] font-medium text-[#1C2421] transition-colors duration-150 hover:border-[#9CC7B4] hover:text-[#0F5C43] disabled:opacity-60"
        >
          <RefreshCw
            className={`h-4 w-4 shrink-0 ${loading ? 'animate-spin' : ''}`}
            strokeWidth={2}
            aria-hidden="true"
          />
          <span className="hidden sm:inline">রিফ্রেশ</span>
        </button>
      </div>

      {isOfflineCache && (
        <div className="rounded-xl border border-[#E5DFD3] bg-[#F3EFE6] px-4 py-3 text-[13.5px] text-[#5A6560]">
          অফলাইনে সংরক্ষিত তালিকা দেখানো হচ্ছে।
        </div>
      )}

      {errorText && (
        <p
          role="alert"
          className="rounded-xl border border-[#E5C5C0] bg-[#FDF4F3] px-4 py-3 text-[13.5px] text-[#8C2D25]"
        >
          {errorText}
        </p>
      )}

      {/* Contact Groups */}
      {loading && contacts.length === 0 ? (
        <div className="rounded-xl border border-[#E5DFD3] bg-white px-5 py-8 text-center text-[15px] text-[#5A6560]">
          তথ্য লোড হচ্ছে...
        </div>
      ) : contacts.length === 0 ? (
        <div className="rounded-xl border border-[#E5DFD3] bg-white px-5 py-8 text-center text-[15px] text-[#5A6560]">
          এখনো কোনো মাইক্রোবাসের নম্বর যোগ করা হয়নি।
        </div>
      ) : groupedByArea.length === 0 ? (
        <div className="rounded-xl border border-[#E5DFD3] bg-white px-5 py-8 text-center sm:px-6">
          <p className="text-[16px] font-semibold text-[#1C2421]">কোনো মিল পাওয়া যায়নি</p>
          <p className="mt-1.5 text-[14px] text-[#5A6560]">
            অন্য মারকাজ, এলাকা বা গাড়ির ধরন লিখে খুঁজে দেখুন।
          </p>
          <button
            type="button"
            onClick={() => setQuery('')}
            className="mt-4 inline-flex min-h-10 items-center rounded-lg border border-[#9CC7B4] bg-[#EAF5F0] px-4 py-1.5 text-[14px] font-semibold text-[#0F5C43] transition-colors duration-150 hover:border-[#0F5C43]"
          >
            সব দেখুন
          </button>
        </div>
      ) : (
        <div className="space-y-4 sm:space-y-5">
          {groupedByArea.map((group, idx) => (
            <section
              key={group.area}
              className="overflow-hidden rounded-xl border border-[#E5DFD3] bg-white"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#D6E6DE] bg-[#F6FAF8] px-5 py-3.5">
                <div className="flex min-w-0 items-center gap-3">
                  <span className="inline-flex h-8 min-w-8.5 shrink-0 items-center justify-center rounded-lg border border-[#9CC7B4] bg-[#E6F3EC] px-2 text-[13.5px] font-semibold tabular-nums text-[#0F5C43]">
                    {formatBadgeNumber(idx + 1)}
                  </span>
                  <h2 className="flex items-center gap-1.5 text-[calc(17.5px*var(--reading-scale))] font-semibold leading-snug text-[#1C2421] sm:text-[calc(18.5px*var(--reading-scale))]">
                    <MapPin
                      className="h-4 w-4 shrink-0 text-[#0F5C43]"
                      strokeWidth={1.9}
                      aria-hidden="true"
                    />
                    <span>{group.area}</span>
                  </h2>
                </div>

                <span className="text-[13px] font-medium tabular-nums text-[#5A6560]">
                  {toBengaliDigits(group.items.length)}টি নম্বর
                </span>
              </div>

              <div className="divide-y divide-[#EFEBE2]">
                {group.items.map((contact) => {
                  const isCopied = copiedId === contact.id;
                  const telHref = `tel:${contact.phone.replace(/[^\d+]/g, '')}`;

                  return (
                    <div
                      key={contact.id}
                      className="flex flex-col gap-3 px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6"
                    >
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-0.5">
                          <span className="text-[calc(16px*var(--reading-scale))] font-semibold leading-snug text-[#1C2421]">
                            {contact.driver_name}
                          </span>
                          {contact.vehicle_info && (
                            <span className="text-[calc(13.5px*var(--reading-scale))] font-medium text-[#0F5C43]">
                              ({contact.vehicle_info})
                            </span>
                          )}
                        </div>

                        {contact.notes && (
                          <div className="mt-0.5 text-[calc(13.5px*var(--reading-scale))] leading-snug text-[#5A6560]">
                            {contact.notes}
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
                          <span>{isCopied ? 'কপি হয়েছে' : 'কপি'}</span>
                        </button>

                        <a
                          href={telHref}
                          className="inline-flex min-h-10 items-center gap-1.5 rounded-lg border border-[#9CC7B4] bg-[#EAF5F0] px-3.5 py-1.5 text-[13.5px] font-semibold text-[#0F5C43] transition-colors duration-150 hover:border-[#0F5C43] hover:bg-[#E1F1E9]"
                        >
                          <Phone className="h-4 w-4 shrink-0" strokeWidth={2} aria-hidden="true" />
                          <span>কল</span>
                        </a>
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>
          ))}
        </div>
      )}
    </div>
  );
}
