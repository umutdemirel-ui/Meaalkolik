-- MEAALKOLİK's public, school-published timetable. Do not store student data here.
create table public.meaalkolik_classes (
  id uuid primary key default gen_random_uuid(),
  name text not null unique check (char_length(name) between 1 and 40),
  grade integer not null check (grade between 9 and 12)
);
create table public.meaalkolik_schedules (
  id uuid primary key default gen_random_uuid(),
  class_id uuid not null references public.meaalkolik_classes(id) on delete cascade,
  weekday integer not null check (weekday between 1 and 5),
  period integer not null check (period between 1 and 12),
  subject text not null check (char_length(subject) between 1 and 100),
  teacher text check (char_length(teacher) <= 100),
  starts_at time not null,
  ends_at time not null check (ends_at > starts_at),
  classroom text check (char_length(classroom) <= 100),
  unique (class_id, weekday, period)
);
alter table public.meaalkolik_classes enable row level security;
alter table public.meaalkolik_schedules enable row level security;
create policy "Public can read campus classes" on public.meaalkolik_classes for select to anon, authenticated using (true);
create policy "Public can read campus schedules" on public.meaalkolik_schedules for select to anon, authenticated using (true);
revoke insert, update, delete, truncate, references, trigger on public.meaalkolik_classes, public.meaalkolik_schedules from anon, authenticated;
grant select on public.meaalkolik_classes, public.meaalkolik_schedules to anon, authenticated;
