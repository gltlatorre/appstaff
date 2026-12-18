-- staff_21_turni: squadre e turni della domenica (Grace Party 11+).
-- Le squadre sono fatte di membri dello staff; ogni domenica ha una squadra di turno,
-- chi porta il messaggio e quale messaggio. Lo modificano i responsabili; ognuno vede i propri turni.

create table if not exists public.st_teams (
  id text primary key default gen_random_uuid()::text,
  name text not null,
  members jsonb not null default '[]',
  pos int not null default 0,
  updated_at timestamptz not null default now()
);
create table if not exists public.st_shifts (
  day date primary key,
  team_id text references public.st_teams(id) on delete set null,
  preacher text,
  message text,
  updated_at timestamptz not null default now()
);
alter table public.st_teams enable row level security;
alter table public.st_shifts enable row level security;
revoke all on public.st_teams, public.st_shifts from anon, authenticated;

-- lettura: i responsabili hanno tutto, lo staff i prossimi turni delle proprie squadre
create or replace function public.staff_turni()
returns jsonb language plpgsql stable security definer set search_path to ''
as $function$
declare p public.profiles := private.active(); adm boolean := p.level = 'responsabile';
  oggi date := (now() at time zone 'Europe/Rome')::date;
begin
  if adm then
    return jsonb_build_object('admin', true,
      'teams', coalesce((select jsonb_agg(jsonb_build_object('id', id, 'name', name, 'members', members) order by pos, name) from public.st_teams), '[]'),
      'shifts', coalesce((select jsonb_agg(jsonb_build_object('day', day, 'team', team_id, 'preacher', coalesce(preacher,''), 'message', coalesce(message,'')) order by day) from public.st_shifts where day >= oggi - 35), '[]'),
      'mine', coalesce((select jsonb_agg(x order by x->>'day') from (
          select jsonb_build_object('day', s.day, 'team', jsonb_build_object('id', t.id, 'name', t.name, 'members', t.members), 'preacher', coalesce(s.preacher,''), 'message', coalesce(s.message,'')) x
          from public.st_shifts s join public.st_teams t on t.id = s.team_id
          where s.day >= oggi - 6 and coalesce(p.staff_id,'') <> '' and t.members ? p.staff_id order by s.day limit 3) q), '[]'));
  end if;
  return jsonb_build_object('admin', false,
    'mine', coalesce((select jsonb_agg(x order by x->>'day') from (
        select jsonb_build_object('day', s.day, 'team', jsonb_build_object('id', t.id, 'name', t.name, 'members', t.members), 'preacher', coalesce(s.preacher,''), 'message', coalesce(s.message,'')) x
        from public.st_shifts s join public.st_teams t on t.id = s.team_id
        where s.day >= oggi - 6 and coalesce(p.staff_id,'') <> '' and t.members ? p.staff_id order by s.day limit 3) q), '[]'));
end $function$;

-- squadre: crea o modifica; un membro sta in una sola squadra, quindi viene tolto dalle altre
create or replace function public.staff_turni_team_save(id_ text, name_ text, members_ jsonb)
returns jsonb language plpgsql security definer set search_path to ''
as $function$
declare p public.profiles := private.active(); m jsonb; nid text;
begin
  if p.level <> 'responsabile' then raise exception 'Solo i responsabili possono modificare le squadre.'; end if;
  if coalesce(btrim(name_),'') = '' then raise exception 'Scrivi il nome della squadra.'; end if;
  select coalesce(jsonb_agg(distinct v), '[]') into m from jsonb_array_elements_text(coalesce(members_,'[]')) v
    where exists (select 1 from public.st_members s where s.id = v);
  if coalesce(id_,'') = '' then
    insert into public.st_teams(name, members, pos) values (left(btrim(name_),60), m, coalesce((select max(pos)+1 from public.st_teams),0)) returning id into nid;
  else
    update public.st_teams set name = left(btrim(name_),60), members = m, updated_at = now() where id = id_ returning id into nid;
    if nid is null then raise exception 'Squadra non trovata. Aggiorna la pagina.'; end if;
  end if;
  update public.st_teams t set members = coalesce((select jsonb_agg(v) from jsonb_array_elements_text(t.members) v where not (m ? v)), '[]'), updated_at = now()
    where t.id <> nid and exists (select 1 from jsonb_array_elements_text(t.members) v where m ? v);
  return jsonb_build_object('ok', true, 'id', nid);
end $function$;

create or replace function public.staff_turni_team_del(id_ text)
returns jsonb language plpgsql security definer set search_path to ''
as $function$
declare p public.profiles := private.active();
begin
  if p.level <> 'responsabile' then raise exception 'Solo i responsabili possono modificare le squadre.'; end if;
  delete from public.st_teams where id = id_;
  return jsonb_build_object('ok', true);
end $function$;

-- turni: squadra, chi porta il messaggio e quale; tutto vuoto = turno tolto
create or replace function public.staff_turni_shift_save(day_ date, team_ text, preacher_ text, message_ text)
returns jsonb language plpgsql security definer set search_path to ''
as $function$
declare p public.profiles := private.active();
begin
  if p.level <> 'responsabile' then raise exception 'Solo i responsabili possono modificare i turni.'; end if;
  if day_ is null then raise exception 'Data mancante.'; end if;
  if coalesce(team_,'') <> '' and not exists (select 1 from public.st_teams where id = team_) then raise exception 'Squadra non trovata. Aggiorna la pagina.'; end if;
  if coalesce(preacher_,'') <> '' and not exists (select 1 from public.st_members where id = preacher_) then raise exception 'Persona non trovata.'; end if;
  if coalesce(team_,'') = '' and coalesce(btrim(preacher_),'') = '' and coalesce(btrim(message_),'') = '' then
    delete from public.st_shifts where day = day_;
  else
    insert into public.st_shifts(day, team_id, preacher, message) values (day_, nullif(team_,''), nullif(preacher_,''), nullif(left(btrim(message_),200),''))
      on conflict (day) do update set team_id = excluded.team_id, preacher = excluded.preacher, message = excluded.message, updated_at = now();
  end if;
  return jsonb_build_object('ok', true);
end $function$;

revoke all on function public.staff_turni(), public.staff_turni_team_save(text,text,jsonb), public.staff_turni_team_del(text), public.staff_turni_shift_save(date,text,text,text) from public, anon;
grant execute on function public.staff_turni(), public.staff_turni_team_save(text,text,jsonb), public.staff_turni_team_del(text), public.staff_turni_shift_save(date,text,text,text) to authenticated;

-- promemoria: il lunedì della settimana prima, a chi è nella squadra di turno
create or replace function private.turni_reminders()
returns integer language plpgsql security definer set search_path to ''
as $function$
declare r record; n int := 0; oggi date := (now() at time zone 'Europe/Rome')::date; uids uuid[];
begin
  if extract(isodow from oggi) <> 1 then return 0; end if;
  for r in select s.day, t.name, t.members from public.st_shifts s join public.st_teams t on t.id = s.team_id where s.day = oggi + 13 loop
    select array_agg(p.user_id) into uids from public.profiles p where p.staff_id in (select jsonb_array_elements_text(r.members));
    if uids is not null then
      n := n + private.push_notify(uids, 'perte', 'La settimana prossima sei di turno',
        'Grace Party 11+ · domenica '||extract(day from r.day)||' · '||r.name, '/#perte', 'turno-'||r.day);
    end if;
  end loop;
  return n;
end $function$;

select cron.schedule('staff-turni-reminders', '0 7 * * 1', 'select private.turni_reminders()');
