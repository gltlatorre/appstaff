-- staff_20_res_hidden: il proprietario può nascondere allo staff i responsabili assegnati (resoconti).
-- Le assegnazioni restano salvate: con il flag attivo lo staff non le riceve, non può scrivere
-- su quei responsabili e non vede i membri dei loro Grace Lab. Ripremendo l'occhio tornano visibili.

create or replace function private.res_hidden() returns boolean
language sql stable security definer set search_path to ''
as $$ select exists (select 1 from public.st_flags where key = 'resHidden') $$;

create or replace function public.staff_owner_res_hide(hide boolean)
returns jsonb language plpgsql security definer set search_path to ''
as $function$
declare p public.profiles := private.active();
begin
  if p.user_id is distinct from private.owner() then raise exception 'Solo Gian può farlo.'; end if;
  if hide then
    insert into public.st_flags(key, val) values ('resHidden', jsonb_build_object('at', now()))
      on conflict (key) do update set val = excluded.val, updated_at = now();
  else
    delete from public.st_flags where key = 'resHidden';
  end if;
  return jsonb_build_object('ok', true, 'resHidden', hide);
end $function$;
revoke all on function public.staff_owner_res_hide(boolean) from public, anon;
grant execute on function public.staff_owner_res_hide(boolean) to authenticated;

-- scrittura: lo staff non può scrivere su un responsabile assegnato mentre è nascosto
create or replace function private.subject(p public.profiles, key_ text)
 returns jsonb language plpgsql stable security definer set search_path to ''
as $function$
declare sid text; st jsonb;
begin
  if key_ = 'me' or key_ like 's:%' then
    sid := case when key_ = 'me' then p.staff_id else substr(key_, 3) end;
    if p.level <> 'responsabile' and sid is distinct from p.staff_id then raise exception 'Non puoi scrivere qui.'; end if;
    if not exists (select 1 from public.st_members where id = sid) then raise exception 'Componente non trovato.'; end if;
    return jsonb_build_object('tipo', 'staff', 'staffId', sid, 'key', 's:'||sid);
  end if;
  if key_ !~ '^(lab|man):.+' then raise exception 'Responsabile non trovato. Aggiorna la pagina.'; end if;
  if p.level <> 'responsabile' then
    if private.res_hidden() then raise exception 'Questo responsabile non è assegnato a te.'; end if;
    select data into st from public.st_structure where id = 1;
    if coalesce(st->'links'->>key_, '') is distinct from p.staff_id then raise exception 'Questo responsabile non è assegnato a te.'; end if;
  end if;
  return jsonb_build_object('tipo', 'leader', 'key', key_);
end $function$;

-- censimento: niente Grace Lab assegnati allo staff mentre è nascosto
create or replace function public.staff_census_scope()
 returns jsonb language plpgsql stable security definer set search_path to ''
as $function$
declare p public.profiles := private.active(); io jsonb; st jsonb;
begin
  if p.level = 'responsabile' then return jsonb_build_object('admin', true); end if;
  select data into io from public.st_members where id = p.staff_id;
  select data into st from public.st_structure where id = 1;
  return jsonb_build_object('admin', false, 'n', io->>'firstName', 'c', io->>'lastName',
    'labIds', case when private.res_hidden() then '[]'::jsonb else coalesce((select jsonb_agg(substr(k, 5)) from jsonb_each_text(coalesce(st->'links','{}')) l(k, v) where v = p.staff_id and k like 'lab:%'), '[]') end);
end $function$;

-- staff_data: assigned vuoto per lo staff e flag resHidden per tutti
do $$
declare d text := pg_get_functiondef('public.staff_data'::regproc); n text;
begin
  n := replace(d, $a$res := jsonb_build_object('admin', true,$a$, $a$res := jsonb_build_object('admin', true, 'resHidden', private.res_hidden(),$a$);
  n := replace(n, $a$'assigned', coalesce((select jsonb_agg($a$, $a$'resHidden', private.res_hidden(), 'assigned', case when private.res_hidden() then '[]'::jsonb else coalesce((select jsonb_agg($a$);
  n := replace(n, $a$where l.v = p.staff_id), '[]'),$a$, $a$where l.v = p.staff_id), '[]') end,$a$);
  if n = d or (length(n) - length(d)) < 100 then raise exception 'staff_data: sostituzioni non applicate'; end if;
  execute n;
end $$;
