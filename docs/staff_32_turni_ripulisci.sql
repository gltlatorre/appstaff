-- staff_32: staff_turni_shift_clear(days_ date[]) — solo responsabili.
-- Ripulisce le domeniche indicate: cancella il turno (squadra, tipo, studio, predicatore, messaggio)
-- e le sostituzioni o gli scambi che le riguardano. La domenica torna «Da assegnare».
create or replace function public.staff_turni_shift_clear(days_ date[])
returns jsonb language plpgsql security definer set search_path to ''
as $function$
declare p public.profiles := private.active(); n int;
begin
  if p.level <> 'responsabile' then raise exception 'Solo i responsabili possono modificare i turni.'; end if;
  if days_ is null or cardinality(days_) = 0 then return jsonb_build_object('ok', true, 'n', 0); end if;
  delete from public.st_subs where day = any(days_) or swap_day = any(days_);
  delete from public.st_shifts where day = any(days_);
  get diagnostics n = row_count;
  return jsonb_build_object('ok', true, 'n', n);
end $function$;
revoke all on function public.staff_turni_shift_clear(date[]) from public, anon;
grant execute on function public.staff_turni_shift_clear(date[]) to authenticated;

-- staff_33: la domenica non si cancella più. «Ripulisci» la svuota (tipo normale, nessuna squadra, studio,
-- predicatore o messaggio) e la lascia nell'elenco come «Da assegnare». Rimessa la domenica 2027-03-28 cancellata per errore.
create or replace function public.staff_turni_shift_clear(days_ date[])
returns jsonb language plpgsql security definer set search_path to ''
as $function$
declare p public.profiles := private.active(); n int;
begin
  if p.level <> 'responsabile' then raise exception 'Solo i responsabili possono modificare i turni.'; end if;
  if days_ is null or cardinality(days_) = 0 then return jsonb_build_object('ok', true, 'n', 0); end if;
  delete from public.st_subs where day = any(days_) or swap_day = any(days_);
  update public.st_shifts set kind = 'normal', team_id = null, study = null, preacher = null, message = '', updated_at = now() where day = any(days_);
  get diagnostics n = row_count;
  return jsonb_build_object('ok', true, 'n', n);
end $function$;
