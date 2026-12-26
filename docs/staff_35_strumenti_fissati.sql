-- Per te: Gian e i responsabili fissano in alto gli strumenti che usano di più. Ognuno ha i suoi (st_flags, chiave pins:<utente>).
create or replace function public.staff_pins_save(ids text[]) returns jsonb language plpgsql security definer set search_path to '' as $$
declare p public.profiles := private.active(); l jsonb;
begin
  if not private.approver(p) then raise exception 'Solo Gian e i responsabili possono fissare gli strumenti.'; end if;
  select coalesce(jsonb_agg(q.id order by q.n), '[]') into l from (
    select x.id, min(x.n) as n from unnest(coalesce(ids, '{}')) with ordinality x(id, n)
    where exists (select 1 from public.st_tools t where t.id = x.id) group by x.id order by 2 limit 30) q;
  insert into public.st_flags(key, val) values ('pins:'||p.user_id, jsonb_build_object('ids', l))
    on conflict (key) do update set val = excluded.val, updated_at = now();
  return jsonb_build_object('ok', true, 'pins', l);
end $$;
revoke all on function public.staff_pins_save(text[]) from public, anon;
grant execute on function public.staff_pins_save(text[]) to authenticated;

-- staff_perte2 restituisce anche gli strumenti fissati (solo a Gian e ai responsabili)
do $do$
declare d text;
begin
  select pg_get_functiondef('public.staff_perte2()'::regprocedure) into d;
  if position('''pins''' in d) = 0 then
    d := replace(d, '''rolesHidden'', exists (', '''pins'', case when appr then coalesce((select x.val->''ids'' from public.st_flags x where x.key = ''pins:''||p.user_id), ''[]''::jsonb) else ''[]''::jsonb end,
    ''rolesHidden'', exists (');
    if position('''pins''' in d) = 0 then raise exception 'staff_perte2 non aggiornata'; end if;
    execute d;
  end if;
end $do$;
