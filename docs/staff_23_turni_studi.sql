-- staff_23_turni_studi: studi a rotazione e Grace Party alternativo nei turni della domenica.
-- st_studies: elenco numerato degli studi. st_shifts.study = numero dello studio di quella domenica;
-- st_shifts.kind = 'alt' per il party alternativo: tutti di turno, nessuna squadra, titolo libero in message.

create table if not exists public.st_studies (num int primary key, title text not null);
alter table public.st_studies enable row level security;
revoke all on public.st_studies from anon, authenticated;
alter table public.st_shifts add column if not exists kind text not null default 'normal';
alter table public.st_shifts add column if not exists study int;
alter table public.st_shifts drop constraint if exists st_shifts_kind_chk;
alter table public.st_shifts add constraint st_shifts_kind_chk check (kind in ('normal','alt'));

create or replace function private.turno_json(s public.st_shifts) returns jsonb
language sql stable security definer set search_path to ''
as $$ select jsonb_build_object('day', s.day, 'kind', s.kind, 'study', s.study,
  'studyTitle', coalesce((select title from public.st_studies where num = s.study), ''),
  'team', case when s.kind = 'alt' then null else (select jsonb_build_object('id', t.id, 'name', t.name, 'members', t.members) from public.st_teams t where t.id = s.team_id) end,
  'preacher', coalesce(s.preacher,''), 'message', coalesce(s.message,'')) $$;

create or replace function public.staff_turni()
returns jsonb language plpgsql stable security definer set search_path to ''
as $function$
declare p public.profiles := private.active(); adm boolean := p.level = 'responsabile';
  oggi date := (now() at time zone 'Europe/Rome')::date; mine jsonb;
begin
  select coalesce(jsonb_agg(private.turno_json(q.s) order by (q.s).day), '[]') into mine from (
    select s from public.st_shifts s
    where s.day >= oggi - 6 and coalesce(p.staff_id,'') <> ''
      and (s.kind = 'alt' or exists (select 1 from public.st_teams t where t.id = s.team_id and t.members ? p.staff_id))
    order by s.day limit 3) q;
  if adm then
    return jsonb_build_object('admin', true,
      'teams', coalesce((select jsonb_agg(jsonb_build_object('id', id, 'name', name, 'members', members) order by pos, name) from public.st_teams), '[]'),
      'studies', coalesce((select jsonb_agg(jsonb_build_object('num', num, 'title', title) order by num) from public.st_studies), '[]'),
      'shifts', coalesce((select jsonb_agg(jsonb_build_object('day', day, 'kind', kind, 'study', study, 'team', team_id, 'preacher', coalesce(preacher,''), 'message', coalesce(message,'')) order by day) from public.st_shifts where day >= oggi - 35), '[]'),
      'mine', mine);
  end if;
  return jsonb_build_object('admin', false, 'mine', mine);
end $function$;

drop function if exists public.staff_turni_shift_save(date, text, text, text);
create or replace function public.staff_turni_shift_save(day_ date, kind_ text, team_ text, preacher_ text, study_ int, message_ text)
returns jsonb language plpgsql security definer set search_path to ''
as $function$
declare p public.profiles := private.active(); k text := coalesce(nullif(kind_,''), 'normal');
begin
  if p.level <> 'responsabile' then raise exception 'Solo i responsabili possono modificare i turni.'; end if;
  if day_ is null then raise exception 'Data mancante.'; end if;
  if k not in ('normal','alt') then raise exception 'Tipo di turno non valido.'; end if;
  if k = 'normal' and coalesce(team_,'') <> '' and not exists (select 1 from public.st_teams where id = team_) then raise exception 'Squadra non trovata. Aggiorna la pagina.'; end if;
  if coalesce(preacher_,'') <> '' and not exists (select 1 from public.st_members where id = preacher_) then raise exception 'Persona non trovata.'; end if;
  if k = 'normal' and study_ is not null and not exists (select 1 from public.st_studies where num = study_) then raise exception 'Studio non trovato.'; end if;
  if k = 'normal' and coalesce(team_,'') = '' and coalesce(preacher_,'') = '' and study_ is null and coalesce(btrim(message_),'') = '' then
    delete from public.st_shifts where day = day_;
  else
    insert into public.st_shifts(day, kind, team_id, preacher, study, message)
      values (day_, k, case when k = 'alt' then null else nullif(team_,'') end, nullif(preacher_,''), case when k = 'alt' then null else study_ end, nullif(left(btrim(message_),200),''))
      on conflict (day) do update set kind = excluded.kind, team_id = excluded.team_id, preacher = excluded.preacher, study = excluded.study, message = excluded.message, updated_at = now();
  end if;
  return jsonb_build_object('ok', true);
end $function$;

-- dopo un party alternativo: lo studio previsto per quel giorno passa alla domenica normale successiva, e così via
create or replace function public.staff_turni_slitta(day_ date, study_ int)
returns jsonb language plpgsql security definer set search_path to ''
as $function$
declare p public.profiles := private.active(); r record; carry int := study_; tmp int; n int := 0;
begin
  if p.level <> 'responsabile' then raise exception 'Solo i responsabili possono modificare i turni.'; end if;
  for r in select day, study from public.st_shifts where day > day_ and kind = 'normal' order by day for update loop
    tmp := r.study;
    update public.st_shifts set study = carry, updated_at = now() where day = r.day;
    carry := tmp; n := n + 1;
  end loop;
  return jsonb_build_object('ok', true, 'moved', n);
end $function$;

create or replace function public.staff_turni_studies_save(list_ jsonb)
returns jsonb language plpgsql security definer set search_path to ''
as $function$
declare p public.profiles := private.active();
begin
  if p.level <> 'responsabile' then raise exception 'Solo i responsabili possono modificare gli studi.'; end if;
  if jsonb_typeof(list_) <> 'array' then raise exception 'Elenco non valido.'; end if;
  delete from public.st_studies where num not in (select (e->>'num')::int from jsonb_array_elements(list_) e);
  insert into public.st_studies(num, title) select (e->>'num')::int, left(btrim(e->>'title'), 200) from jsonb_array_elements(list_) e where coalesce(btrim(e->>'title'),'') <> ''
    on conflict (num) do update set title = excluded.title;
  return jsonb_build_object('ok', true);
end $function$;

revoke all on function public.staff_turni_shift_save(date,text,text,text,int,text), public.staff_turni_slitta(date,int), public.staff_turni_studies_save(jsonb) from public, anon;
grant execute on function public.staff_turni_shift_save(date,text,text,text,int,text), public.staff_turni_slitta(date,int), public.staff_turni_studies_save(jsonb) to authenticated;

-- promemoria: anche per il party alternativo, a tutto lo staff
create or replace function private.turni_reminders()
returns integer language plpgsql security definer set search_path to ''
as $function$
declare r record; n int := 0; oggi date := (now() at time zone 'Europe/Rome')::date; uids uuid[];
begin
  if extract(isodow from oggi) <> 1 then return 0; end if;
  for r in select s.day, s.kind, s.message, t.name, t.members from public.st_shifts s left join public.st_teams t on t.id = s.team_id where s.day = oggi + 13 loop
    if r.kind = 'alt' then
      select array_agg(p.user_id) into uids from public.profiles p where coalesce(p.staff_id,'') <> '' and p.status = 'active';
    elsif r.members is not null then
      select array_agg(p.user_id) into uids from public.profiles p where p.staff_id in (select jsonb_array_elements_text(r.members));
    else uids := null;
    end if;
    if uids is not null then
      n := n + private.push_notify(uids, 'perte', 'La settimana prossima sei di turno',
        case when r.kind = 'alt' then 'Grace Party alternativo · domenica '||extract(day from r.day)||' · tutto lo staff'
             else 'Grace Party 11+ · domenica '||extract(day from r.day)||' · '||r.name end, '/#perte', 'turno-'||r.day);
    end if;
  end loop;
  return n;
end $function$;
