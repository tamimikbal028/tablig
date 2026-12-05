-- ============================================================================
-- তাবলীগ (tablig.pages.dev) — ইজতেমায়ী সামানা লিস্টের SQL
-- এই ফাইলটি Supabase Dashboard -> SQL Editor-এ কপি-পেস্ট করে Run করুন।
-- ============================================================================

create extension if not exists pgcrypto;

create table if not exists public.samana_lists (
  id uuid primary key default gen_random_uuid(),
  access_code text not null unique,
  title text not null check (char_length(trim(title)) > 0),
  created_at timestamptz not null default now()
);

create table if not exists public.samana_items (
  id uuid primary key default gen_random_uuid(),
  list_id uuid not null references public.samana_lists(id) on delete cascade,
  name text not null check (char_length(trim(name)) > 0),
  quantity text not null default '১টি',
  holder text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists samana_items_list_id_idx on public.samana_items(list_id, created_at);

-- সরাসরি টেবিলে anon অ্যাক্সেস বন্ধ রাখা হচ্ছে (যাতে কেউ অন্যের লিস্ট বা কোড দেখতে না পারে)
alter table public.samana_lists enable row level security;
alter table public.samana_items enable row level security;

revoke all on table public.samana_lists from anon, authenticated;
revoke all on table public.samana_items from anon, authenticated;

-- অস্পষ্ট অক্ষর (0, O, 1, I, L) বাদ দিয়ে ৬ অক্ষরের সহজ ইউনিক কোড তৈরির হেল্পার
create or replace function public.generate_samana_code()
returns text
language plpgsql
security definer
set search_path = public
as $$
declare
  chars constant text := 'ABCDEFGHJKMNPQRSTUVWXYZ23456789';
  candidate text;
  i int;
begin
  loop
    candidate := '';
    for i in 1..6 loop
      candidate := candidate || substr(chars, 1 + floor(random() * length(chars))::int, 1);
    end loop;
    exit when not exists (select 1 from public.samana_lists where access_code = candidate);
  end loop;
  return candidate;
end;
$$;

-- ১. নতুন মসজিদ/মহল্লা/হলের সামানা লিস্ট তৈরি ও ইউনিক কোড রিটার্ন
create or replace function public.create_samana_list(p_title text)
returns jsonb
language plpgsql
security definer
set search_path = public
as $$
declare
  v_title text := trim(coalesce(p_title, ''));
  v_row public.samana_lists;
begin
  if char_length(v_title) = 0 then
    raise exception 'Title is required';
  end if;

  insert into public.samana_lists (access_code, title)
  values (public.generate_samana_code(), v_title)
  returning * into v_row;

  return jsonb_build_object(
    'id', v_row.id,
    'access_code', v_row.access_code,
    'title', v_row.title,
    'created_at', v_row.created_at
  );
end;
$$;

-- ২. সঠিক কোড দিয়ে লিস্ট ও সব আইটেম দেখা
create or replace function public.get_samana_list_by_code(p_code text)
returns jsonb
language plpgsql
security definer
set search_path = public
as $$
declare
  v_code text := upper(trim(coalesce(p_code, '')));
  v_list public.samana_lists;
  v_items jsonb;
begin
  if char_length(v_code) = 0 then
    return null;
  end if;

  select * into v_list
  from public.samana_lists
  where access_code = v_code;

  if not found then
    return null;
  end if;

  select coalesce(
    jsonb_agg(
      jsonb_build_object(
        'id', i.id,
        'name', i.name,
        'quantity', i.quantity,
        'holder', i.holder,
        'created_at', i.created_at,
        'updated_at', i.updated_at
      )
      order by i.created_at asc
    ),
    '[]'::jsonb
  )
  into v_items
  from public.samana_items i
  where i.list_id = v_list.id;

  return jsonb_build_object(
    'list', jsonb_build_object(
      'id', v_list.id,
      'access_code', v_list.access_code,
      'title', v_list.title,
      'created_at', v_list.created_at
    ),
    'items', v_items
  );
end;
$$;

-- ৩. কোড যাচাই করে নতুন সামানা যোগ করা
create or replace function public.add_samana_item(
  p_code text,
  p_name text,
  p_quantity text default '১টি',
  p_holder text default null
)
returns jsonb
language plpgsql
security definer
set search_path = public
as $$
declare
  v_code text := upper(trim(coalesce(p_code, '')));
  v_name text := trim(coalesce(p_name, ''));
  v_qty text := nullif(trim(coalesce(p_quantity, '')), '');
  v_holder text := nullif(trim(coalesce(p_holder, '')), '');
  v_list_id uuid;
  v_item public.samana_items;
begin
  if char_length(v_name) = 0 then
    raise exception 'Item name is required';
  end if;

  select id into v_list_id
  from public.samana_lists
  where access_code = v_code;

  if v_list_id is null then
    raise exception 'Invalid code';
  end if;

  insert into public.samana_items (list_id, name, quantity, holder)
  values (v_list_id, v_name, coalesce(v_qty, '১টি'), v_holder)
  returning * into v_item;

  return jsonb_build_object(
    'id', v_item.id,
    'name', v_item.name,
    'quantity', v_item.quantity,
    'holder', v_item.holder,
    'created_at', v_item.created_at,
    'updated_at', v_item.updated_at
  );
end;
$$;

-- ৪. কোড যাচাই করে আইটেম এডিট করা
create or replace function public.update_samana_item(
  p_code text,
  p_item_id uuid,
  p_name text,
  p_quantity text default '১টি',
  p_holder text default null
)
returns jsonb
language plpgsql
security definer
set search_path = public
as $$
declare
  v_code text := upper(trim(coalesce(p_code, '')));
  v_name text := trim(coalesce(p_name, ''));
  v_qty text := nullif(trim(coalesce(p_quantity, '')), '');
  v_holder text := nullif(trim(coalesce(p_holder, '')), '');
  v_list_id uuid;
  v_item public.samana_items;
begin
  if char_length(v_name) = 0 then
    raise exception 'Item name is required';
  end if;

  select id into v_list_id
  from public.samana_lists
  where access_code = v_code;

  if v_list_id is null then
    raise exception 'Invalid code';
  end if;

  update public.samana_items
  set
    name = v_name,
    quantity = coalesce(v_qty, '১টি'),
    holder = v_holder,
    updated_at = now()
  where id = p_item_id and list_id = v_list_id
  returning * into v_item;

  if not found then
    raise exception 'Item not found';
  end if;

  return jsonb_build_object(
    'id', v_item.id,
    'name', v_item.name,
    'quantity', v_item.quantity,
    'holder', v_item.holder,
    'created_at', v_item.created_at,
    'updated_at', v_item.updated_at
  );
end;
$$;

-- ৫. কোড যাচাই করে আইটেম ডিলিট করা
create or replace function public.delete_samana_item(
  p_code text,
  p_item_id uuid
)
returns boolean
language plpgsql
security definer
set search_path = public
as $$
declare
  v_code text := upper(trim(coalesce(p_code, '')));
  v_list_id uuid;
begin
  select id into v_list_id
  from public.samana_lists
  where access_code = v_code;

  if v_list_id is null then
    raise exception 'Invalid code';
  end if;

  delete from public.samana_items
  where id = p_item_id and list_id = v_list_id;

  return found;
end;
$$;

-- সাধারণ ভিজিটর ও লগইন করা ইউজারদের শুধু RPC ফাংশন চালানোর অনুমতি দেওয়া হচ্ছে
grant usage on schema public to anon, authenticated;
revoke execute on function public.generate_samana_code() from public, anon, authenticated;
grant execute on function public.create_samana_list(text) to anon, authenticated;
grant execute on function public.get_samana_list_by_code(text) to anon, authenticated;
grant execute on function public.add_samana_item(text, text, text, text) to anon, authenticated;
grant execute on function public.update_samana_item(text, uuid, text, text, text) to anon, authenticated;
grant execute on function public.delete_samana_item(text, uuid) to anon, authenticated;
