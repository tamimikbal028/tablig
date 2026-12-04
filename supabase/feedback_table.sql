-- ============================================================================
-- তাবলীগ (tablig.pages.dev) — ভুল সংশোধন ও পরামর্শ (Feedback) টেবিলের SQL
-- এই ফাইলটি Supabase Dashboard -> SQL Editor-এ কপি-পেস্ট করে Run করুন।
-- ============================================================================

create extension if not exists pgcrypto;

create table if not exists public.feedback_submissions (
  id uuid primary key default gen_random_uuid(),
  feedback_type text not null check (feedback_type in ('correction', 'suggestion')),
  topic text,
  page_path text,
  message text not null check (char_length(trim(message)) > 0),
  sender_name text,
  contact_info text,
  image_urls text[] not null default '{}',
  status text not null default 'pending' check (status in ('pending', 'resolved')),
  created_at timestamptz not null default now()
);

-- আগের তৈরি টেবিলে যদি status কলাম না থাকে, তবে নিরাপদে যোগ করা হচ্ছে
alter table public.feedback_submissions
  add column if not exists status text not null default 'pending'
  check (status in ('pending', 'resolved'));

comment on table public.feedback_submissions is 'User corrections and suggestions submitted from the Tablig web app.';

-- Row Level Security (RLS) চালু করা হচ্ছে
alter table public.feedback_submissions enable row level security;

-- সাধারণ ভিজিটর (anon) শুধুমাত্র নতুন ফিডব্যাক জমা (INSERT) দিতে পারবে
-- শুধুমাত্র লগইন করা অ্যাডমিন (authenticated) দেখতে, স্ট্যাটাস আপডেট করতে ও ডিলিট করতে পারবে
grant usage on schema public to anon, authenticated;
grant insert on table public.feedback_submissions to anon, authenticated;
grant select, update, delete on table public.feedback_submissions to authenticated;

drop policy if exists "Allow public feedback inserts" on public.feedback_submissions;
drop policy if exists "Allow authenticated admin select" on public.feedback_submissions;
drop policy if exists "Allow authenticated admin update" on public.feedback_submissions;
drop policy if exists "Allow authenticated admin delete" on public.feedback_submissions;

create policy "Allow public feedback inserts"
  on public.feedback_submissions
  for insert
  to anon, authenticated
  with check (char_length(trim(message)) > 0);

create policy "Allow authenticated admin select"
  on public.feedback_submissions
  for select
  to authenticated
  using (true);

create policy "Allow authenticated admin update"
  on public.feedback_submissions
  for update
  to authenticated
  using (true)
  with check (true);

create policy "Allow authenticated admin delete"
  on public.feedback_submissions
  for delete
  to authenticated
  using (true);
