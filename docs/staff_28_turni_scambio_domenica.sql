-- staff_28: nello scambio di messaggio si indica anche la domenica scelta (chi predica più volte compare una volta per domenica).
-- Solo domeniche future (da oggi in poi) con un predicatore già stabilito.
drop function if exists public.staff_turni_sub(date, text);
create or replace function public.staff_turni_sub(day_ date, in_ text, swap_ date default null)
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
    select * into b from public.st_shifts where kind = 'normal' and preacher = in_ and day >= oggi and day <> a.day and (swap_ is null or day = swap_) order by day limit 1;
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

revoke all on function public.staff_turni_sub(date, text, date) from public, anon;
grant execute on function public.staff_turni_sub(date, text, date) to authenticated;
