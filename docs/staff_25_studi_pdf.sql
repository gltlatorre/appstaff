-- staff_25_studi_pdf: i PDF degli studi in uno spazio privato di Supabase (bucket «studi»),
-- caricati dai responsabili dall'app; li apre solo chi ha un account attivo.
-- Più l'elenco dei prossimi turni (solo lettura) per tutto lo staff.

insert into storage.buckets(id, name, public, file_size_limit, allowed_mime_types)
values ('studi', 'studi', false, 20971520, array['application/pdf'])
on conflict (id) do nothing;

create or replace function private.is_active() returns boolean
language sql stable security definer set search_path to ''
as $$ select exists (select 1 from public.profiles where user_id = auth.uid() and status = 'active') $$;
create or replace function private.is_resp() returns boolean
language sql stable security definer set search_path to ''
as $$ select exists (select 1 from public.profiles where user_id = auth.uid() and status = 'active' and level = 'responsabile') $$;

drop policy if exists "studi lettura" on storage.objects;
drop policy if exists "studi carica" on storage.objects;
drop policy if exists "studi modifica" on storage.objects;
drop policy if exists "studi elimina" on storage.objects;
create policy "studi lettura" on storage.objects for select to authenticated using (bucket_id = 'studi' and private.is_active());
create policy "studi carica" on storage.objects for insert to authenticated with check (bucket_id = 'studi' and private.is_resp());
create policy "studi modifica" on storage.objects for update to authenticated using (bucket_id = 'studi' and private.is_resp()) with check (bucket_id = 'studi' and private.is_resp());
create policy "studi elimina" on storage.objects for delete to authenticated using (bucket_id = 'studi' and private.is_resp());

alter table public.st_studies add column if not exists file text;

create or replace function public.staff_turni_study_file(num_ int, file_ text)
returns jsonb language plpgsql security definer set search_path to ''
as $function$
declare p public.profiles := private.active();
begin
  if p.level <> 'responsabile' then raise exception 'Solo i responsabili possono caricare gli studi.'; end if;
  if coalesce(file_,'') <> '' and file_ !~ '^[0-9]{1,3}\.pdf$' then raise exception 'Nome file non valido.'; end if;
  update public.st_studies set file = nullif(file_,'') where num = num_;
  if not found then raise exception 'Studio % non trovato.', num_; end if;
  return jsonb_build_object('ok', true);
end $function$;
revoke all on function public.staff_turni_study_file(int, text) from public, anon;
grant execute on function public.staff_turni_study_file(int, text) to authenticated;

create or replace function private.turno_json(s public.st_shifts) returns jsonb
language sql stable security definer set search_path to ''
as $$ select jsonb_build_object('day', s.day, 'kind', s.kind, 'study', s.study,
  'studyTitle', coalesce((select title from public.st_studies where num = s.study), ''),
  'studyFile', coalesce((select file from public.st_studies where num = s.study), ''),
  'team', case when s.kind = 'alt' then null else (select jsonb_build_object('id', t.id, 'name', t.name, 'members', t.members) from public.st_teams t where t.id = s.team_id) end,
  'preacher', coalesce(s.preacher,''), 'message', coalesce(s.message,'')) $$;

create or replace function public.staff_turni()
returns jsonb language plpgsql stable security definer set search_path to ''
as $function$
declare p public.profiles := private.active(); adm boolean := p.level = 'responsabile';
  oggi date := (now() at time zone 'Europe/Rome')::date; mine jsonb; up jsonb;
begin
  select coalesce(jsonb_agg(private.turno_json(q.s) order by (q.s).day), '[]') into mine from (
    select s from public.st_shifts s
    where s.day >= oggi - 6 and coalesce(p.staff_id,'') <> ''
      and (s.kind = 'alt' or exists (select 1 from public.st_teams t where t.id = s.team_id and t.members ? p.staff_id))
    order by s.day limit 3) q;
  select coalesce(jsonb_agg(jsonb_build_object('day', s.day, 'kind', s.kind, 'team', coalesce(t.name,''), 'study', s.study,
      'studyTitle', coalesce(st.title,''), 'message', coalesce(s.message,''), 'preacher', coalesce(s.preacher,''), 'mine', s.kind = 'alt' or coalesce(t.members ? p.staff_id, false)) order by s.day), '[]') into up
    from public.st_shifts s left join public.st_teams t on t.id = s.team_id left join public.st_studies st on st.num = s.study
    where s.day >= oggi - 6 and s.day <= oggi + 120;
  if adm then
    return jsonb_build_object('admin', true,
      'teams', coalesce((select jsonb_agg(jsonb_build_object('id', id, 'name', name, 'members', members) order by pos, name) from public.st_teams), '[]'),
      'studies', coalesce((select jsonb_agg(jsonb_build_object('num', num, 'title', title, 'file', coalesce(file,'')) order by num) from public.st_studies), '[]'),
      'shifts', coalesce((select jsonb_agg(jsonb_build_object('day', day, 'kind', kind, 'study', study, 'team', team_id, 'preacher', coalesce(preacher,''), 'message', coalesce(message,'')) order by day) from public.st_shifts where day >= oggi - 35), '[]'),
      'mine', mine, 'upcoming', up);
  end if;
  return jsonb_build_object('admin', false, 'mine', mine, 'upcoming', up);
end $function$;
