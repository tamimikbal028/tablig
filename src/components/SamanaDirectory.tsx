import { useCallback, useEffect, useState, type FormEvent } from 'react';
import {
  ArrowLeft,
  Check,
  Copy,
  KeyRound,
  MoreVertical,
  Pencil,
  Plus,
  RefreshCw,
  Trash2,
  X,
} from 'lucide-react';
import { isSupabaseConfigured, supabase } from '../lib/supabase';
import type { SamanaItem, SamanaList } from '../types/content';
import { formatBadgeNumber, toBengaliDigits } from '../utils/formatters';

interface SamanaPayload {
  list: SamanaList;
  items: SamanaItem[];
}

interface SavedListShortcut {
  code: string;
  title: string;
}

const SAVED_SHORTCUTS_KEY = 'tablig_samana_saved';
const CACHE_PREFIX = 'tablig_samana_cache_';

function loadSavedShortcuts(): SavedListShortcut[] {
  try {
    const raw = window.localStorage.getItem(SAVED_SHORTCUTS_KEY);
    if (!raw) {
      return [];
    }
    const parsed = JSON.parse(raw) as unknown;
    if (!Array.isArray(parsed)) {
      return [];
    }
    return parsed.filter(
      (item): item is SavedListShortcut =>
        Boolean(item) &&
        typeof item === 'object' &&
        typeof (item as SavedListShortcut).code === 'string' &&
        typeof (item as SavedListShortcut).title === 'string'
    );
  } catch {
    return [];
  }
}

function persistShortcut(list: SamanaList): SavedListShortcut[] {
  const next: SavedListShortcut[] = [
    { code: list.access_code, title: list.title },
    ...loadSavedShortcuts().filter((item) => item.code !== list.access_code),
  ].slice(0, 6);
  try {
    window.localStorage.setItem(SAVED_SHORTCUTS_KEY, JSON.stringify(next));
  } catch {
    // Ignore storage quota/restriction errors
  }
  return next;
}

function removeShortcut(code: string): SavedListShortcut[] {
  const next = loadSavedShortcuts().filter((item) => item.code !== code);
  try {
    window.localStorage.setItem(SAVED_SHORTCUTS_KEY, JSON.stringify(next));
  } catch {
    // Ignore storage errors
  }
  return next;
}

function saveListCache(payload: SamanaPayload): void {
  try {
    window.localStorage.setItem(
      `${CACHE_PREFIX}${payload.list.access_code}`,
      JSON.stringify(payload)
    );
  } catch {
    // Ignore storage errors
  }
}

function loadListCache(code: string): SamanaPayload | null {
  try {
    const raw = window.localStorage.getItem(`${CACHE_PREFIX}${code}`);
    if (!raw) {
      return null;
    }
    return JSON.parse(raw) as SamanaPayload;
  } catch {
    return null;
  }
}

/**
 * Code-gated directory for collective mosque/moholla/hall equipment lists.
 * Lists are never publicly enumerated; anyone with a list's unique code can
 * view, add, edit, or delete items in that list.
 */
export function SamanaDirectory() {
  const [codeInput, setCodeInput] = useState('');
  const [savedShortcuts, setSavedShortcuts] = useState<SavedListShortcut[]>(loadSavedShortcuts);

  const [showCreateForm, setShowCreateForm] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [creating, setCreating] = useState(false);

  const [activeList, setActiveList] = useState<SamanaList | null>(null);
  const [items, setItems] = useState<SamanaItem[]>([]);
  const [newlyCreatedCode, setNewlyCreatedCode] = useState<string | null>(null);
  const [isOfflineCache, setIsOfflineCache] = useState(false);

  const [loading, setLoading] = useState(false);
  const [errorText, setErrorText] = useState('');
  const [copiedCode, setCopiedCode] = useState(false);

  // Add item form
  const [showAddForm, setShowAddForm] = useState(false);
  const [itemName, setItemName] = useState('');
  const [itemQty, setItemQty] = useState('১');
  const [itemHolder, setItemHolder] = useState('');
  const [addingItem, setAddingItem] = useState(false);

  // Inline edit state
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editName, setEditName] = useState('');
  const [editQty, setEditQty] = useState('');
  const [editHolder, setEditHolder] = useState('');
  const [busyItemId, setBusyItemId] = useState<string | null>(null);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [openMenuId, setOpenMenuId] = useState<string | null>(null);

  const resetActiveListView = useCallback(() => {
    setActiveList(null);
    setItems([]);
    setNewlyCreatedCode(null);
    setIsOfflineCache(false);
    setErrorText('');
    setCopiedCode(false);
    setShowAddForm(false);
    setEditingId(null);
    setConfirmDeleteId(null);
    setOpenMenuId(null);
  }, []);

  const enterActiveList = useCallback(
    (list: SamanaList, nextItems: SamanaItem[], fromCreate: boolean, offline: boolean) => {
      if (!activeList && !window.history.state?.samanaOpen) {
        window.history.pushState({ samanaOpen: true }, '', window.location.pathname);
      }
      setActiveList(list);
      setItems(nextItems);
      setIsOfflineCache(offline);
      if (fromCreate) {
        setNewlyCreatedCode(list.access_code);
      } else {
        setNewlyCreatedCode(null);
      }
    },
    [activeList]
  );

  useEffect(() => {
    const handlePopState = (event: PopStateEvent) => {
      if (activeList && !event.state?.samanaOpen) {
        resetActiveListView();
      }
    };
    window.addEventListener('popstate', handlePopState);
    return () => {
      window.removeEventListener('popstate', handlePopState);
    };
  }, [activeList, resetActiveListView]);

  const handleBackToCodePage = () => {
    if (window.history.state?.samanaOpen) {
      window.history.back();
      return;
    }
    resetActiveListView();
  };

  useEffect(() => {
    if (!openMenuId) {
      return;
    }
    const handlePointerDown = (event: PointerEvent) => {
      const target = event.target as Element | null;
      if (!target?.closest('[data-samana-menu]')) {
        setOpenMenuId(null);
      }
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpenMenuId(null);
      }
    };
    document.addEventListener('pointerdown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('pointerdown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [openMenuId]);

  const openListByCode = async (rawCode: string, fromCreate = false) => {
    const normalized = rawCode.trim().toUpperCase();
    if (!normalized) {
      setErrorText('অনুগ্রহ করে আপনার লিস্টের কোডটি লিখুন।');
      return;
    }

    setErrorText('');
    setIsOfflineCache(false);

    if (typeof navigator !== 'undefined' && !navigator.onLine) {
      const cached = loadListCache(normalized);
      if (cached) {
        enterActiveList(cached.list, cached.items, false, true);
        return;
      }
      setErrorText('এই মুহূর্তে ইন্টারনেট সংযোগ নেই। অনলাইনে এসে কোডটি দিয়ে খুলুন।');
      return;
    }

    if (!isSupabaseConfigured || !supabase) {
      setErrorText('Supabase সংযোগ এখনো কনফিগার করা হয়নি।');
      return;
    }

    setLoading(true);
    const { data, error } = await supabase.rpc('get_samana_list_by_code', {
      p_code: normalized,
    });
    setLoading(false);

    if (error) {
      setErrorText(`লিস্ট খোলা যায়নি (${error.message})`);
      return;
    }

    if (!data) {
      setErrorText('এই কোডে কোনো সামানার লিস্ট পাওয়া যায়নি। কোডটি আবার যাচাই করুন।');
      return;
    }

    const payload = data as SamanaPayload;
    enterActiveList(
      payload.list,
      Array.isArray(payload.items) ? payload.items : [],
      fromCreate,
      false
    );
    setSavedShortcuts(persistShortcut(payload.list));
    saveListCache(payload);
  };

  const handleOpenSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    void openListByCode(codeInput);
  };

  const handleCreateList = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmed = newTitle.trim();
    if (!trimmed) {
      setErrorText('মসজিদ, মহল্লা বা হলের নাম লিখুন।');
      return;
    }
    if (typeof navigator !== 'undefined' && !navigator.onLine) {
      setErrorText('নতুন লিস্ট তৈরি করতে ইন্টারনেট সংযোগ প্রয়োজন।');
      return;
    }
    if (!isSupabaseConfigured || !supabase) {
      setErrorText('Supabase সংযোগ এখনো কনফিগার করা হয়নি।');
      return;
    }

    setCreating(true);
    setErrorText('');
    const { data, error } = await supabase.rpc('create_samana_list', {
      p_title: trimmed,
    });
    setCreating(false);

    if (error || !data) {
      setErrorText(
        error?.message ? `লিস্ট তৈরি করা যায়নি (${error.message})` : 'লিস্ট তৈরি করা যায়নি।'
      );
      return;
    }

    const createdList = data as SamanaList;
    const payload: SamanaPayload = { list: createdList, items: [] };
    enterActiveList(createdList, [], true, false);
    setNewTitle('');
    setShowCreateForm(false);
    setSavedShortcuts(persistShortcut(createdList));
    saveListCache(payload);
  };

  const handleCopyCode = async (code: string) => {
    try {
      await navigator.clipboard.writeText(code);
      setCopiedCode(true);
      window.setTimeout(() => setCopiedCode(false), 1800);
    } catch {
      // Ignore clipboard restrictions
    }
  };

  const handleAddItem = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!activeList || !supabase) {
      return;
    }
    const trimmedName = itemName.trim();
    if (!trimmedName) {
      setErrorText('সামানার নাম লিখুন।');
      return;
    }
    if (typeof navigator !== 'undefined' && !navigator.onLine) {
      setErrorText('নতুন সামানা যোগ করতে ইন্টারনেট সংযোগ প্রয়োজন।');
      return;
    }

    setAddingItem(true);
    setErrorText('');
    const { data, error } = await supabase.rpc('add_samana_item', {
      p_code: activeList.access_code,
      p_name: trimmedName,
      p_quantity: toBengaliDigits(itemQty.trim()) || '১',
      p_holder: itemHolder.trim() || null,
    });
    setAddingItem(false);

    if (error || !data) {
      setErrorText(
        error?.message ? `যোগ করা যায়নি (${error.message})` : 'সামানা যোগ করা যায়নি।'
      );
      return;
    }

    const created = data as SamanaItem;
    const nextItems = [...items, created];
    setItems(nextItems);
    saveListCache({ list: activeList, items: nextItems });
    setItemName('');
    setItemQty('১');
    setItemHolder('');
  };

  const startEditing = (item: SamanaItem) => {
    setOpenMenuId(null);
    setEditingId(item.id);
    setEditName(item.name);
    setEditQty(toBengaliDigits(item.quantity));
    setEditHolder(item.holder ?? '');
    setConfirmDeleteId(null);
    setErrorText('');
  };

  const handleSaveEdit = async (itemId: string) => {
    if (!activeList || !supabase) {
      return;
    }
    const trimmedName = editName.trim();
    if (!trimmedName) {
      setErrorText('সামানার নাম খালি রাখা যাবে না।');
      return;
    }
    if (typeof navigator !== 'undefined' && !navigator.onLine) {
      setErrorText('তথ্য আপডেট করতে ইন্টারনেট সংযোগ প্রয়োজন।');
      return;
    }

    setBusyItemId(itemId);
    setErrorText('');
    const { data, error } = await supabase.rpc('update_samana_item', {
      p_code: activeList.access_code,
      p_item_id: itemId,
      p_name: trimmedName,
      p_quantity: toBengaliDigits(editQty.trim()) || '১',
      p_holder: editHolder.trim() || null,
    });
    setBusyItemId(null);

    if (error || !data) {
      setErrorText(
        error?.message ? `আপডেট করা যায়নি (${error.message})` : 'আপডেট করা যায়নি।'
      );
      return;
    }

    const updated = data as SamanaItem;
    const nextItems = items.map((row) => (row.id === itemId ? updated : row));
    setItems(nextItems);
    saveListCache({ list: activeList, items: nextItems });
    setEditingId(null);
  };

  const handleDeleteItem = async (itemId: string) => {
    if (!activeList || !supabase) {
      return;
    }
    if (typeof navigator !== 'undefined' && !navigator.onLine) {
      setErrorText('আইটেম ডিলিট করতে ইন্টারনেট সংযোগ প্রয়োজন।');
      return;
    }

    setBusyItemId(itemId);
    setErrorText('');
    const { error } = await supabase.rpc('delete_samana_item', {
      p_code: activeList.access_code,
      p_item_id: itemId,
    });
    setBusyItemId(null);
    setConfirmDeleteId(null);

    if (error) {
      setErrorText(`ডিলিট করা যায়নি (${error.message})`);
      return;
    }

    const nextItems = items.filter((row) => row.id !== itemId);
    setItems(nextItems);
    saveListCache({ list: activeList, items: nextItems });
  };

  if (!activeList) {
    return (
      <div className="space-y-5">
        {/* Code Entry Card */}
        <section className="rounded-xl border border-[#E5DFD3] bg-white p-5 sm:p-6">
          <div className="flex items-center gap-2 text-[#0F5C43]">
            <KeyRound className="h-5 w-5 shrink-0" strokeWidth={1.9} aria-hidden="true" />
            <h2 className="text-[17.5px] font-semibold text-[#1C2421]">
              কোড দিয়ে সামানার লিস্ট খুলুন
            </h2>
          </div>

          <form onSubmit={handleOpenSubmit} className="mt-4 flex flex-col gap-2.5 sm:flex-row">
            <input
              type="text"
              value={codeInput}
              onChange={(event) => setCodeInput(event.target.value.toUpperCase())}
              placeholder="কোড লিখুন (যেমন: K7M3P9)"
              aria-label="সামানা লিস্টের কোড"
              autoCapitalize="characters"
              autoCorrect="off"
              spellCheck={false}
              className="min-h-11 flex-1 rounded-lg border border-[#E5DFD3] bg-[#FAF8F4] px-3.5 py-2 font-mono text-[15px] tracking-wider text-[#1C2421] uppercase placeholder:font-bengali placeholder:tracking-normal placeholder:normal-case placeholder:text-[#5A6560]/75 focus:border-[#0F5C43] focus:bg-white focus:outline-none"
            />
            <button
              type="submit"
              disabled={loading}
              className="inline-flex min-h-11 shrink-0 items-center justify-center rounded-lg border border-[#0F5C43] bg-[#0F5C43] px-5 py-2 text-[14.5px] font-semibold text-white transition-colors duration-150 hover:bg-[#0B4A35] disabled:cursor-not-allowed disabled:opacity-65"
            >
              {loading ? 'খোঁজা হচ্ছে...' : 'লিস্ট খুলুন'}
            </button>
          </form>

          {errorText && (
            <p
              role="alert"
              className="mt-3 rounded-lg border border-[#E5C5C0] bg-[#FDF4F3] px-3.5 py-2.5 text-[13.5px] text-[#8C2D25]"
            >
              {errorText}
            </p>
          )}

          {/* Previously opened lists saved only on this device */}
          {savedShortcuts.length > 0 && (
            <div className="mt-4 border-t border-[#EFEBE2] pt-3.5">
              <div className="mb-2 text-[12.5px] font-medium text-[#5A6560]">
                এই ফোনে পূর্বে খোলা লিস্ট:
              </div>
              <div className="flex flex-wrap gap-2">
                {savedShortcuts.map((item) => (
                  <div
                    key={item.code}
                    className="inline-flex items-center overflow-hidden rounded-lg border border-[#9CC7B4] bg-[#EAF5F0]"
                  >
                    <button
                      type="button"
                      onClick={() => {
                        setCodeInput(item.code);
                        void openListByCode(item.code);
                      }}
                      className="px-3 py-1.5 text-[13px] font-medium text-[#0F5C43] transition-colors duration-150 hover:bg-[#E1F1E9]"
                    >
                      {item.title}{' '}
                      <span className="font-mono text-[12px] opacity-80">({item.code})</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setSavedShortcuts(removeShortcut(item.code))}
                      aria-label="তালিকা থেকে সরান"
                      className="border-l border-[#9CC7B4] px-2 py-1.5 text-[#0F5C43]/70 hover:bg-[#E1F1E9] hover:text-[#0F5C43]"
                    >
                      <X className="h-3.5 w-3.5" strokeWidth={2} />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}
        </section>

        {/* Create New List Toggle / Form */}
        <section className="rounded-xl border border-[#E5DFD3] bg-white p-5 sm:p-6">
          {!showCreateForm ? (
            <div className="flex flex-wrap items-center justify-between gap-3">
              <p className="text-[14.5px] text-[#5A6560]">
                মসজিদ, মহল্লা বা হলের জন্য এখনো কোনো লিস্ট না থাকলে নতুন তৈরি করুন।
              </p>
              <button
                type="button"
                onClick={() => {
                  setShowCreateForm(true);
                  setErrorText('');
                }}
                className="inline-flex min-h-10 items-center gap-1.5 rounded-lg border border-[#9CC7B4] bg-[#EAF5F0] px-4 py-2 text-[14px] font-semibold text-[#0F5C43] transition-colors duration-150 hover:border-[#0F5C43] hover:bg-[#E1F1E9]"
              >
                <Plus className="h-4 w-4 shrink-0" strokeWidth={2} aria-hidden="true" />
                <span>নতুন লিস্ট তৈরি করুন</span>
              </button>
            </div>
          ) : (
            <form onSubmit={handleCreateList} className="space-y-3.5">
              <div className="flex items-center justify-between gap-2">
                <h3 className="text-[16px] font-semibold text-[#1C2421]">
                  নতুন সামানা লিস্ট তৈরি করুন
                </h3>
                <button
                  type="button"
                  onClick={() => {
                    setShowCreateForm(false);
                    setErrorText('');
                  }}
                  className="text-[13px] font-medium text-[#5A6560] hover:text-[#1C2421]"
                >
                  বাতিল
                </button>
              </div>

              <div>
                <label
                  htmlFor="samana-new-title"
                  className="mb-1.5 block text-[13.5px] font-medium text-[#1C2421]"
                >
                  মসজিদ / মহল্লা / হলের নাম
                </label>
                <input
                  id="samana-new-title"
                  type="text"
                  required
                  value={newTitle}
                  onChange={(event) => setNewTitle(event.target.value)}
                  placeholder="যেমন: বাইতুল মামুর মসজিদ / শহীদুল্লাহ হল"
                  className="min-h-11 w-full rounded-lg border border-[#E5DFD3] bg-[#FAF8F4] px-3.5 py-2 text-[15px] text-[#1C2421] placeholder:text-[#5A6560]/75 focus:border-[#0F5C43] focus:bg-white focus:outline-none"
                />
              </div>

              <button
                type="submit"
                disabled={creating}
                className="inline-flex min-h-11 items-center gap-1.5 rounded-lg border border-[#0F5C43] bg-[#0F5C43] px-5 py-2 text-[14.5px] font-semibold text-white transition-colors duration-150 hover:bg-[#0B4A35] disabled:cursor-not-allowed disabled:opacity-65"
              >
                <Plus className="h-4 w-4 shrink-0" strokeWidth={2} aria-hidden="true" />
                <span>{creating ? 'তৈরি হচ্ছে...' : 'লিস্ট তৈরি করুন ও কোড নিন'}</span>
              </button>
            </form>
          )}
        </section>
      </div>
    );
  }

  return (
    <div className="space-y-4 sm:space-y-5">
      <div>
        <button
          type="button"
          onClick={handleBackToCodePage}
          className="inline-flex min-h-9 items-center gap-1.5 rounded-lg border border-[#E5DFD3] bg-white px-3 py-1.5 text-[13.5px] font-medium text-[#1C2421] transition-colors duration-150 hover:border-[#9CC7B4] hover:bg-[#EAF5F0] hover:text-[#0F5C43]"
        >
          <ArrowLeft className="h-4 w-4 shrink-0" strokeWidth={2} aria-hidden="true" />
          <span>কোড পেজে ফিরুন</span>
        </button>
      </div>

      {/* Newly Created Unique Code Notice */}
      {newlyCreatedCode && (
        <div className="rounded-xl border border-[#9CC7B4] bg-[#EAF5F0] px-5 py-4">
          <div className="text-[14.5px] font-semibold text-[#0F5C43]">
            নতুন লিস্ট তৈরি হয়েছে! আপনার কোডটি সংরক্ষণ করে রাখুন:
          </div>
          <div className="mt-2.5 flex flex-wrap items-center gap-2.5">
            <span
              dir="ltr"
              className="rounded-lg border border-[#9CC7B4] bg-white px-3.5 py-1.5 font-mono text-[18px] font-bold tracking-widest text-[#0F5C43]"
            >
              {newlyCreatedCode}
            </span>
            <button
              type="button"
              onClick={() => void handleCopyCode(newlyCreatedCode)}
              className="inline-flex min-h-10 items-center gap-1.5 rounded-lg border border-[#9CC7B4] bg-white px-3.5 py-1.5 text-[13.5px] font-semibold text-[#0F5C43] hover:border-[#0F5C43]"
            >
              {copiedCode ? (
                <Check className="h-4 w-4 shrink-0" strokeWidth={2} aria-hidden="true" />
              ) : (
                <Copy className="h-4 w-4 shrink-0" strokeWidth={2} aria-hidden="true" />
              )}
              <span>{copiedCode ? 'কপি হয়েছে' : 'কোড কপি করুন'}</span>
            </button>
          </div>
          <p className="mt-2 text-[13px] text-[#1C2421]">
            এই কোডটি যার কাছে থাকবে সে-ই এই সামানার লিস্ট দেখতে, নতুন আইটেম যোগ করতে এবং এডিট বা ডিলিট করতে পারবে।
          </p>
        </div>
      )}

      {/* Active List Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#E5DFD3] bg-white px-5 py-4">
        <div className="min-w-0">
          <h2 className="text-[18px] font-bold leading-snug text-[#1C2421]">
            {activeList.title}
          </h2>
          <div className="mt-1 flex flex-wrap items-center gap-2 text-[13px] text-[#5A6560]">
            <span>
              কোড:{' '}
              <strong dir="ltr" className="font-mono font-semibold tracking-wider text-[#0F5C43]">
                {activeList.access_code}
              </strong>
            </span>
            <button
              type="button"
              onClick={() => void handleCopyCode(activeList.access_code)}
              className="inline-flex items-center gap-1 rounded border border-[#E5DFD3] bg-[#FAF8F4] px-2 py-0.5 text-[12px] font-medium text-[#1C2421] hover:border-[#9CC7B4] hover:text-[#0F5C43]"
            >
              {copiedCode ? (
                <Check className="h-3 w-3 text-[#0F5C43]" strokeWidth={2} />
              ) : (
                <Copy className="h-3 w-3 text-[#5A6560]" strokeWidth={2} />
              )}
              <span>{copiedCode ? 'কপি হয়েছে' : 'কপি'}</span>
            </button>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            disabled={loading}
            onClick={() => void openListByCode(activeList.access_code)}
            className="inline-flex min-h-9 items-center gap-1.5 rounded-lg border border-[#E5DFD3] bg-[#FAF8F4] px-3 py-1.5 text-[13px] font-medium text-[#1C2421] hover:border-[#9CC7B4] hover:text-[#0F5C43] disabled:opacity-60"
          >
            <RefreshCw
              className={`h-3.5 w-3.5 shrink-0 ${loading ? 'animate-spin' : ''}`}
              strokeWidth={2}
              aria-hidden="true"
            />
            <span>রিফ্রেশ</span>
          </button>

          <button
            type="button"
            onClick={() => setShowAddForm((prev) => !prev)}
            className="inline-flex min-h-9 items-center gap-1.5 rounded-lg border border-[#0F5C43] bg-[#0F5C43] px-3 py-1.5 text-[13px] font-semibold text-white transition-colors duration-150 hover:bg-[#0B4A35]"
          >
            {showAddForm ? (
              <X className="h-3.5 w-3.5 shrink-0" strokeWidth={2} aria-hidden="true" />
            ) : (
              <Plus className="h-3.5 w-3.5 shrink-0" strokeWidth={2} aria-hidden="true" />
            )}
            <span>{showAddForm ? 'বন্ধ করুন' : 'যোগ করুন'}</span>
          </button>
        </div>
      </div>

      {isOfflineCache && (
        <div className="rounded-xl border border-[#E5DFD3] bg-[#F3EFE6] px-4 py-3 text-[13.5px] text-[#5A6560]">
          অফলাইনে সংরক্ষিত তালিকা দেখানো হচ্ছে — নতুন আইটেম যোগ বা পরিবর্তনের জন্য ইন্টারনেট সংযোগ প্রয়োজন।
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

      {/* Add New Item Form */}
      {showAddForm && (
        <form
          onSubmit={handleAddItem}
          className="rounded-xl border border-[#E5DFD3] bg-white p-4 sm:p-5"
        >
          <div className="mb-3 text-[14.5px] font-semibold text-[#1C2421]">নতুন সামানা যোগ করুন</div>
          <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-12">
            <input
              type="text"
              required
              value={itemName}
              onChange={(event) => setItemName(event.target.value)}
              placeholder="সামানার নাম (যেমন: বড় পাতিল)"
              aria-label="সামানার নাম"
              className="min-h-10 rounded-lg border border-[#E5DFD3] bg-[#FAF8F4] px-3 py-2 text-[14.5px] text-[#1C2421] placeholder:text-[#5A6560]/75 focus:border-[#0F5C43] focus:bg-white focus:outline-none sm:col-span-5"
            />
            <input
              type="text"
              value={itemQty}
              onChange={(event) => setItemQty(toBengaliDigits(event.target.value))}
              placeholder="সংখ্যা (যেমন: ২টি)"
              aria-label="সংখ্যা বা পরিমাণ"
              className="min-h-10 rounded-lg border border-[#E5DFD3] bg-[#FAF8F4] px-3 py-2 text-[14.5px] text-[#1C2421] placeholder:text-[#5A6560]/75 focus:border-[#0F5C43] focus:bg-white focus:outline-none sm:col-span-3"
            />
            <input
              type="text"
              value={itemHolder}
              onChange={(event) => setItemHolder(event.target.value)}
              placeholder="নোট (ঐচ্ছিক)"
              aria-label="নোট"
              className="min-h-10 rounded-lg border border-[#E5DFD3] bg-[#FAF8F4] px-3 py-2 text-[14.5px] text-[#1C2421] placeholder:text-[#5A6560]/75 focus:border-[#0F5C43] focus:bg-white focus:outline-none sm:col-span-4"
            />
          </div>
          <div className="mt-3 flex justify-end gap-2">
            <button
              type="button"
              onClick={() => setShowAddForm(false)}
              className="inline-flex min-h-10 items-center rounded-lg border border-[#E5DFD3] bg-white px-4 py-1.5 text-[14px] font-medium text-[#5A6560] hover:border-[#9CC7B4] hover:text-[#1C2421]"
            >
              বাতিল
            </button>
            <button
              type="submit"
              disabled={addingItem}
              className="inline-flex min-h-10 items-center gap-1.5 rounded-lg border border-[#0F5C43] bg-[#0F5C43] px-4 py-1.5 text-[14px] font-semibold text-white transition-colors duration-150 hover:bg-[#0B4A35] disabled:cursor-not-allowed disabled:opacity-65"
            >
              <Plus className="h-4 w-4 shrink-0" strokeWidth={2} aria-hidden="true" />
              <span>{addingItem ? 'যোগ হচ্ছে...' : 'যোগ করুন'}</span>
            </button>
          </div>
        </form>
      )}

      {/* Items List Card */}
      <section className="rounded-xl border border-[#E5DFD3] bg-white">
        <div className="flex items-center justify-between rounded-t-xl border-b border-[#D6E6DE] bg-[#F6FAF8] px-5 py-3">
          <span className="text-[14.5px] font-semibold text-[#0F5C43]">সামানার তালিকা</span>
          <span className="text-[13px] font-medium tabular-nums text-[#5A6560]">
            মোট {toBengaliDigits(items.length)}টি
          </span>
        </div>

        {items.length === 0 ? (
          <div className="px-5 py-8 text-center text-[14.5px] text-[#5A6560]">
            এখনো কোনো সামানা যোগ করা হয়নি। উপরের "যোগ করুন" বাটন থেকে প্রথম সামানা যোগ করুন।
          </div>
        ) : (
          <div className="divide-y divide-[#EFEBE2]">
            {items.map((item, idx) => {
              const isEditing = editingId === item.id;
              const isBusy = busyItemId === item.id;

              if (isEditing) {
                return (
                  <div
                    key={item.id}
                    className="space-y-2.5 bg-[#FAF8F4] px-4 py-3.5 last:rounded-b-xl sm:px-5"
                  >
                    <div className="grid grid-cols-1 gap-2 sm:grid-cols-12">
                      <input
                        type="text"
                        value={editName}
                        onChange={(event) => setEditName(event.target.value)}
                        placeholder="সামানার নাম"
                        className="min-h-10 rounded-lg border border-[#E5DFD3] bg-white px-3 py-1.5 text-[14.5px] text-[#1C2421] focus:border-[#0F5C43] focus:outline-none sm:col-span-5"
                      />
                      <input
                        type="text"
                        value={editQty}
                        onChange={(event) => setEditQty(toBengaliDigits(event.target.value))}
                        placeholder="সংখ্যা"
                        className="min-h-10 rounded-lg border border-[#E5DFD3] bg-white px-3 py-1.5 text-[14.5px] text-[#1C2421] focus:border-[#0F5C43] focus:outline-none sm:col-span-3"
                      />
                      <input
                        type="text"
                        value={editHolder}
                        onChange={(event) => setEditHolder(event.target.value)}
                        placeholder="নোট (ঐচ্ছিক)"
                        className="min-h-10 rounded-lg border border-[#E5DFD3] bg-white px-3 py-1.5 text-[14.5px] text-[#1C2421] focus:border-[#0F5C43] focus:outline-none sm:col-span-4"
                      />
                    </div>
                    <div className="flex items-center justify-end gap-2">
                      <button
                        type="button"
                        disabled={isBusy}
                        onClick={() => setEditingId(null)}
                        className="inline-flex min-h-9 items-center rounded-lg border border-[#E5DFD3] bg-white px-3 py-1 text-[13px] font-medium text-[#5A6560]"
                      >
                        বাতিল
                      </button>
                      <button
                        type="button"
                        disabled={isBusy}
                        onClick={() => void handleSaveEdit(item.id)}
                        className="inline-flex min-h-9 items-center rounded-lg border border-[#0F5C43] bg-[#0F5C43] px-3.5 py-1 text-[13px] font-semibold text-white hover:bg-[#0B4A35] disabled:opacity-60"
                      >
                        {isBusy ? 'সেভ হচ্ছে...' : 'সেভ করুন'}
                      </button>
                    </div>
                  </div>
                );
              }

              return (
                <div
                  key={item.id}
                  className="flex items-center justify-between gap-2.5 px-4 py-3 sm:px-5"
                >
                  <div className="flex min-w-0 items-start gap-3">
                    <span className="mt-0.5 inline-flex h-7 min-w-7.5 shrink-0 items-center justify-center rounded-md border border-[#9CC7B4] bg-[#E6F3EC] px-1.5 text-[12.5px] font-semibold tabular-nums text-[#0F5C43]">
                      {formatBadgeNumber(idx + 1)}
                    </span>
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-0.5">
                        <span className="text-[calc(15.5px*var(--reading-scale))] font-semibold text-[#1C2421]">
                          {item.name}
                        </span>
                        <span className="text-[calc(13.5px*var(--reading-scale))] font-semibold text-[#0F5C43]">
                          ({toBengaliDigits(item.quantity)})
                        </span>
                      </div>
                      {item.holder && (
                        <div className="mt-0.5 text-[calc(13.5px*var(--reading-scale))] text-[#5A6560]">
                          নোট: {item.holder}
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="relative flex shrink-0 items-center gap-1.5" data-samana-menu>
                    {confirmDeleteId === item.id ? (
                      <>
                        <button
                          type="button"
                          disabled={isBusy}
                          onClick={() => void handleDeleteItem(item.id)}
                          className="inline-flex min-h-8 items-center rounded-lg border border-[#E5C5C0] bg-[#FDF4F3] px-2.5 py-1 text-[12.5px] font-semibold text-[#8C2D25] hover:border-[#8C2D25]"
                        >
                          হ্যাঁ, ডিলিট
                        </button>
                        <button
                          type="button"
                          disabled={isBusy}
                          onClick={() => setConfirmDeleteId(null)}
                          className="inline-flex min-h-8 items-center rounded-lg border border-[#E5DFD3] bg-white px-2.5 py-1 text-[12.5px] font-medium text-[#5A6560]"
                        >
                          না
                        </button>
                      </>
                    ) : (
                      <>
                        <button
                          type="button"
                          disabled={isBusy}
                          onClick={() =>
                            setOpenMenuId((prev) => (prev === item.id ? null : item.id))
                          }
                          aria-label="অপশন মেনু"
                          aria-expanded={openMenuId === item.id}
                          aria-haspopup="menu"
                          className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-transparent text-[#5A6560] transition-colors duration-150 hover:border-[#E5DFD3] hover:bg-[#FAF8F4] hover:text-[#1C2421] disabled:opacity-60"
                        >
                          <MoreVertical className="h-4.5 w-4.5" strokeWidth={2} aria-hidden="true" />
                        </button>

                        {openMenuId === item.id && (
                          <div
                            role="menu"
                            className="absolute top-full right-0 z-20 mt-1 w-32 rounded-lg border border-[#E5DFD3] bg-white p-1 shadow-md"
                          >
                            <button
                              type="button"
                              role="menuitem"
                              onClick={() => startEditing(item)}
                              className="flex w-full items-center gap-2 rounded-md px-2.5 py-1.5 text-left text-[13px] font-medium text-[#1C2421] transition-colors hover:bg-[#EAF5F0] hover:text-[#0F5C43]"
                            >
                              <Pencil className="h-3.5 w-3.5 shrink-0" strokeWidth={1.9} aria-hidden="true" />
                              <span>এডিট</span>
                            </button>
                            <button
                              type="button"
                              role="menuitem"
                              onClick={() => {
                                setOpenMenuId(null);
                                setConfirmDeleteId(item.id);
                              }}
                              className="flex w-full items-center gap-2 rounded-md px-2.5 py-1.5 text-left text-[13px] font-medium text-[#8C2D25] transition-colors hover:bg-[#FDF4F3]"
                            >
                              <Trash2 className="h-3.5 w-3.5 shrink-0" strokeWidth={1.9} aria-hidden="true" />
                              <span>ডিলিট</span>
                            </button>
                          </div>
                        )}
                      </>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
}
