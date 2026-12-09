-- Private academic results. No student-write or cross-student read policy.
create table public.meaalkolik_exams (
  id uuid primary key default gen_random_uuid(),
  title text not null check (char_length(title) between 1 and 200),
  kind text not null check (kind in ('TYT', 'AYT', 'Diğer')),
  exam_date date not null
);
create table public.meaalkolik_exam_results (
  id uuid primary key default gen_random_uuid(),
  exam_id uuid not null references public.meaalkolik_exams(id) on delete cascade,
  student_id uuid not null references public.meaalkolik_members(user_id) on delete cascade,
  total_net numeric(7,2) not null check (total_net >= 0 and total_net <= 200),
  score numeric(7,2) check (score >= 0 and score <= 1000),
  unique (exam_id, student_id)
);
create table public.meaalkolik_result_subjects (
  id uuid primary key default gen_random_uuid(),
  result_id uuid not null references public.meaalkolik_exam_results(id) on delete cascade,
  subject text not null check (char_length(subject) between 1 and 100),
  correct integer not null check (correct >= 0 and correct <= 200),
  incorrect integer not null check (incorrect >= 0 and incorrect <= 200),
  net numeric(7,2) not null check (net >= -50 and net <= 200),
  unique (result_id, subject)
);
alter table public.meaalkolik_exams enable row level security;
alter table public.meaalkolik_exam_results enable row level security;
alter table public.meaalkolik_result_subjects enable row level security;
revoke all on public.meaalkolik_exams, public.meaalkolik_exam_results, public.meaalkolik_result_subjects from anon, authenticated;
grant select on public.meaalkolik_exams, public.meaalkolik_exam_results, public.meaalkolik_result_subjects to authenticated;
create policy "Approved members may read exam metadata" on public.meaalkolik_exams for select to authenticated using (exists (select 1 from public.meaalkolik_members m where m.user_id = (select auth.uid()) and m.approved));
create policy "Approved members may read own exam results" on public.meaalkolik_exam_results for select to authenticated using (student_id = (select auth.uid()) and exists (select 1 from public.meaalkolik_members m where m.user_id = (select auth.uid()) and m.approved));
create policy "Approved members may read own subject results" on public.meaalkolik_result_subjects for select to authenticated using (exists (select 1 from public.meaalkolik_exam_results r where r.id = result_id and r.student_id = (select auth.uid())));
