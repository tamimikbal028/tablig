import { useCallback, useEffect, useState, type FormEvent } from 'react';
import type { Session } from '@supabase/supabase-js';
import {
  Check,
  CheckCircle2,
  Clock,
  Lock,
  LogOut,
  RefreshCw,
  Trash2,
} from 'lucide-react';
import { isSupabaseConfigured, supabase } from '../lib/supabase';
import { toBengaliDigits } from '../utils/formatters';
import { AdminMicrobusPanel } from './AdminMicrobusPanel';
import { PageHeader } from './PageHeader';

interface FeedbackRow {
  id: string;
  feedback_type: 'correction' | 'suggestion' | string;
  topic: string | null;
  page_path: string | null;
  message: string;
  sender_name: string | null;
  contact_info: string | null;
  image_urls: string[] | null;
  status: 'pending' | 'resolved' | string;
  created_at: string;
}

type StatusFilter = 'all' | 'pending' | 'resolved';
type AdminTab = 'feedback' | 'microbus';

interface AdminFeedbackPageProps {
  onSelectOverview: () => void;
  onOpenMenu: () => void;
}

function formatDateTimeBn(iso: string): string {
  try {
    const date = new Date(iso);
    const formatted = date.toLocaleString('bn-BD', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
    return toBengaliDigits(formatted);
  } catch {
    return iso;
  }
}

/**
 * Hidden admin inbox at /admin protected by Supabase Auth so only the
 * authenticated maintainer can read, resolve, or delete feedback submissions.
 */
export function AdminFeedbackPage({
  onSelectOverview,
  onOpenMenu,
}: AdminFeedbackPageProps) {
  const [session, setSession] = useState<Session | null>(null);
  const [authReady, setAuthReady] = useState(!isSupabaseConfigured);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [authLoading, setAuthLoading] = useState(false);
  const [authError, setAuthError] = useState('');

  const [items, setItems] = useState<FeedbackRow[]>([]);
  const [loadingItems, setLoadingItems] = useState(false);
  const [fetchError, setFetchError] = useState('');
  const [filter, setFilter] = useState<StatusFilter>('all');
  const [adminTab, setAdminTab] = useState<AdminTab>('feedback');
  const [busyId, setBusyId] = useState<string | null>(null);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);

  useEffect(() => {
    if (!supabase) {
      setAuthReady(true);
      return;
    }

    let mounted = true;
    supabase.auth.getSession().then(({ data }) => {
      if (mounted) {
        setSession(data.session ?? null);
        setAuthReady(true);
      }
    });

    const { data: listener } = supabase.auth.onAuthStateChange((_event, nextSession) => {
      if (mounted) {
        setSession(nextSession);
      }
    });

    return () => {
      mounted = false;
      listener.subscription.unsubscribe();
    };
  }, []);

  const loadFeedback = useCallback(async () => {
    if (!supabase || !session) {
      return;
    }
    setLoadingItems(true);
    setFetchError('');

    const { data, error } = await supabase
      .from('feedback_submissions')
      .select('*')
      .order('created_at', { ascending: false });

    setLoadingItems(false);
    if (error) {
      setFetchError(`তথ্য লোড করা যায়নি (${error.message})`);
      return;
    }

    setItems((data ?? []) as FeedbackRow[]);
  }, [session]);

  useEffect(() => {
    if (session) {
      void loadFeedback();
    } else {
      setItems([]);
    }
  }, [session, loadFeedback]);

  const handleLogin = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!supabase) {
      return;
    }
    if (!email.trim() || !password) {
      setAuthError('ইমেইল এবং পাসওয়ার্ড দিন।');
      return;
    }

    setAuthLoading(true);
    setAuthError('');

    const { error } = await supabase.auth.signInWithPassword({
      email: email.trim(),
      password,
    });

    setAuthLoading(false);
    if (error) {
      setAuthError(`লগইন সফল হয়নি (${error.message})`);
      return;
    }
    setPassword('');
  };

  const handleLogout = async () => {
    if (!supabase) {
      return;
    }
    await supabase.auth.signOut();
  };

  const handleToggleStatus = async (row: FeedbackRow) => {
    if (!supabase) {
      return;
    }
    const nextStatus = row.status === 'resolved' ? 'pending' : 'resolved';
    setBusyId(row.id);

    const { error } = await supabase
      .from('feedback_submissions')
      .update({ status: nextStatus })
      .eq('id', row.id);

    setBusyId(null);
    if (error) {
      setFetchError(`স্ট্যাটাস আপডেট হয়নি (${error.message})`);
      return;
    }

    setItems((prev) =>
      prev.map((item) => (item.id === row.id ? { ...item, status: nextStatus } : item))
    );
  };

  const handleDelete = async (id: string) => {
    if (!supabase) {
      return;
    }
    setBusyId(id);

    const { error } = await supabase.from('feedback_submissions').delete().eq('id', id);

    setBusyId(null);
    setConfirmDeleteId(null);
    if (error) {
      setFetchError(`ডিলিট করা যায়নি (${error.message})`);
      return;
    }

    setItems((prev) => prev.filter((item) => item.id !== id));
  };

  const filteredItems = items
    .filter((item) => {
      if (filter === 'all') {
        return true;
      }
      return filter === 'resolved'
        ? item.status === 'resolved'
        : item.status !== 'resolved';
    })
    .sort((a, b) => {
      const aResolved = a.status === 'resolved' ? 1 : 0;
      const bResolved = b.status === 'resolved' ? 1 : 0;
      if (aResolved !== bResolved) {
        return aResolved - bResolved;
      }
      return new Date(b.created_at).getTime() - new Date(a.created_at).getTime();
    });

  const pendingCount = items.filter((item) => item.status !== 'resolved').length;
  const resolvedCount = items.filter((item) => item.status === 'resolved').length;

  return (
    <div className="mx-auto w-full max-w-3xl">
      <PageHeader title="অ্যাডমিন প্যানেল" onOpenMenu={onOpenMenu} />

      {!isSupabaseConfigured || !supabase ? (
        <div className="rounded-xl border border-[#E5DFD3] bg-white px-5 py-6 text-[15px] text-[#5A6560]">
          Supabase সংযোগ কনফিগার করা হয়নি (`.env.local`-এ `VITE_SUPABASE_URL` এবং `VITE_SUPABASE_PUBLISHABLE_KEY` সেট করুন)।
        </div>
      ) : !authReady ? (
        <div className="rounded-xl border border-[#E5DFD3] bg-white px-5 py-6 text-[15px] text-[#5A6560]">
          লোড হচ্ছে...
        </div>
      ) : !session ? (
        <div className="mx-auto max-w-md rounded-xl border border-[#E5DFD3] bg-white p-5 sm:p-6">
          <div className="flex items-center gap-2 text-[#0F5C43]">
            <Lock className="h-5 w-5 shrink-0" strokeWidth={2} aria-hidden="true" />
            <h2 className="text-[18px] font-bold text-[#1C2421]">অ্যাডমিন লগইন</h2>
          </div>
          <p className="mt-1 text-[13.5px] text-[#5A6560]">
            জমা হওয়া ভুল সংশোধন ও পরামর্শ দেখতে আপনার অ্যাডমিন অ্যাকাউন্ট দিয়ে লগইন করুন।
          </p>

          <form onSubmit={handleLogin} className="mt-5 space-y-4">
            <div>
              <label
                htmlFor="admin-email"
                className="mb-1.5 block text-[13.5px] font-semibold text-[#1C2421]"
              >
                ইমেইল
              </label>
              <input
                id="admin-email"
                type="email"
                required
                autoComplete="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                placeholder="admin@example.com"
                className="min-h-11 w-full rounded-lg border border-[#E5DFD3] bg-[#FAF8F4] px-3 py-2 text-[14.5px] text-[#1C2421] focus:border-[#0F5C43] focus:bg-white focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="admin-password"
                className="mb-1.5 block text-[13.5px] font-semibold text-[#1C2421]"
              >
                পাসওয়ার্ড
              </label>
              <input
                id="admin-password"
                type="password"
                required
                autoComplete="current-password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                placeholder="••••••••"
                className="min-h-11 w-full rounded-lg border border-[#E5DFD3] bg-[#FAF8F4] px-3 py-2 text-[14.5px] text-[#1C2421] focus:border-[#0F5C43] focus:bg-white focus:outline-none"
              />
            </div>

            {authError && (
              <p
                role="alert"
                className="rounded-lg border border-[#E5C5C0] bg-[#FDF4F3] px-3.5 py-2.5 text-[13.5px] text-[#8C2D25]"
              >
                {authError}
              </p>
            )}

            <button
              type="submit"
              disabled={authLoading}
              className="inline-flex min-h-11 w-full items-center justify-center rounded-xl border border-[#0F5C43] bg-[#0F5C43] px-4 py-2.5 text-[15px] font-semibold text-white transition-colors duration-150 hover:bg-[#0B4A35] disabled:cursor-not-allowed disabled:opacity-65"
            >
              {authLoading ? 'লগইন হচ্ছে...' : 'লগইন করুন'}
            </button>
          </form>

          <button
            type="button"
            onClick={onSelectOverview}
            className="mt-4 w-full text-center text-[13.5px] font-medium text-[#5A6560] hover:text-[#0F5C43]"
          >
            মূল পাতায় ফিরে যান
          </button>
        </div>
      ) : (
        <div className="space-y-4">
          {/* Toolbar */}
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#E5DFD3] bg-white px-4 py-3">
            <div className="min-w-0">
              <div className="truncate text-[13.5px] font-medium text-[#1C2421]">
                {session.user.email}
              </div>
              <div className="text-[12.5px] text-[#5A6560]">
                মোট {toBengaliDigits(items.length)}টি ({toBengaliDigits(pendingCount)}টি অপেক্ষমাণ,{' '}
                {toBengaliDigits(resolvedCount)}টি সমাধান)
              </div>
            </div>

            <div className="flex items-center gap-2">
              {adminTab === 'feedback' && (
                <button
                  type="button"
                  onClick={() => void loadFeedback()}
                  disabled={loadingItems}
                  className="inline-flex min-h-9 items-center gap-1.5 rounded-lg border border-[#E5DFD3] bg-[#FAF8F4] px-3 py-1.5 text-[13px] font-medium text-[#1C2421] transition-colors duration-150 hover:border-[#9CC7B4] hover:text-[#0F5C43] disabled:opacity-60"
                >
                  <RefreshCw
                    className={`h-3.5 w-3.5 shrink-0 ${loadingItems ? 'animate-spin' : ''}`}
                    strokeWidth={2}
                    aria-hidden="true"
                  />
                  <span>রিফ্রেশ</span>
                </button>
              )}

              <button
                type="button"
                onClick={() => void handleLogout()}
                className="inline-flex min-h-9 items-center gap-1.5 rounded-lg border border-[#E5DFD3] bg-white px-3 py-1.5 text-[13px] font-medium text-[#5A6560] transition-colors duration-150 hover:border-[#E5C5C0] hover:text-[#8C2D25]"
              >
                <LogOut className="h-3.5 w-3.5 shrink-0" strokeWidth={2} aria-hidden="true" />
                <span>লগআউট</span>
              </button>
            </div>
          </div>

          {/* Admin Section Tabs */}
          <div
            role="tablist"
            aria-label="অ্যাডমিন সেকশন"
            className="grid grid-cols-2 gap-1 rounded-xl border border-[#E5DFD3] bg-[#F3EFE6] p-1"
          >
            <button
              type="button"
              role="tab"
              aria-selected={adminTab === 'feedback'}
              onClick={() => setAdminTab('feedback')}
              className={`min-h-10 rounded-lg px-3 py-1.5 text-[13.5px] transition-colors duration-150 ${
                adminTab === 'feedback'
                  ? 'bg-white font-semibold text-[#0F5C43] shadow-[0_1px_2px_rgba(28,36,33,0.06)]'
                  : 'font-medium text-[#5A6560] hover:text-[#1C2421]'
              }`}
            >
              ফিডব্যাক ইনবক্স ({toBengaliDigits(pendingCount)})
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={adminTab === 'microbus'}
              onClick={() => setAdminTab('microbus')}
              className={`min-h-10 rounded-lg px-3 py-1.5 text-[13.5px] transition-colors duration-150 ${
                adminTab === 'microbus'
                  ? 'bg-white font-semibold text-[#0F5C43] shadow-[0_1px_2px_rgba(28,36,33,0.06)]'
                  : 'font-medium text-[#5A6560] hover:text-[#1C2421]'
              }`}
            >
              মাইক্রোবাস নম্বর
            </button>
          </div>

          {adminTab === 'microbus' ? (
            <AdminMicrobusPanel />
          ) : (
            <>
              {/* Filter Tabs */}
          <div
            role="group"
            aria-label="স্ট্যাটাস ফিল্টার"
            className="grid grid-cols-3 gap-1 rounded-lg border border-[#E5DFD3] bg-[#F3EFE6] p-1"
          >
            {(
              [
                { key: 'all', label: `সব (${toBengaliDigits(items.length)})` },
                { key: 'pending', label: `অপেক্ষমাণ (${toBengaliDigits(pendingCount)})` },
                { key: 'resolved', label: `সমাধান (${toBengaliDigits(resolvedCount)})` },
              ] as const
            ).map((tab) => (
              <button
                key={tab.key}
                type="button"
                onClick={() => setFilter(tab.key)}
                aria-pressed={filter === tab.key}
                className={`min-h-9 rounded-md px-2 py-1.5 text-[13px] transition-colors duration-150 ${
                  filter === tab.key
                    ? 'bg-white font-semibold text-[#0F5C43] shadow-[0_1px_2px_rgba(28,36,33,0.06)]'
                    : 'font-medium text-[#5A6560] hover:text-[#1C2421]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {fetchError && (
            <p
              role="alert"
              className="rounded-xl border border-[#E5C5C0] bg-[#FDF4F3] px-4 py-3 text-[13.5px] text-[#8C2D25]"
            >
              {fetchError}
            </p>
          )}

          {/* Feedback List */}
          {loadingItems && items.length === 0 ? (
            <div className="rounded-xl border border-[#E5DFD3] bg-white px-5 py-8 text-center text-[15px] text-[#5A6560]">
              ফিডব্যাক লোড হচ্ছে...
            </div>
          ) : filteredItems.length === 0 ? (
            <div className="rounded-xl border border-[#E5DFD3] bg-white px-5 py-8 text-center text-[15px] text-[#5A6560]">
              এখনো কোনো ফিডব্যাক নেই।
            </div>
          ) : (
            <div className="space-y-4">
              {filteredItems.map((row) => {
                const isResolved = row.status === 'resolved';
                const isCorrection = row.feedback_type === 'correction';
                const isBusy = busyId === row.id;
                const images = Array.isArray(row.image_urls) ? row.image_urls : [];

                return (
                  <article
                    key={row.id}
                    className="overflow-hidden rounded-xl border border-[#E5DFD3] bg-white"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#D6E6DE] bg-[#F6FAF8] px-4 py-3 sm:px-5">
                      <div className="flex flex-wrap items-center gap-2 text-[13px]">
                        <span className="font-semibold text-[#0F5C43]">
                          {isCorrection ? 'ভুল সংশোধন' : 'পরামর্শ'}
                        </span>
                        {row.topic && (
                          <>
                            <span className="text-[#9CC7B4]">•</span>
                            <span className="font-medium text-[#1C2421]">{row.topic}</span>
                          </>
                        )}
                      </div>

                      <div className="flex items-center gap-2 text-[12.5px]">
                        <span
                          className={`inline-flex items-center gap-1 font-medium ${
                            isResolved ? 'text-[#0F5C43]' : 'text-[#5A6560]'
                          }`}
                        >
                          {isResolved ? (
                            <CheckCircle2 className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" />
                          ) : (
                            <Clock className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" />
                          )}
                          <span>{isResolved ? 'সমাধান হয়েছে' : 'অপেক্ষমাণ'}</span>
                        </span>
                        <span className="text-[#D6E6DE]">|</span>
                        <time className="text-[#5A6560]">{formatDateTimeBn(row.created_at)}</time>
                      </div>
                    </div>

                    <div className="space-y-3 px-4 py-4 sm:px-5">
                      <p className="whitespace-pre-wrap text-[15px] leading-[1.85] text-[#1C2421]">
                        {row.message}
                      </p>

                      {(row.sender_name || row.contact_info) && (
                        <div className="flex flex-wrap gap-x-5 gap-y-1 rounded-lg border border-[#E5DFD3] bg-[#FAF8F4] px-3.5 py-2.5 text-[13.5px] text-[#5A6560]">
                          {row.sender_name && (
                            <span>
                              <strong className="font-semibold text-[#1C2421]">নাম:</strong>{' '}
                              {row.sender_name}
                            </span>
                          )}
                          {row.contact_info && (
                            <span>
                              <strong className="font-semibold text-[#1C2421]">যোগাযোগ:</strong>{' '}
                              {row.contact_info}
                            </span>
                          )}
                        </div>
                      )}

                      {images.length > 0 && (
                        <div className="grid grid-cols-3 gap-2 pt-1 sm:grid-cols-5">
                          {images.map((url, idx) => (
                            <a
                              key={idx}
                              href={url}
                              target="_blank"
                              rel="noreferrer"
                              className="block aspect-square overflow-hidden rounded-lg border border-[#E5DFD3] bg-[#FAF8F4]"
                            >
                              <img
                                src={url}
                                alt={`সংযুক্ত ছবি ${idx + 1}`}
                                className="h-full w-full object-cover"
                              />
                            </a>
                          ))}
                        </div>
                      )}

                      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#EFEBE2] pt-3">
                        <button
                          type="button"
                          disabled={isBusy}
                          onClick={() => void handleToggleStatus(row)}
                          className={`inline-flex min-h-9 items-center gap-1.5 rounded-lg border px-3 py-1.5 text-[13px] font-semibold transition-colors duration-150 disabled:opacity-60 ${
                            isResolved
                              ? 'border-[#E5DFD3] bg-[#FAF8F4] text-[#5A6560] hover:border-[#9CC7B4] hover:text-[#1C2421]'
                              : 'border-[#0F5C43] bg-white text-[#0F5C43] hover:bg-[#EAF5F0]'
                          }`}
                        >
                          {isResolved ? (
                            <Clock className="h-3.5 w-3.5 shrink-0" strokeWidth={2} aria-hidden="true" />
                          ) : (
                            <Check className="h-3.5 w-3.5 shrink-0" strokeWidth={2} aria-hidden="true" />
                          )}
                          <span>{isResolved ? 'অপেক্ষমাণ রাখুন' : 'সমাধান করুন'}</span>
                        </button>

                        {confirmDeleteId === row.id ? (
                          <div className="flex items-center gap-2">
                            <button
                              type="button"
                              disabled={isBusy}
                              onClick={() => void handleDelete(row.id)}
                              className="inline-flex min-h-9 items-center rounded-lg border border-[#E5C5C0] bg-[#FDF4F3] px-3 py-1.5 text-[13px] font-semibold text-[#8C2D25] hover:border-[#8C2D25] disabled:opacity-60"
                            >
                              হ্যাঁ, ডিলিট
                            </button>
                            <button
                              type="button"
                              disabled={isBusy}
                              onClick={() => setConfirmDeleteId(null)}
                              className="inline-flex min-h-9 items-center rounded-lg border border-[#E5DFD3] bg-white px-3 py-1.5 text-[13px] font-medium text-[#5A6560]"
                            >
                              বাতিল
                            </button>
                          </div>
                        ) : (
                          <button
                            type="button"
                            disabled={isBusy}
                            onClick={() => setConfirmDeleteId(row.id)}
                            className="inline-flex min-h-9 items-center gap-1.5 rounded-lg border border-[#E5DFD3] bg-white px-3 py-1.5 text-[13px] font-medium text-[#5A6560] transition-colors duration-150 hover:border-[#E5C5C0] hover:text-[#8C2D25] disabled:opacity-60"
                          >
                            <Trash2 className="h-3.5 w-3.5 shrink-0" strokeWidth={1.9} aria-hidden="true" />
                            <span>ডিলিট</span>
                          </button>
                        )}
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
            </>
          )}
        </div>
      )}
    </div>
  );
}
