-- ============================================================================
-- তাবলীগ (tablig.pages.dev) — মাইক্রোবাস যোগাযোগ নম্বর টেবিলের SQL
-- এই ফাইলটি Supabase Dashboard -> SQL Editor-এ কপি-পেস্ট করে Run করুন।
-- ============================================================================

create extension if not exists pgcrypto;

create table if not exists public.microbus_contacts (
  id uuid primary key default gen_random_uuid(),
  area text not null check (char_length(trim(area)) > 0),
  driver_name text not null check (char_length(trim(driver_name)) > 0),
  vehicle_info text,
  phone text not null check (char_length(trim(phone)) > 0),
  notes text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists microbus_contacts_area_idx
  on public.microbus_contacts (area, created_at desc);

comment on table public.microbus_contacts is 'Curated microbus/transport contacts managed by admin and publicly readable in the Tablig app.';

-- Row Level Security (RLS) চালু করা হচ্ছে
alter table public.microbus_contacts enable row level security;

-- সাধারণ ভিজিটর (anon) শুধুমাত্র নম্বরগুলো দেখতে (SELECT) পারবে
-- শুধুমাত্র লগইন করা অ্যাডমিন (authenticated) যোগ, এডিট ও ডিলিট করতে পারবে
grant usage on schema public to anon, authenticated;
grant select on table public.microbus_contacts to anon, authenticated;
grant insert, update, delete on table public.microbus_contacts to authenticated;

drop policy if exists "Allow public microbus select" on public.microbus_contacts;
drop policy if exists "Allow authenticated admin microbus insert" on public.microbus_contacts;
drop policy if exists "Allow authenticated admin microbus update" on public.microbus_contacts;
drop policy if exists "Allow authenticated admin microbus delete" on public.microbus_contacts;

create policy "Allow public microbus select"
  on public.microbus_contacts
  for select
  to anon, authenticated
  using (true);

create policy "Allow authenticated admin microbus insert"
  on public.microbus_contacts
  for insert
  to authenticated
  with check (
    char_length(trim(area)) > 0
    and char_length(trim(driver_name)) > 0
    and char_length(trim(phone)) > 0
  );

create policy "Allow authenticated admin microbus update"
  on public.microbus_contacts
  for update
  to authenticated
  using (true)
  with check (
    char_length(trim(area)) > 0
    and char_length(trim(driver_name)) > 0
    and char_length(trim(phone)) > 0
  );

create policy "Allow authenticated admin microbus delete"
  on public.microbus_contacts
  for delete
  to authenticated
  using (true);
