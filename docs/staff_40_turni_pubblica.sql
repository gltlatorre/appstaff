-- staff_40_turni_pubblica: «Fai vedere», parere di Alessandra («Vanno bene» o «C'è qualcosa da cambiare» con una nota), «Pubblica i turni».
-- Il parere è solo un'indicazione: Gian può pubblicare sempre. Da applicare insieme alla pubblicazione dell'app.
-- «Per te» → Turni mostra a tutti, responsabili compresi, solo i turni pubblicati; la bozza sta nella pagina Turni dei responsabili.
create function private.turni_cambi() returns setof date
language sql stable security definer set search_path to '' as $$
  select day from public.st_shifts d full join public.st_shifts_pub q using (day)
  where day >= (now() at time zone 'Europe/Rome')::date
    and (coalesce(d.kind,'normal'), d.team_id, coalesce(d.preacher,''), d.study, coalesce(d.message,''))
      is distinct from (coalesce(q.kind,'normal'), q.team_id, coalesce(q.preacher,''), q.study, coalesce(q.message,'')) $$;
revoke all on function private.turni_cambi() from public, anon, authenticated;

create function private.turni_stato(u uuid) returns jsonb
language sql stable security definer set search_path to '' as $$
  select jsonb_build_object('bozza', jsonb_build_object(
    'owner', u = private.owner(),
    'cambi', coalesce((select jsonb_agg(c order by c) from private.turni_cambi() c), '[]'),
    'mod', (select max(updated_at) from public.st_shifts where day in (select private.turni_cambi())),
    'altri', coalesce((select jsonb_agg(m.data->>'firstName' order by m.pos) from public.profiles p join public.st_members m on m.id = p.staff_id
      where p.level = 'responsabile' and p.status = 'active' and p.user_id <> private.owner()), '[]'))
    || coalesce((select val from public.st_flags where key = 'turni'), '{}')) $$;
revoke all on function private.turni_stato(uuid) from public, anon, authenticated;

create function public.staff_turni_bozza(azione text, avvisa boolean default true, testo text default '') returns jsonb
language plpgsql security definer set search_path to '' as $$
declare p public.profiles := private.active(); own uuid := private.owner(); oggi date := (now() at time zone 'Europe/Rome')::date;
  nuovo jsonb; uids uuid[]; giorni date[]; io text; nota text := left(btrim(coalesce(testo,'')), 500);
begin
  if p.level <> 'responsabile' then raise exception 'Solo i responsabili possono gestire i turni.'; end if;
  if azione in ('mostra','pubblica') and p.user_id is distinct from own then raise exception 'Può farlo solo Gianluca.'; end if;
  select array_agg(c) into giorni from private.turni_cambi() c;
  if giorni is null then raise exception 'Non c''è niente da pubblicare: lo staff vede già questi turni.'; end if;
  select coalesce(data->>'firstName','') into io from public.st_members where id = p.staff_id;
  if azione = 'mostra' then
    nuovo := jsonb_build_object('mostrati', now(), 'visti', null, 'vistiDa', null, 'parere', null, 'nota', null);
    select array_agg(user_id) into uids from public.profiles where level = 'responsabile' and status = 'active' and user_id <> own;
    perform private.push_notify(uids, 'perte', coalesce(io,'Gianluca')||' ti fa vedere i turni', 'Grace Party 11+ · guardali prima che li veda lo staff', '/#turni', 'turni-bozza');
  elsif azione in ('ok','cambia') then
    if p.user_id = own then raise exception 'Il parere lo danno gli altri responsabili.'; end if;
    if azione = 'cambia' and nota = '' then raise exception 'Scrivi cosa cambieresti.'; end if;
    nuovo := jsonb_build_object('visti', now(), 'vistiDa', io, 'parere', azione, 'nota', case when azione = 'cambia' then nota end);
    perform private.push_notify(array[own], 'perte', coalesce(io,'')||case when azione = 'ok' then ': i turni vanno bene' else ': c''è qualcosa da cambiare nei turni' end,
      case when azione = 'ok' then 'Quando vuoi puoi pubblicarli per tutto lo staff' else nota end, '/#turni', 'turni-bozza');
  elsif azione = 'pubblica' then
    -- le sostituzioni restano, tranne dove è cambiata la squadra o il tipo di domenica
    delete from public.st_subs b using public.st_shifts_pub q left join public.st_shifts d on d.day = q.day
      where (b.day = q.day or b.swap_day = q.day) and q.day = any(giorni) and (d.kind, d.team_id) is distinct from (q.kind, q.team_id);
    delete from public.st_shifts_pub where day = any(giorni);
    insert into public.st_shifts_pub select * from public.st_shifts where day = any(giorni);
    nuovo := jsonb_build_object('pubblicati', now(), 'mostrati', null, 'visti', null, 'vistiDa', null, 'parere', null, 'nota', null);
    if avvisa then
      select array_agg(user_id) into uids from public.profiles where status = 'active' and coalesce(staff_id,'') <> '';
      perform private.push_notify(uids, 'perte', 'Sono usciti i nuovi turni', 'Grace Party 11+ · guarda quando sei di turno', '/#turni-prossimi', 'turni-nuovi');
    end if;
  else raise exception 'Azione non valida.'; end if;
  insert into public.st_flags(key, val, updated_at) values ('turni', nuovo, now())
    on conflict (key) do update set val = public.st_flags.val || excluded.val, updated_at = now();
  return jsonb_build_object('ok', true, 'n', cardinality(giorni));
end $$;
revoke all on function public.staff_turni_bozza(text, boolean, text) from public, anon;
grant execute on function public.staff_turni_bozza(text, boolean, text) to authenticated;

do $mig$
declare d text;
begin
  d := pg_get_functiondef('public.staff_turni()'::regprocedure);
  if position('private.shifts_for(adm)' in d) = 0 or position('''mine'', mine, ''upcoming'', up);' in d) = 0 then raise exception 'staff_turni inattesa'; end if;
  d := replace(d, 'private.shifts_for(adm)', 'private.shifts_for(false)');
  -- solo il primo return (responsabili) riceve lo stato della bozza
  d := regexp_replace(d, '''mine'', mine, ''upcoming'', up\);', '''mine'', mine, ''upcoming'', up) || private.turni_stato(p.user_id);');
  execute d;
  -- ripulire la bozza non tocca le sostituzioni dei turni pubblicati
  d := pg_get_functiondef('public.staff_turni_shift_clear(date[])'::regprocedure);
  if position('delete from public.st_subs where day = any(days_) or swap_day = any(days_);' in d) = 0 then raise exception 'shift_clear inattesa'; end if;
  execute replace(d, 'delete from public.st_subs where day = any(days_) or swap_day = any(days_);', '');
end $mig$;
