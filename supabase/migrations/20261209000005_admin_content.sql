-- Insert-only public content management. Administrator approval is checked by RLS.
create policy "Approved admins can create announcements" on public.meaalkolik_announcements for insert to authenticated with check (exists (select 1 from public.meaalkolik_members m where m.user_id = (select auth.uid()) and m.approved and m.role in ('admin','super_admin')));
create policy "Approved admins can create events" on public.meaalkolik_events for insert to authenticated with check (exists (select 1 from public.meaalkolik_members m where m.user_id = (select auth.uid()) and m.approved and m.role in ('admin','super_admin')));
grant insert (title, body) on public.meaalkolik_announcements to authenticated;
grant insert (title, category, starts_at, description) on public.meaalkolik_events to authenticated;
alter table public.meaalkolik_announcements add constraint meaalkolik_announcement_body_length check (char_length(body) between 1 and 5000);
alter table public.meaalkolik_events add constraint meaalkolik_event_category_length check (char_length(category) between 1 and 50), add constraint meaalkolik_event_description_length check (description is null or char_length(description) <= 2000);
create table public.meaalkolik_audit_logs (id bigint generated always as identity primary key, actor_id uuid references auth.users(id) on delete set null, action text not null, entity_id uuid not null, created_at timestamptz not null default now());
alter table public.meaalkolik_audit_logs enable row level security;
revoke all on public.meaalkolik_audit_logs from anon, authenticated;
create function public.meaalkolik_audit_content_insert() returns trigger language plpgsql security definer set search_path = '' as $$ begin insert into public.meaalkolik_audit_logs(actor_id, action, entity_id) values (auth.uid(), TG_TABLE_NAME || '.insert', NEW.id); return NEW; end; $$;
revoke all on function public.meaalkolik_audit_content_insert() from public, anon, authenticated;
create trigger meaalkolik_audit_announcement after insert on public.meaalkolik_announcements for each row execute function public.meaalkolik_audit_content_insert();
create trigger meaalkolik_audit_event after insert on public.meaalkolik_events for each row execute function public.meaalkolik_audit_content_insert();
