-- staff_39_turni_bozza (02/01/2027): st_shifts è la copia di lavoro dei responsabili (bozza),
-- st_shifts_pub è quella che vede lo staff e da cui partono promemoria e sostituzioni.
-- All'inizio sono pubblicate solo le domeniche prima del 10/01/2027: le altre restano nascoste finché Gian non pubblica.
create table public.st_shifts_pub (like public.st_shifts including defaults including constraints including indexes);
alter table public.st_shifts_pub enable row level security;
revoke all on public.st_shifts_pub from public, anon, authenticated;
insert into public.st_shifts_pub select * from public.st_shifts where day < date '2027-01-10';

-- responsabili: bozza; staff: pubblicati
create function private.shifts_for(adm boolean) returns setof public.st_shifts
language sql stable security definer set search_path to '' as $$
  select * from public.st_shifts where adm
  union all
  select * from public.st_shifts_pub where not adm $$;
revoke all on function private.shifts_for(boolean) from public, anon, authenticated;

-- scambio di messaggio fra due domeniche pubblicate; la bozza segue solo se è uguale al pubblicato in tutte e due
create function private.turni_scambia(a public.st_shifts, b public.st_shifts) returns void
language plpgsql security definer set search_path to '' as $$
declare uguali boolean := (select count(*) = 2 from public.st_shifts d join public.st_shifts_pub q on q.day = d.day
  where d.day in (a.day, b.day) and (d.kind, d.team_id, d.preacher, d.study, d.message) is not distinct from (q.kind, q.team_id, q.preacher, q.study, q.message));
begin
  update public.st_shifts_pub set preacher = b.preacher, study = b.study, message = b.message, updated_at = now() where day = a.day;
  update public.st_shifts_pub set preacher = a.preacher, study = a.study, message = a.message, updated_at = now() where day = b.day;
  if uguali then
    update public.st_shifts set preacher = b.preacher, study = b.study, message = b.message, updated_at = now() where day = a.day;
    update public.st_shifts set preacher = a.preacher, study = a.study, message = a.message, updated_at = now() where day = b.day;
  end if;
end $$;
revoke all on function private.turni_scambia(public.st_shifts, public.st_shifts) from public, anon, authenticated;

do $mig$
declare d text; r text[];
begin
  -- lettura
  d := pg_get_functiondef('public.staff_turni()'::regprocedure);
  if (length(d) - length(replace(d, 'from public.st_shifts s', ''))) / length('from public.st_shifts s') <> 2 then raise exception 'staff_turni inattesa'; end if;
  execute replace(d, 'from public.st_shifts s', 'from private.shifts_for(adm) s');
  -- promemoria del lunedì
  d := pg_get_functiondef('private.turni_reminders()'::regprocedure);
  if position('from public.st_shifts s' in d) = 0 then raise exception 'turni_reminders inattesa'; end if;
  execute replace(d, 'from public.st_shifts s', 'from public.st_shifts_pub s');
  -- sostituzioni
  d := pg_get_functiondef('public.staff_turni_sub(date,text,date)'::regprocedure);
  foreach r slice 1 in array array[
    ['update public.st_shifts set preacher = in_, study = b.study, message = b.message, updated_at = now() where day = a.day;', 'perform private.turni_scambia(a, b);'],
    ['update public.st_shifts set preacher = me, study = a.study, message = a.message, updated_at = now() where day = b.day;', ''],
    ['into a from public.st_shifts where', 'into a from public.st_shifts_pub where'],
    ['into b from public.st_shifts where', 'into b from public.st_shifts_pub where']] loop
    if position(r[1] in d) = 0 then raise exception 'staff_turni_sub inattesa: %', r[1]; end if;
    d := replace(d, r[1], r[2]);
  end loop;
  execute d;
  d := pg_get_functiondef('public.staff_turni_sub_cancel(date,text)'::regprocedure);
  foreach r slice 1 in array array[
    ['update public.st_shifts set preacher = b.preacher, study = b.study, message = b.message, updated_at = now() where day = a.day;', 'perform private.turni_scambia(a, b);'],
    ['update public.st_shifts set preacher = a.preacher, study = a.study, message = a.message, updated_at = now() where day = b.day;', ''],
    ['into a from public.st_shifts where', 'into a from public.st_shifts_pub where'],
    ['into b from public.st_shifts where', 'into b from public.st_shifts_pub where']] loop
    if position(r[1] in d) = 0 then raise exception 'staff_turni_sub_cancel inattesa: %', r[1]; end if;
    d := replace(d, r[1], r[2]);
  end loop;
  execute d;
end $mig$;
