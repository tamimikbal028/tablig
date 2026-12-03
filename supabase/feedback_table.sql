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
  created_at timestamptz not null default now()
);

comment on table public.feedback_submissions is 'User corrections and suggestions submitted from the Tablig web app.';

-- Row Level Security (RLS) চালু করা হচ্ছে যাতে সাধারণ ইউজাররা অন্যের তথ্য বা মেসেজ পড়তে না পারে
alter table public.feedback_submissions enable row level security;

-- SQL Editor দিয়ে টেবিল তৈরি করলে anon ও authenticated রোলকে INSERT পারমিশন দিতে হয়
grant usage on schema public to anon, authenticated;
grant insert on table public.feedback_submissions to anon, authenticated;

-- পুনরায় রান করলে যেন ডুপ্লিকেট পলিসি এরর না দেয়
drop policy if exists "Allow public feedback inserts" on public.feedback_submissions;

-- শুধুমাত্র নতুন ফিডব্যাক জমা (INSERT) দেওয়ার অনুমতি থাকবে; পড়া/বদলা/ডিলিট শুধুমাত্র Supabase Dashboard থেকে করা যাবে
create policy "Allow public feedback inserts"
  on public.feedback_submissions
  for insert
  to anon, authenticated
  with check (char_length(trim(message)) > 0);
