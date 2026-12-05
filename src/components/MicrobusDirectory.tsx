import { useCallback, useEffect, useMemo, useState } from 'react';
import { Check, Copy, MapPin, Phone, RefreshCw } from 'lucide-react';
import { isSupabaseConfigured, supabase } from '../lib/supabase';
import type { MicrobusContact } from '../types/content';
import { formatBadgeNumber, toBengaliDigits, toEnglishDigits } from '../utils/formatters';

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
 * Public directory of microbus/transport contacts grouped by
 * Markaz or area, backed by Supabase with offline localStorage cache fallback.
 */
export function MicrobusDirectory() {
  const [contacts, setContacts] = useState<MicrobusContact[]>(loadMicrobusCache);
  const [loading, setLoading] = useState(false);
  const [isOfflineCache, setIsOfflineCache] = useState(false);
  const [errorText, setErrorText] = useState('');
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

  const groupedByArea = useMemo(() => {
    const map = new Map<string, { area: string; items: MicrobusContact[] }>();

    for (const item of contacts) {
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
  }, [contacts]);

  const handleCopyPhone = async (contactId: string, phone: string) => {
    const rawNumber = toEnglishDigits(phone).replace(/[^\d+]/g, '');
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
      {/* Summary & Refresh Row */}
      <div className="flex items-center justify-between gap-2">
        <span className="text-[13.5px] font-medium text-[#5A6560]">
          মোট {toBengaliDigits(contacts.length)}টি নম্বর
        </span>

        <button
          type="button"
          disabled={loading}
          onClick={() => void loadContacts()}
          aria-label="তালিকা রিফ্রেশ করুন"
          className="inline-flex min-h-9 shrink-0 items-center gap-1.5 rounded-lg border border-[#E5DFD3] bg-white px-3 py-1.5 text-[13px] font-medium text-[#1C2421] transition-colors duration-150 hover:border-[#9CC7B4] hover:text-[#0F5C43] disabled:opacity-60"
        >
          <RefreshCw
            className={`h-3.5 w-3.5 shrink-0 ${loading ? 'animate-spin' : ''}`}
            strokeWidth={2}
            aria-hidden="true"
          />
          <span>রিফ্রেশ</span>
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
                  const englishPhone = toEnglishDigits(contact.phone);
                  const bengaliPhone = toBengaliDigits(englishPhone);
                  const telHref = `tel:${englishPhone.replace(/[^\d+]/g, '')}`;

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

                        <div className="mt-1.5 flex flex-col items-start gap-0.5 tabular-nums">
                          <span
                            dir="ltr"
                            className="text-[calc(15.5px*var(--reading-scale))] font-semibold tracking-wide text-[#0F5C43]"
                          >
                            {bengaliPhone}
                          </span>
                          <span
                            dir="ltr"
                            className="text-[calc(14px*var(--reading-scale))] font-medium tracking-wide text-[#5A6560]"
                          >
                            {englishPhone}
                          </span>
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
