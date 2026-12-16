-- Staff 2.12: Gian può nascondere tutti i ruoli. Le assegnazioni restano salvate; mentre sono nascosti
-- nessuno risulta in un ruolo (accessi, notifiche, richieste ai team), come se fosse stato tolto. Ripremendo tornano.
create or replace function private.in_role(sid text, rid text) returns boolean language sql stable security definer set search_path to '' as $$
  select coalesce(sid,'') <> '' and rid is not null
    and not exists (select 1 from public.st_flags f where f.key = 'rolesHidden')
    and exists (select 1 from public.st_members m, jsonb_array_elements(coalesce(m.data->'services','[]')) s where m.id = sid and s->>'roleId' = rid) $$;

create or replace function public.staff_owner_roles_hide(hide boolean) returns jsonb language plpgsql security definer set search_path to '' as $$
declare p public.profiles := private.active();
begin
  if p.user_id is distinct from private.owner() then raise exception 'Solo Gian può farlo.'; end if;
  if hide then
    insert into public.st_flags(key, val) values ('rolesHidden', jsonb_build_object('at', now())) on conflict (key) do update set val = excluded.val, updated_at = now();
  else
    delete from public.st_flags where key = 'rolesHidden';
  end if;
  return jsonb_build_object('ok', true, 'rolesHidden', hide);
end $$;
revoke all on function public.staff_owner_roles_hide(boolean) from public, anon;
grant execute on function public.staff_owner_roles_hide(boolean) to authenticated;

-- staff_perte2 dice all'app se i ruoli sono nascosti
do $do$
declare d text;
begin
  select pg_get_functiondef('public.staff_perte2()'::regprocedure) into d;
  if position('rolesHidden' in d) = 0 then
    d := replace(d, '''resMute'', coalesce(', '''rolesHidden'', exists (select 1 from public.st_flags x where x.key = ''rolesHidden''),
    ''resMute'', coalesce(');
    execute d;
  end if;
end $do$;
