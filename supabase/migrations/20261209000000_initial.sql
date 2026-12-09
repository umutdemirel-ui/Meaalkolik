-- Initial public, non-sensitive campus data. No anonymous writes.
create table public.meaalkolik_events (
 id uuid primary key default gen_random_uuid(), title text not null check (char_length(title) between 1 and 200),
 category text not null, starts_at timestamptz not null, description text, created_at timestamptz not null default now()
);
create table public.meaalkolik_announcements (
 id uuid primary key default gen_random_uuid(), title text not null check (char_length(title) between 1 and 200),
 body text not null, created_at timestamptz not null default now()
);
create table public.meaalkolik_league_scores (
 id uuid primary key default gen_random_uuid(), class_name text not null unique,
 grade integer not null check (grade between 9 and 12), points numeric not null default 0,
 change numeric not null default 0, updated_at timestamptz not null default now()
);
alter table public.meaalkolik_events enable row level security;
alter table public.meaalkolik_announcements enable row level security;
alter table public.meaalkolik_league_scores enable row level security;
create policy "Public can read events" on public.meaalkolik_events for select to anon, authenticated using (true);
create policy "Public can read announcements" on public.meaalkolik_announcements for select to anon, authenticated using (true);
create policy "Public can read class scores" on public.meaalkolik_league_scores for select to anon, authenticated using (true);
-- Sensitive student records and role management are deliberately not exposed by this initial migration.
