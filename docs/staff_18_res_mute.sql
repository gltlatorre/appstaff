-- Staff 2.9: Gian può «azzerare» i segnali rossi dei resoconti mancanti fino alla prossima scadenza (il mese dopo).
create table if not exists public.st_flags (key text primary key, val jsonb not null default '{}', updated_at timestamptz not null default now());
alter table public.st_flags enable row level security;
revoke all on public.st_flags from anon, authenticated;

-- mute = true: i resoconti mancanti di questo mese diventano grigi; false: tornano rossi
create or replace function public.staff_owner_res_mute(mute boolean) returns jsonb language plpgsql security definer set search_path to '' as $$
declare p public.profiles := private.active(); m text := to_char(now() at time zone 'Europe/Rome', 'YYYY-MM');
begin
  if p.user_id is distinct from private.owner() then raise exception 'Solo Gian può farlo.'; end if;
  if mute then
    insert into public.st_flags(key, val) values ('resMute', jsonb_build_object('month', m)) on conflict (key) do update set val = excluded.val, updated_at = now();
  else
    delete from public.st_flags where key = 'resMute';
  end if;
  return jsonb_build_object('ok', true, 'resMute', case when mute then m else '' end);
end $$;
revoke all on function public.staff_owner_res_mute(boolean) from public, anon;
grant execute on function public.staff_owner_res_mute(boolean) to authenticated;

create or replace function public.staff_perte2() returns jsonb language plpgsql stable security definer set search_path to '' as $$
declare p public.profiles := private.active(); appr boolean := private.approver(p); tools jsonb; gp jsonb;
begin
  select coalesce(jsonb_agg(z order by z->>'pos', z->>'at'), '[]') into tools from (
    select jsonb_build_object('id', t.id, 'roleId', t.role_id, 'kind', t.kind, 'title', t.title, 'parent', t.parent, 'ev', t.ev, 'pos', lpad(t.pos::text, 4, '0'), 'at', t.created_at, 'access', a.acc,
      'cfg', case when appr then t.cfg else '{}' end, 'url', case when a.acc <> 'nessuno' then t.url else '' end,
      'nuovi', (select count(*) from public.st_items i where i.card = t.id and i.updated_at > coalesce(s.seen_at, '-infinity') and i.by_user is distinct from p.user_id),
      'items', coalesce((select jsonb_agg(jsonb_build_object('id', i.id, 'kind', i.kind, 'data', i.data, 'by', i.by_name, 'mine', i.by_user = p.user_id,
          'at', i.created_at, 'up', i.updated_at, 'new', i.updated_at > coalesce(s.seen_at, '-infinity') and i.by_user is distinct from p.user_id) order by i.created_at) from public.st_items i where i.card = t.id), '[]')) z
    from public.st_tools t
    cross join lateral (select private.card_access(p, t.id) acc) a
    left join public.st_card_seen s on s.user_id = p.user_id and s.card = t.id
    where a.acc <> 'nessuno') q;
  select coalesce(jsonb_agg(jsonb_build_object('id', 'gp-'||(a->>'id'), 'name', coalesce(nullif(a->>'title',''), 'Grace Party'), 'start', coalesce(a->>'date',''), 'end', coalesce(a->>'date',''),
      'place', '', 'gp', true, 'desc', coalesce(a->>'description',''),
      'program', coalesce((select jsonb_agg(jsonb_build_object('title', x->>'title', 'start', coalesce(x->>'time',''), 'note', coalesce(x->>'note',''), 'date', a->>'date')) from jsonb_array_elements(coalesce(a->'activities','[]')) x), '[]'),
      'todo', coalesce((select jsonb_agg(jsonb_build_object('id', x->>'id', 'text', x->>'text', 'done', coalesce((x->>'done')::boolean,false), 'kind', case when x->>'kind' in ('compra','porta') then x->>'kind' else 'fai' end)) from jsonb_array_elements(coalesce(a->'checklist','[]')) x), '[]'))
      order by a->>'date'), '[]') into gp
    from public.app_state s, jsonb_array_elements(coalesce(s.data->'gpPlan'->'alts','[]')) a where coalesce(a->>'date','') <> '';
  return jsonb_build_object('ok', true, 'owner', p.user_id = private.owner(), 'manage', appr, 'tools', tools, 'gpEvents', coalesce(gp,'[]'),
    'notifN', (select count(*) from public.st_notifs n where n.user_id = p.user_id and n.read_at is null),
    'resMute', coalesce((select x.val->>'month' from public.st_flags x where x.key = 'resMute'), ''),
    'alerts', coalesce((select jsonb_agg(jsonb_build_object('id', a.id, 'msg', a.msg, 'target', a.target, 'at', a.created_at) order by a.created_at desc) from public.st_alerts a where private.alert_for(p, a.target)), '[]'));
end $$;
