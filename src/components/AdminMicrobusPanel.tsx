import { useCallback, useEffect, useState, type FormEvent } from 'react';
import { MapPin, Pencil, Plus, RefreshCw, Trash2, X } from 'lucide-react';
import { supabase } from '../lib/supabase';
import type { MicrobusContact } from '../types/content';
import { formatBadgeNumber, toBengaliDigits } from '../utils/formatters';

interface ContactFormValues {
  area: string;
  driverName: string;
  phone: string;
  vehicleInfo: string;
  notes: string;
}

const EMPTY_FORM: ContactFormValues = {
  area: '',
  driverName: '',
  phone: '',
  vehicleInfo: '',
  notes: '',
};

/**
 * Admin CRUD panel inside /admin for managing microbus/transport numbers
 * stored in Supabase `microbus_contacts`.
 */
export function AdminMicrobusPanel() {
  const [contacts, setContacts] = useState<MicrobusContact[]>([]);
  const [loading, setLoading] = useState(false);
  const [errorText, setErrorText] = useState('');

  const [showAddForm, setShowAddForm] = useState(false);
  const [addForm, setAddForm] = useState<ContactFormValues>(EMPTY_FORM);
  const [adding, setAdding] = useState(false);

  const [editingId, setEditingId] = useState<string | null>(null);
  const [editForm, setEditForm] = useState<ContactFormValues>(EMPTY_FORM);
  const [busyId, setBusyId] = useState<string | null>(null);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);

  const loadContacts = useCallback(async () => {
    if (!supabase) {
      return;
    }
    setLoading(true);
    setErrorText('');

    const { data, error } = await supabase
      .from('microbus_contacts')
      .select('*')
      .order('area', { ascending: true })
      .order('created_at', { ascending: false });

    setLoading(false);
    if (error) {
      setErrorText(`নম্বরগুলো লোড করা যায়নি (${error.message})`);
      return;
    }

    setContacts((data ?? []) as MicrobusContact[]);
  }, []);

  useEffect(() => {
    void loadContacts();
  }, [loadContacts]);

  const handleAdd = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!supabase) {
      return;
    }
    const area = addForm.area.trim();
    const driverName = addForm.driverName.trim();
    const phone = addForm.phone.trim();
    if (!area || !driverName || !phone) {
      setErrorText('মারকাজ/এলাকা, নাম এবং মোবাইল নম্বর আবশ্যক।');
      return;
    }

    setAdding(true);
    setErrorText('');
    const { data, error } = await supabase
      .from('microbus_contacts')
      .insert({
        area,
        driver_name: driverName,
        phone,
        vehicle_info: addForm.vehicleInfo.trim() || null,
        notes: addForm.notes.trim() || null,
      })
      .select()
      .single();

    setAdding(false);
    if (error || !data) {
      setErrorText(
        error?.message ? `যোগ করা যায়নি (${error.message})` : 'নম্বর যোগ করা যায়নি।'
      );
      return;
    }

    setContacts((prev) =>
      [data as MicrobusContact, ...prev].sort((a, b) => a.area.localeCompare(b.area))
    );
    setAddForm(EMPTY_FORM);
    setShowAddForm(false);
  };

  const startEditing = (item: MicrobusContact) => {
    setEditingId(item.id);
    setEditForm({
      area: item.area,
      driverName: item.driver_name,
      phone: item.phone,
      vehicleInfo: item.vehicle_info ?? '',
      notes: item.notes ?? '',
    });
    setConfirmDeleteId(null);
    setErrorText('');
  };

  const handleSaveEdit = async (id: string) => {
    if (!supabase) {
      return;
    }
    const area = editForm.area.trim();
    const driverName = editForm.driverName.trim();
    const phone = editForm.phone.trim();
    if (!area || !driverName || !phone) {
      setErrorText('মারকাজ/এলাকা, নাম এবং মোবাইল নম্বর খালি রাখা যাবে না।');
      return;
    }

    setBusyId(id);
    setErrorText('');
    const { data, error } = await supabase
      .from('microbus_contacts')
      .update({
        area,
        driver_name: driverName,
        phone,
        vehicle_info: editForm.vehicleInfo.trim() || null,
        notes: editForm.notes.trim() || null,
        updated_at: new Date().toISOString(),
      })
      .eq('id', id)
      .select()
      .single();

    setBusyId(null);
    if (error || !data) {
      setErrorText(
        error?.message ? `আপডেট করা যায়নি (${error.message})` : 'আপডেট করা যায়নি।'
      );
      return;
    }

    const updated = data as MicrobusContact;
    setContacts((prev) =>
      prev
        .map((row) => (row.id === id ? updated : row))
        .sort((a, b) => a.area.localeCompare(b.area))
    );
    setEditingId(null);
  };

  const handleDelete = async (id: string) => {
    if (!supabase) {
      return;
    }
    setBusyId(id);
    setErrorText('');
    const { error } = await supabase.from('microbus_contacts').delete().eq('id', id);
    setBusyId(null);
    setConfirmDeleteId(null);

    if (error) {
      setErrorText(`ডিলিট করা যায়নি (${error.message})`);
      return;
    }

    setContacts((prev) => prev.filter((row) => row.id !== id));
  };

  return (
    <div className="space-y-4">
      {/* Sub-toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[#E5DFD3] bg-white px-4 py-3">
        <div className="text-[13.5px] font-medium text-[#5A6560]">
          মোট সংরক্ষিত নম্বর:{' '}
          <strong className="font-semibold text-[#1C2421]">
            {toBengaliDigits(contacts.length)}টি
          </strong>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            disabled={loading}
            onClick={() => void loadContacts()}
            className="inline-flex min-h-9 items-center gap-1.5 rounded-lg border border-[#E5DFD3] bg-[#FAF8F4] px-3 py-1.5 text-[13px] font-medium text-[#1C2421] transition-colors duration-150 hover:border-[#9CC7B4] hover:text-[#0F5C43] disabled:opacity-60"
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
            onClick={() => {
              setShowAddForm((prev) => !prev);
              setErrorText('');
            }}
            className="inline-flex min-h-9 items-center gap-1.5 rounded-lg border border-[#0F5C43] bg-[#0F5C43] px-3 py-1.5 text-[13px] font-semibold text-white transition-colors duration-150 hover:bg-[#0B4A35]"
          >
            {showAddForm ? (
              <X className="h-3.5 w-3.5 shrink-0" strokeWidth={2} aria-hidden="true" />
            ) : (
              <Plus className="h-3.5 w-3.5 shrink-0" strokeWidth={2} aria-hidden="true" />
            )}
            <span>{showAddForm ? 'বন্ধ করুন' : 'নতুন যোগ করুন'}</span>
          </button>
        </div>
      </div>

      {errorText && (
        <p
          role="alert"
          className="rounded-xl border border-[#E5C5C0] bg-[#FDF4F3] px-4 py-3 text-[13.5px] text-[#8C2D25]"
        >
          {errorText}
        </p>
      )}

      {/* Add Form */}
      {showAddForm && (
        <form
          onSubmit={handleAdd}
          className="space-y-3 rounded-xl border border-[#E5DFD3] bg-white p-4 sm:p-5"
        >
          <div className="text-[15px] font-semibold text-[#1C2421]">
            নতুন মাইক্রোবাসের নম্বর যোগ করুন
          </div>

          <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
            <div>
              <label
                htmlFor="mb-area"
                className="mb-1 block text-[13px] font-medium text-[#1C2421]"
              >
                মারকাজ / এলাকা *
              </label>
              <input
                id="mb-area"
                type="text"
                required
                value={addForm.area}
                onChange={(event) =>
                  setAddForm((prev) => ({ ...prev, area: event.target.value }))
                }
                placeholder="যেমন: কাকরাইল মারকাজ / ময়মনসিংহ"
                className="min-h-10 w-full rounded-lg border border-[#E5DFD3] bg-[#FAF8F4] px-3 py-2 text-[14.5px] text-[#1C2421] placeholder:text-[#5A6560]/75 focus:border-[#0F5C43] focus:bg-white focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="mb-driver"
                className="mb-1 block text-[13px] font-medium text-[#1C2421]"
              >
                চালক / মালিকের নাম *
              </label>
              <input
                id="mb-driver"
                type="text"
                required
                value={addForm.driverName}
                onChange={(event) =>
                  setAddForm((prev) => ({ ...prev, driverName: event.target.value }))
                }
                placeholder="যেমন: মোঃ করিম ভাই"
                className="min-h-10 w-full rounded-lg border border-[#E5DFD3] bg-[#FAF8F4] px-3 py-2 text-[14.5px] text-[#1C2421] placeholder:text-[#5A6560]/75 focus:border-[#0F5C43] focus:bg-white focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="mb-phone"
                className="mb-1 block text-[13px] font-medium text-[#1C2421]"
              >
                মোবাইল নম্বর *
              </label>
              <input
                id="mb-phone"
                type="tel"
                dir="ltr"
                required
                value={addForm.phone}
                onChange={(event) =>
                  setAddForm((prev) => ({ ...prev, phone: event.target.value }))
                }
                placeholder="01700-000000"
                className="min-h-10 w-full rounded-lg border border-[#E5DFD3] bg-[#FAF8F4] px-3 py-2 text-[14.5px] text-[#1C2421] placeholder:text-[#5A6560]/75 focus:border-[#0F5C43] focus:bg-white focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="mb-vehicle"
                className="mb-1 block text-[13px] font-medium text-[#1C2421]"
              >
                গাড়ির ধরন / আসন (ঐচ্ছিক)
              </label>
              <input
                id="mb-vehicle"
                type="text"
                value={addForm.vehicleInfo}
                onChange={(event) =>
                  setAddForm((prev) => ({ ...prev, vehicleInfo: event.target.value }))
                }
                placeholder="যেমন: হাইয়েস (১২ সিট)"
                className="min-h-10 w-full rounded-lg border border-[#E5DFD3] bg-[#FAF8F4] px-3 py-2 text-[14.5px] text-[#1C2421] placeholder:text-[#5A6560]/75 focus:border-[#0F5C43] focus:bg-white focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="mb-notes"
              className="mb-1 block text-[13px] font-medium text-[#1C2421]"
            >
              নোট (ঐচ্ছিক)
            </label>
            <input
              id="mb-notes"
              type="text"
              value={addForm.notes}
              onChange={(event) =>
                setAddForm((prev) => ({ ...prev, notes: event.target.value }))
              }
              placeholder="যেমন: জামাত আনা-নেওয়া, রাত-দিন যোগাযোগ করা যায়"
              className="min-h-10 w-full rounded-lg border border-[#E5DFD3] bg-[#FAF8F4] px-3 py-2 text-[14.5px] text-[#1C2421] placeholder:text-[#5A6560]/75 focus:border-[#0F5C43] focus:bg-white focus:outline-none"
            />
          </div>

          <div className="flex justify-end gap-2 pt-1">
            <button
              type="button"
              onClick={() => setShowAddForm(false)}
              className="inline-flex min-h-10 items-center rounded-lg border border-[#E5DFD3] bg-white px-4 py-1.5 text-[14px] font-medium text-[#5A6560] hover:border-[#9CC7B4] hover:text-[#1C2421]"
            >
              বাতিল
            </button>
            <button
              type="submit"
              disabled={adding}
              className="inline-flex min-h-10 items-center gap-1.5 rounded-lg border border-[#0F5C43] bg-[#0F5C43] px-4 py-1.5 text-[14px] font-semibold text-white transition-colors duration-150 hover:bg-[#0B4A35] disabled:opacity-60"
            >
              <Plus className="h-4 w-4 shrink-0" strokeWidth={2} aria-hidden="true" />
              <span>{adding ? 'যোগ হচ্ছে...' : 'সেভ করুন'}</span>
            </button>
          </div>
        </form>
      )}

      {/* List */}
      {loading && contacts.length === 0 ? (
        <div className="rounded-xl border border-[#E5DFD3] bg-white px-5 py-8 text-center text-[15px] text-[#5A6560]">
          নম্বরগুলো লোড হচ্ছে...
        </div>
      ) : contacts.length === 0 ? (
        <div className="rounded-xl border border-[#E5DFD3] bg-white px-5 py-8 text-center text-[15px] text-[#5A6560]">
          এখনো কোনো মাইক্রোবাসের নম্বর যোগ করা হয়নি। উপরের "নতুন যোগ করুন" বাটনে ক্লিক করে যোগ করুন।
        </div>
      ) : (
        <div className="space-y-3">
          {contacts.map((item, idx) => {
            const isEditing = editingId === item.id;
            const isBusy = busyId === item.id;

            if (isEditing) {
              return (
                <div
                  key={item.id}
                  className="space-y-3 rounded-xl border border-[#9CC7B4] bg-white p-4 sm:p-5"
                >
                  <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                    <input
                      type="text"
                      value={editForm.area}
                      onChange={(event) =>
                        setEditForm((prev) => ({ ...prev, area: event.target.value }))
                      }
                      placeholder="মারকাজ / এলাকা *"
                      className="min-h-10 rounded-lg border border-[#E5DFD3] bg-[#FAF8F4] px-3 py-1.5 text-[14.5px] text-[#1C2421] focus:border-[#0F5C43] focus:bg-white focus:outline-none"
                    />
                    <input
                      type="text"
                      value={editForm.driverName}
                      onChange={(event) =>
                        setEditForm((prev) => ({ ...prev, driverName: event.target.value }))
                      }
                      placeholder="চালক / মালিকের নাম *"
                      className="min-h-10 rounded-lg border border-[#E5DFD3] bg-[#FAF8F4] px-3 py-1.5 text-[14.5px] text-[#1C2421] focus:border-[#0F5C43] focus:bg-white focus:outline-none"
                    />
                    <input
                      type="tel"
                      dir="ltr"
                      value={editForm.phone}
                      onChange={(event) =>
                        setEditForm((prev) => ({ ...prev, phone: event.target.value }))
                      }
                      placeholder="মোবাইল নম্বর *"
                      className="min-h-10 rounded-lg border border-[#E5DFD3] bg-[#FAF8F4] px-3 py-1.5 text-[14.5px] text-[#1C2421] focus:border-[#0F5C43] focus:bg-white focus:outline-none"
                    />
                    <input
                      type="text"
                      value={editForm.vehicleInfo}
                      onChange={(event) =>
                        setEditForm((prev) => ({ ...prev, vehicleInfo: event.target.value }))
                      }
                      placeholder="গাড়ির ধরন / আসন (ঐচ্ছিক)"
                      className="min-h-10 rounded-lg border border-[#E5DFD3] bg-[#FAF8F4] px-3 py-1.5 text-[14.5px] text-[#1C2421] focus:border-[#0F5C43] focus:bg-white focus:outline-none"
                    />
                  </div>
                  <input
                    type="text"
                    value={editForm.notes}
                    onChange={(event) =>
                      setEditForm((prev) => ({ ...prev, notes: event.target.value }))
                    }
                    placeholder="নোট (ঐচ্ছিক)"
                    className="min-h-10 w-full rounded-lg border border-[#E5DFD3] bg-[#FAF8F4] px-3 py-1.5 text-[14.5px] text-[#1C2421] focus:border-[#0F5C43] focus:bg-white focus:outline-none"
                  />
                  <div className="flex justify-end gap-2">
                    <button
                      type="button"
                      disabled={isBusy}
                      onClick={() => setEditingId(null)}
                      className="inline-flex min-h-9 items-center rounded-lg border border-[#E5DFD3] bg-white px-3 py-1.5 text-[13px] font-medium text-[#5A6560]"
                    >
                      বাতিল
                    </button>
                    <button
                      type="button"
                      disabled={isBusy}
                      onClick={() => void handleSaveEdit(item.id)}
                      className="inline-flex min-h-9 items-center rounded-lg border border-[#0F5C43] bg-[#0F5C43] px-3.5 py-1.5 text-[13px] font-semibold text-white hover:bg-[#0B4A35] disabled:opacity-60"
                    >
                      {isBusy ? 'সেভ হচ্ছে...' : 'সেভ করুন'}
                    </button>
                  </div>
                </div>
              );
            }

            return (
              <article
                key={item.id}
                className="overflow-hidden rounded-xl border border-[#E5DFD3] bg-white"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#D6E6DE] bg-[#F6FAF8] px-4 py-2.5 sm:px-5">
                  <div className="flex items-center gap-2 text-[13.5px] font-semibold text-[#0F5C43]">
                    <span className="inline-flex h-6 min-w-6.5 items-center justify-center rounded border border-[#9CC7B4] bg-[#E6F3EC] px-1.5 text-[12px] tabular-nums">
                      {formatBadgeNumber(idx + 1)}
                    </span>
                    <MapPin className="h-3.5 w-3.5 shrink-0" strokeWidth={2} aria-hidden="true" />
                    <span>{item.area}</span>
                  </div>
                  {item.vehicle_info && (
                    <span className="text-[12.5px] font-medium text-[#5A6560]">
                      {item.vehicle_info}
                    </span>
                  )}
                </div>

                <div className="flex flex-col gap-3 px-4 py-3.5 sm:flex-row sm:items-center sm:justify-between sm:px-5">
                  <div className="min-w-0">
                    <div className="text-[15.5px] font-semibold text-[#1C2421]">
                      {item.driver_name}
                    </div>
                    <div
                      dir="ltr"
                      className="mt-0.5 inline-block text-[14.5px] font-medium tabular-nums tracking-wide text-[#0F5C43]"
                    >
                      {item.phone}
                    </div>
                    {item.notes && (
                      <div className="mt-0.5 text-[13px] text-[#5A6560]">{item.notes}</div>
                    )}
                  </div>

                  <div className="flex shrink-0 items-center gap-2">
                    {confirmDeleteId === item.id ? (
                      <>
                        <button
                          type="button"
                          disabled={isBusy}
                          onClick={() => void handleDelete(item.id)}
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
                          না
                        </button>
                      </>
                    ) : (
                      <>
                        <button
                          type="button"
                          disabled={isBusy}
                          onClick={() => startEditing(item)}
                          className="inline-flex min-h-9 items-center gap-1.5 rounded-lg border border-[#E5DFD3] bg-[#FAF8F4] px-3 py-1.5 text-[13px] font-medium text-[#1C2421] transition-colors duration-150 hover:border-[#9CC7B4] hover:text-[#0F5C43] disabled:opacity-60"
                        >
                          <Pencil className="h-3.5 w-3.5 shrink-0" strokeWidth={1.9} aria-hidden="true" />
                          <span>এডিট</span>
                        </button>
                        <button
                          type="button"
                          disabled={isBusy}
                          onClick={() => setConfirmDeleteId(item.id)}
                          className="inline-flex min-h-9 items-center gap-1.5 rounded-lg border border-[#E5DFD3] bg-white px-3 py-1.5 text-[13px] font-medium text-[#5A6560] transition-colors duration-150 hover:border-[#E5C5C0] hover:text-[#8C2D25] disabled:opacity-60"
                        >
                          <Trash2 className="h-3.5 w-3.5 shrink-0" strokeWidth={1.9} aria-hidden="true" />
                          <span>ডিলিট</span>
                        </button>
                      </>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
