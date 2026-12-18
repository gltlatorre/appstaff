-- staff_27_turni_sostituzioni: un membro di turno indica chi lo sostituisce, solo per quella domenica.
-- Chi porta il messaggio può solo scambiarsi con chi porta un messaggio in un'altra domenica:
-- si scambiano domenica, studio e messaggio; il resto dei turni non cambia.

create table if not exists public.st_subs (
  day date not null,
  out_id text not null,
  in_id text not null,
  swap_day date,
  by_user uuid,
  created_at timestamptz not null default now(),
  primary key (day, out_id)
);
alter table public.st_subs enable row level security;
revoke all on public.st_subs from anon, authenticated;

-- membri effettivi di una domenica: la squadra, meno chi è sostituito, più chi sostituisce
create or replace function private.eff_members(day_ date, team_ text) returns jsonb
language sql stable security definer set search_path to ''
as $$ select coalesce(jsonb_agg(distinct m), '[]') from (
  select v m from public.st_teams t, jsonb_array_elements_text(t.members) v
   where t.id = team_ and not exists (select 1 from public.st_subs s where s.day = day_ and s.out_id = v)
  union select in_id from public.st_subs s where s.day = day_) q $$;

create or replace function private.turno_json(s public.st_shifts) returns jsonb
language sql stable security definer set search_path to ''
as $$ select jsonb_build_object('day', s.day, 'kind', s.kind, 'study', s.study,
  'studyTitle', coalesce((select title from public.st_studies where num = s.study), ''),
  'studyFile', coalesce((select file from public.st_studies where num = s.study), ''),
  'team', case when s.kind = 'normal' then (select jsonb_build_object('id', t.id, 'name', t.name, 'members', private.eff_members(s.day, t.id)) from public.st_teams t where t.id = s.team_id) end,
  'subs', coalesce((select jsonb_agg(jsonb_build_object('out', b.out_id, 'in', b.in_id, 'swap', b.swap_day)) from public.st_subs b where b.day = s.day), '[]'),
  'preacher', coalesce(s.preacher,''), 'message', coalesce(s.message,'')) $$;

create or replace function public.staff_turni()
returns jsonb language plpgsql stable security definer set search_path to ''
as $function$
declare p public.profiles := private.active(); adm boolean := p.level = 'responsabile';
  oggi date := (now() at time zone 'Europe/Rome')::date; mine jsonb; up jsonb; tv jsonb;
begin
  select coalesce(jsonb_agg(private.turno_json(q.s) order by (q.s).day), '[]') into mine from (
    select s from public.st_shifts s
    where s.day >= oggi - 6 and coalesce(p.staff_id,'') <> ''
      and (s.kind = 'alt' or (s.kind = 'normal' and private.eff_members(s.day, s.team_id) ? p.staff_id))
    order by s.day limit 3) q;
  select coalesce(jsonb_agg(jsonb_build_object('day', s.day, 'kind', s.kind, 'team', coalesce(t.name,''), 'teamId', coalesce(t.id,''), 'study', s.study,
      'studyTitle', coalesce(st.title,''), 'message', coalesce(s.message,''), 'preacher', coalesce(s.preacher,''),
      'members', case when s.kind = 'normal' then private.eff_members(s.day, s.team_id) else '[]'::jsonb end,
      'subs', coalesce((select jsonb_agg(jsonb_build_object('out', b.out_id, 'in', b.in_id, 'swap', b.swap_day, 'byMe', b.by_user = p.user_id)) from public.st_subs b where b.day = s.day), '[]'),
      'mine', s.kind = 'alt' or (s.kind = 'normal' and coalesce(private.eff_members(s.day, s.team_id) ? p.staff_id, false))) order by s.day), '[]') into up
    from public.st_shifts s left join public.st_teams t on t.id = s.team_id left join public.st_studies st on st.num = s.study
    where s.day >= oggi - 6 and s.day <= oggi + 120;
  select coalesce(jsonb_agg(jsonb_build_object('id', id, 'name', name, 'members', members) order by pos, name), '[]') into tv from public.st_teams;
  if adm then
    return jsonb_build_object('admin', true, 'teams', tv,
      'studies', coalesce((select jsonb_agg(jsonb_build_object('num', num, 'title', title, 'file', coalesce(file,'')) order by num) from public.st_studies), '[]'),
      'shifts', coalesce((select jsonb_agg(jsonb_build_object('day', day, 'kind', kind, 'study', study, 'team', team_id, 'preacher', coalesce(preacher,''), 'message', coalesce(message,'')) order by day) from public.st_shifts where day >= oggi - 35), '[]'),
      'mine', mine, 'upcoming', up);
  end if;
  return jsonb_build_object('admin', false, 'teamsView', tv, 'mine', mine, 'upcoming', up);
end $function$;

create or replace function public.staff_turni_sub(day_ date, in_ text)
returns jsonb language plpgsql security definer set search_path to ''
as $function$
declare p public.profiles := private.active(); me text := p.staff_id; oggi date := (now() at time zone 'Europe/Rome')::date;
  a public.st_shifts; b public.st_shifts; ina jsonb; uids uuid[];
begin
  if coalesce(me,'') = '' then raise exception 'Il tuo account non è collegato a una scheda dello staff.'; end if;
  select * into a from public.st_shifts where day = day_;
  if a.day is null or a.kind <> 'normal' or a.team_id is null then raise exception 'Per questa domenica non si può chiedere una sostituzione.'; end if;
  if a.day < oggi then raise exception 'Questa domenica è già passata.'; end if;
  if exists (select 1 from public.st_subs where day = day_ and in_id = me) then raise exception 'In questa domenica stai già sostituendo qualcuno.'; end if;
  if not (private.eff_members(a.day, a.team_id) ? me) then raise exception 'In questa domenica non sei di turno.'; end if;
  if coalesce(in_,'') = '' or in_ = me or not exists (select 1 from public.st_members where id = in_) then raise exception 'Scegli chi ti sostituisce.'; end if;
  if a.preacher = me then
    -- scambio tra chi porta il messaggio: domenica, studio e messaggio passano dall'uno all'altro
    select * into b from public.st_shifts where kind = 'normal' and preacher = in_ and day >= oggi and day <> a.day order by day limit 1;
    if b.day is null then raise exception 'Porti il messaggio: puoi scambiarti solo con chi porta un messaggio in un''altra domenica.'; end if;
    update public.st_shifts set preacher = in_, study = b.study, message = b.message, updated_at = now() where day = a.day;
    update public.st_shifts set preacher = me, study = a.study, message = a.message, updated_at = now() where day = b.day;
    if not (private.eff_members(a.day, a.team_id) ? in_) then
      insert into public.st_subs(day, out_id, in_id, swap_day, by_user) values (a.day, me, in_, b.day, p.user_id);
    end if;
    if not (private.eff_members(b.day, b.team_id) ? me) then
      insert into public.st_subs(day, out_id, in_id, swap_day, by_user) values (b.day, in_, me, a.day, p.user_id);
    end if;
    select array_agg(user_id) into uids from public.profiles where staff_id = in_;
    perform private.push_notify(uids, 'perte', 'Cambio turno con '||coalesce((select data->>'firstName' from public.st_members where id = me),''),
      'Porti il messaggio domenica '||extract(day from a.day)||' invece che domenica '||extract(day from b.day), '/#turni-prossimi', 'sub-'||a.day);
    return jsonb_build_object('ok', true, 'swap', b.day);
  end if;
  if private.eff_members(a.day, a.team_id) ? in_ then raise exception 'Questa persona è già di turno quella domenica.'; end if;
  insert into public.st_subs(day, out_id, in_id, by_user) values (a.day, me, in_, p.user_id);
  select array_agg(user_id) into uids from public.profiles where staff_id = in_;
  perform private.push_notify(uids, 'perte', 'Sostituisci '||coalesce((select data->>'firstName' from public.st_members where id = me),'')||' domenica '||extract(day from a.day),
    'Grace Party 11+ · '||coalesce((select name from public.st_teams where id = a.team_id),''), '/#turni-prossimi', 'sub-'||a.day);
  return jsonb_build_object('ok', true);
end $function$;

create or replace function public.staff_turni_sub_cancel(day_ date, out_ text)
returns jsonb language plpgsql security definer set search_path to ''
as $function$
declare p public.profiles := private.active(); s public.st_subs; a public.st_shifts; b public.st_shifts;
begin
  select * into s from public.st_subs where day = day_ and out_id = out_;
  if s.day is null then raise exception 'Sostituzione non trovata. Aggiorna la pagina.'; end if;
  if p.level <> 'responsabile' and s.by_user is distinct from p.user_id then raise exception 'Può annullarla solo chi l''ha chiesta.'; end if;
  if s.swap_day is not null then
    select * into a from public.st_shifts where day = s.day;
    select * into b from public.st_shifts where day = s.swap_day;
    update public.st_shifts set preacher = b.preacher, study = b.study, message = b.message, updated_at = now() where day = a.day;
    update public.st_shifts set preacher = a.preacher, study = a.study, message = a.message, updated_at = now() where day = b.day;
    delete from public.st_subs where (day = s.day and swap_day = s.swap_day) or (day = s.swap_day and swap_day = s.day);
  else
    delete from public.st_subs where day = s.day and out_id = s.out_id;
  end if;
  return jsonb_build_object('ok', true);
end $function$;

revoke all on function public.staff_turni_sub(date, text), public.staff_turni_sub_cancel(date, text) from public, anon;
grant execute on function public.staff_turni_sub(date, text), public.staff_turni_sub_cancel(date, text) to authenticated;

-- promemoria con i membri effettivi (sostituti compresi)
create or replace function private.turni_reminders()
returns integer language plpgsql security definer set search_path to ''
as $function$
declare r record; n int := 0; oggi date := (now() at time zone 'Europe/Rome')::date; uids uuid[];
begin
  if extract(isodow from oggi) <> 1 then return 0; end if;
  for r in select s.day, s.kind, s.team_id, t.name from public.st_shifts s left join public.st_teams t on t.id = s.team_id where s.day = oggi + 6 and s.kind <> 'off' loop
    if r.kind = 'alt' then
      select array_agg(p.user_id) into uids from public.profiles p where coalesce(p.staff_id,'') <> '' and p.status = 'active';
    elsif r.team_id is not null then
      select array_agg(p.user_id) into uids from public.profiles p where p.staff_id in (select jsonb_array_elements_text(private.eff_members(r.day, r.team_id)));
    else uids := null;
    end if;
    if uids is not null then
      n := n + private.push_notify(uids, 'perte', 'Questa settimana sei di turno',
        case when r.kind = 'alt' then 'Grace Party alternativo · domenica '||extract(day from r.day)||' · tutto lo staff'
             else 'Grace Party 11+ · domenica '||extract(day from r.day)||' · '||r.name end, '/#perte', 'turno-'||r.day);
    end if;
  end loop;
  return n;
end $function$;
