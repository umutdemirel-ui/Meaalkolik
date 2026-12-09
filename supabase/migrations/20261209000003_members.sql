-- Separate campus membership: an existing Auth account is not automatically approved.
create table public.meaalkolik_members (
  user_id uuid primary key references auth.users(id) on delete cascade,
  display_name text not null check (char_length(display_name) between 1 and 80),
  class_id uuid references public.meaalkolik_classes(id) on delete set null,
  role text not null default 'student' check (role in ('student', 'moderator', 'admin', 'super_admin')),
  approved boolean not null default false,
  created_at timestamptz not null default now()
);
alter table public.meaalkolik_members enable row level security;
revoke all on public.meaalkolik_members from anon, authenticated;
grant select on public.meaalkolik_members to authenticated;
create policy "Campus members can read their own membership" on public.meaalkolik_members for select to authenticated using (user_id = (select auth.uid()));
