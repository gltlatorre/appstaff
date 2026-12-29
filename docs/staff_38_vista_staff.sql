-- Tutto lo staff può guardare ruoli e strumenti degli altri team, in sola visualizzazione.
-- card_access non cambia: decide ancora chi modifica, cosa compare in «Per te» e a chi vanno le notifiche.
-- vista: 'vedi' = si apre in sola lettura · 'riservato' = si vede solo che esiste · 'nessuno' = escluso da «Chi vede».
-- Gli inserimenti (Nuovi membri, Grace Labs) restano riservati: hanno telefoni e date di nascita dei ragazzi e una chiave che permette di scrivere.
create or replace function private.tool_vista(p public.profiles, card text) returns text language sql stable security definer set search_path to '' as $$
  select case when private.card_access(p, t.id) <> 'nessuno' then 'vedi'
    when t.cfg->'people'->>coalesce(p.staff_id,'') = 'nessuno' then 'nessuno'
    when t.kind = 'inserimenti' then 'riservato' else 'vedi' end
  from public.st_tools t where t.id = tool_vista.card $$;

-- Gli strumenti che la persona non ha già in «Per te». I link non escono mai: contengono le chiavi.
create or replace function public.staff_vista() returns jsonb language plpgsql stable security definer set search_path to '' as $$
declare p public.profiles := private.active(); tools jsonb;
begin
  select coalesce(jsonb_agg(jsonb_build_object('id', t.id, 'roleId', t.role_id, 'kind', t.kind, 'title', t.title, 'parent', t.parent, 'ev', t.ev, 'access', v.v, 'vista', true, 'cfg', '{}'::jsonb, 'nuovi', 0,
      'camp', t.id = 'hr', 'url', case when t.kind in ('collegamento','richieste') or (t.kind = 'pagina' and t.id <> 'hr' and t.url !~* '[#&?](k|key|chiave|token)=') then t.url else '' end,
      'items', case when v.v <> 'vedi' or t.kind in ('gruppi','pagina') then '[]'::jsonb else coalesce((select jsonb_agg(jsonb_build_object('id', i.id, 'kind', i.kind, 'data', i.data, 'by', i.by_name, 'mine', false, 'at', i.created_at, 'up', i.updated_at, 'new', false) order by i.created_at)
        from public.st_items i where i.card = t.id), '[]') end) order by t.pos, t.created_at), '[]') into tools
  from public.st_tools t cross join lateral (select private.tool_vista(p, t.id) v) v
  where v.v <> 'nessuno' and private.card_access(p, t.id) = 'nessuno' and exists (select 1 from public.st_roles r where r.id = t.role_id);
  return jsonb_build_object('ok', true, 'tools', tools);
end $$;

-- Iscritti e stanze in sola lettura: la funzione Edge camp-dati chiede qui se la persona può guardare, poi legge il foglio con la chiave (che resta sul server)
create or replace function public.staff_camp_ok() returns boolean language plpgsql stable security definer set search_path to '' as $$
declare p public.profiles := private.active(); begin return coalesce(private.tool_vista(p, 'hr') = 'vedi', false); end $$;
create or replace function public.staff_camp_link() returns text language sql stable security definer set search_path to '' as $$ select url from public.st_tools where id = 'hr' $$;

-- staff_gruppi: legge anche chi può solo guardare
do $do$ declare d text; a text := $x$if acc = 'nessuno' then raise$x$;
begin
  select pg_get_functiondef('public.staff_gruppi(text,jsonb,jsonb)'::regprocedure) into d;
  if position('tool_vista' in d) = 0 then
    if position(a in d) = 0 then raise exception 'staff_gruppi diversa dal previsto'; end if;
    execute replace(d, a, $x$if coalesce(private.tool_vista(p, card), 'nessuno') <> 'vedi' then raise$x$);
  end if;
end $do$;
revoke all on function private.tool_vista(public.profiles, text) from public, anon, authenticated;
revoke all on function public.staff_vista(), public.staff_camp_ok(), public.staff_camp_link() from public, anon, authenticated;
grant execute on function public.staff_vista(), public.staff_camp_ok() to authenticated;
grant execute on function public.staff_camp_link() to service_role;
