-- ============================================================
-- GMTBOOKINGS — Supabase Database Schema
-- Run this in your Supabase SQL Editor (Dashboard > SQL Editor)
-- ============================================================

-- ── EXTENSIONS ──────────────────────────────────────────────
create extension if not exists "uuid-ossp";

-- ── PROFILES (extends Supabase auth.users) ──────────────────
create table public.profiles (
  id           uuid references auth.users(id) on delete cascade primary key,
  first_name   text not null,
  last_name    text not null,
  email        text not null unique,
  phone        text,
  avatar_url   text,
  role         text not null default 'user' check (role in ('user', 'admin')),
  created_at   timestamptz default now(),
  updated_at   timestamptz default now()
);

alter table public.profiles enable row level security;

create policy "Users can view own profile"
  on public.profiles for select
  using (auth.uid() = id);

create policy "Users can update own profile"
  on public.profiles for update
  using (auth.uid() = id);

create policy "Admins can view all profiles"
  on public.profiles for select
  using (
    exists (
      select 1 from public.profiles
      where id = auth.uid() and role = 'admin'
    )
  );

-- Auto-create profile on signup
create or replace function public.handle_new_user()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  insert into public.profiles (id, email, first_name, last_name, phone)
  values (
    new.id,
    new.email,
    coalesce(new.raw_user_meta_data->>'first_name', ''),
    coalesce(new.raw_user_meta_data->>'last_name', ''),
    coalesce(new.raw_user_meta_data->>'phone', '')
  );
  return new;
end;
$$;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();

-- ── CELEBRITIES ──────────────────────────────────────────────
create table public.celebrities (
  id           uuid default uuid_generate_v4() primary key,
  name         text not null,
  slug         text not null unique,
  category     text not null check (category in ('Actor','Musician','Athlete','Influencer','Comedian','TV Personality')),
  nationality  text,
  bio          text,
  fee_range    text default 'Contact for pricing',
  image_url    text,
  services     text[],
  status       text not null default 'active' check (status in ('active', 'pending', 'inactive')),
  featured     boolean default false,
  created_by   uuid references public.profiles(id),
  created_at   timestamptz default now(),
  updated_at   timestamptz default now()
);

alter table public.celebrities enable row level security;

-- Public read for active celebrities
create policy "Anyone can view active celebrities"
  on public.celebrities for select
  using (status = 'active');

-- Admins can do everything
create policy "Admins full access celebrities"
  on public.celebrities for all
  using (
    exists (
      select 1 from public.profiles
      where id = auth.uid() and role = 'admin'
    )
  );

-- Slug generation helper
create or replace function public.slugify(text)
returns text language sql immutable as $$
  select lower(regexp_replace(regexp_replace($1, '[^a-zA-Z0-9\s-]', '', 'g'), '\s+', '-', 'g'))
$$;

-- Auto-generate slug on insert
create or replace function public.set_celebrity_slug()
returns trigger language plpgsql as $$
declare
  base_slug text;
  new_slug  text;
  counter   int := 0;
begin
  base_slug := public.slugify(new.name);
  new_slug  := base_slug;
  while exists (select 1 from public.celebrities where slug = new_slug and id != new.id) loop
    counter   := counter + 1;
    new_slug  := base_slug || '-' || counter;
  end loop;
  new.slug := new_slug;
  return new;
end;
$$;

create trigger before_celebrity_insert
  before insert on public.celebrities
  for each row execute procedure public.set_celebrity_slug();

-- ── BOOKINGS ─────────────────────────────────────────────────
create table public.bookings (
  id            uuid default uuid_generate_v4() primary key,
  user_id       uuid references public.profiles(id) on delete cascade not null,
  celebrity_id  uuid references public.celebrities(id) on delete cascade not null,
  event_type    text not null,
  event_date    date not null,
  event_location text not null,
  budget_range  text,
  notes         text,
  status        text not null default 'pending' check (status in ('pending','confirmed','rejected','cancelled')),
  admin_notes   text,
  created_at    timestamptz default now(),
  updated_at    timestamptz default now()
);

alter table public.bookings enable row level security;

create policy "Users can view own bookings"
  on public.bookings for select
  using (auth.uid() = user_id);

create policy "Users can create bookings"
  on public.bookings for insert
  with check (auth.uid() = user_id);

create policy "Users can cancel own bookings"
  on public.bookings for update
  using (auth.uid() = user_id and status = 'pending');

create policy "Admins full access bookings"
  on public.bookings for all
  using (
    exists (
      select 1 from public.profiles
      where id = auth.uid() and role = 'admin'
    )
  );

-- ── CONTACT ENQUIRIES ────────────────────────────────────────
create table public.enquiries (
  id          uuid default uuid_generate_v4() primary key,
  name        text not null,
  email       text not null,
  event_type  text,
  celebrity   text,
  message     text,
  status      text default 'new' check (status in ('new','read','replied')),
  created_at  timestamptz default now()
);

alter table public.enquiries enable row level security;

create policy "Anyone can insert enquiries"
  on public.enquiries for insert
  with check (true);

create policy "Admins can view enquiries"
  on public.enquiries for all
  using (
    exists (
      select 1 from public.profiles
      where id = auth.uid() and role = 'admin'
    )
  );

-- ── UPDATED_AT TRIGGER ───────────────────────────────────────
create or replace function public.set_updated_at()
returns trigger language plpgsql as $$
begin
  new.updated_at := now();
  return new;
end;
$$;

create trigger set_profiles_updated_at    before update on public.profiles    for each row execute procedure public.set_updated_at();
create trigger set_celebrities_updated_at before update on public.celebrities for each row execute procedure public.set_updated_at();
create trigger set_bookings_updated_at    before update on public.bookings    for each row execute procedure public.set_updated_at();

-- ── STORAGE BUCKETS ──────────────────────────────────────────
-- Run these in Supabase Dashboard > Storage, OR via SQL:
insert into storage.buckets (id, name, public)
values ('celebrity-images', 'celebrity-images', true)
on conflict do nothing;

insert into storage.buckets (id, name, public)
values ('avatars', 'avatars', true)
on conflict do nothing;

-- Storage policies for celebrity-images
create policy "Public read celebrity images"
  on storage.objects for select
  using (bucket_id = 'celebrity-images');

create policy "Admins can upload celebrity images"
  on storage.objects for insert
  with check (
    bucket_id = 'celebrity-images' and
    exists (
      select 1 from public.profiles
      where id = auth.uid() and role = 'admin'
    )
  );

create policy "Admins can update celebrity images"
  on storage.objects for update
  using (
    bucket_id = 'celebrity-images' and
    exists (
      select 1 from public.profiles
      where id = auth.uid() and role = 'admin'
    )
  );

create policy "Admins can delete celebrity images"
  on storage.objects for delete
  using (
    bucket_id = 'celebrity-images' and
    exists (
      select 1 from public.profiles
      where id = auth.uid() and role = 'admin'
    )
  );

-- Storage policies for avatars
create policy "Public read avatars"
  on storage.objects for select
  using (bucket_id = 'avatars');

create policy "Users can upload own avatar"
  on storage.objects for insert
  with check (
    bucket_id = 'avatars' and
    auth.uid()::text = (storage.foldername(name))[1]
  );

-- ── SEED DATA (sample celebrities) ───────────────────────────
insert into public.celebrities (name, slug, category, nationality, bio, fee_range, services, featured) values
  ('Leonardo DiCaprio', 'leonardo-dicaprio', 'Actor', 'American',
   'Academy Award-winning actor celebrated worldwide for Titanic, Inception, and The Revenant. Also a prominent environmental activist.',
   '$500K+', ARRAY['Corporate Events','Meet & Greet','Charity Galas','Brand Campaigns'], true),
  ('Beyoncé', 'beyonce', 'Musician', 'American',
   'Iconic singer, songwriter, and performer with record-breaking world tours and a legendary music catalog spanning two decades.',
   '$2M+', ARRAY['Concerts','Private Events','Brand Campaigns'], true),
  ('Cristiano Ronaldo', 'cristiano-ronaldo', 'Athlete', 'Portuguese',
   'One of the greatest footballers of all time with multiple Ballon d''Or awards and an unmatched global fan following.',
   '$1M+', ARRAY['Corporate Events','Brand Campaigns','Endorsements','Appearances'], true),
  ('Priyanka Chopra', 'priyanka-chopra', 'Actor', 'Indian',
   'Global actress, producer, and UNICEF Goodwill Ambassador known for Quantico and her Hollywood and Bollywood filmography.',
   '$200K+', ARRAY['Events','Meet & Greet','Brand Campaigns','Video Messages'], true),
  ('Kevin Hart', 'kevin-hart', 'Comedian', 'American',
   'Stand-up comedian and actor who has performed to sold-out arenas worldwide and starred in numerous blockbuster films.',
   '$300K+', ARRAY['Comedy Shows','Corporate Events','Brand Campaigns'], false),
  ('Dua Lipa', 'dua-lipa', 'Musician', 'British-Albanian',
   'Chart-topping pop star with sold-out world tours, multiple Grammy nominations, and a massive global social media presence.',
   '$800K+', ARRAY['Concerts','Private Events','Brand Campaigns','Appearances'], true),
  ('LeBron James', 'lebron-james', 'Athlete', 'American',
   'NBA all-time leading scorer, 4x champion, entrepreneur, and philanthropist committed to education in underserved communities.',
   '$1.5M+', ARRAY['Corporate Events','Brand Campaigns','Endorsements','Charity Events'], false),
  ('Zendaya', 'zendaya', 'Actor', 'American',
   'Emmy-winning actress known for Euphoria and the Spider-Man franchise. A generation-defining fashion and cultural icon.',
   '$400K+', ARRAY['Events','Meet & Greet','Brand Campaigns','Red Carpet Appearances'], true),
  ('MrBeast', 'mrbeast', 'Influencer', 'American',
   'World''s most subscribed YouTuber, known for elaborate challenges, philanthropy, and a rapidly growing media empire.',
   '$250K+', ARRAY['Events','Brand Campaigns','Video Content','Appearances'], false),
  ('Ryan Reynolds', 'ryan-reynolds', 'Actor', 'Canadian',
   'Actor turned entrepreneur known for Deadpool, Free Guy, and owning successful ventures including Aviation Gin and Wrexham FC.',
   '$700K+', ARRAY['Events','Brand Campaigns','Video Messages','Corporate Events'], false),
  ('Cardi B', 'cardi-b', 'Musician', 'American',
   'Grammy-winning rapper and cultural phenomenon known for chart-topping hits and an unapologetically bold personality.',
   '$500K+', ARRAY['Concerts','Events','Brand Campaigns'], false),
  ('Kim Kardashian', 'kim-kardashian', 'TV Personality', 'American',
   'Media personality, businesswoman, and founder of SKIMS. One of the most followed personalities on social media worldwide.',
   '$600K+', ARRAY['Events','Brand Campaigns','Endorsements','Appearances'], false);
