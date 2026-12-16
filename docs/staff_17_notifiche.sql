-- Staff 2.9: storico notifiche per profilo (campanella in alto). Ogni notifica passa da private.push_notify:
-- ora resta anche in st_notifs per tutti i destinatari, anche senza notifiche attive sul telefono.
create table if not exists public.st_notifs (
  id bigint generated always as identity primary key,
  user_id uuid not null references auth.users(id) on delete cascade,
  kind text not null default '', title text not null, body text not null default '', url text not null default '', tag text,
  created_at timestamptz not null default now(), read_at timestamptz);
create index if not exists st_notifs_user on public.st_notifs(user_id, created_at desc);
alter table public.st_notifs enable row level security;
revoke all on public.st_notifs from anon, authenticated;

create or replace function private.push_notify(uids uuid[], kind text, title text, body text, url text, tag text default null) returns integer language plpgsql security definer set search_path to '' as $$
declare n int;
begin
  insert into public.st_notifs(user_id, kind, title, body, url, tag)
  select distinct u, coalesce(kind,''), left(title, 120), left(coalesce(body,''), 240), coalesce(url,''), tag
  from unnest(uids) u
  where u is not null and u is distinct from auth.uid()
    and exists (select 1 from public.profiles p where p.user_id = u and p.status = 'active');
  insert into public.push_outbox(user_id, app, kind, title, body, url, tag)
  select distinct u, 'staff', kind, left(title, 120), left(coalesce(body,''), 240), url, tag
  from unnest(uids) u
  where u is not null and u is distinct from auth.uid()
    and exists (select 1 from public.push_subs s where s.user_id = u and s.app = 'staff');
  get diagnostics n = row_count;
  return n;
end $$;

create or replace function public.staff_notifs() returns jsonb language plpgsql security definer set search_path to '' as $$
declare p public.profiles := private.active();
begin
  return jsonb_build_object('ok', true,
    'unread', (select count(*) from public.st_notifs where user_id = p.user_id and read_at is null),
    'items', coalesce((select jsonb_agg(jsonb_build_object('id', id, 'kind', kind, 'title', title, 'body', body, 'url', url, 'at', created_at, 'read', read_at is not null) order by created_at desc)
      from (select * from public.st_notifs where user_id = p.user_id order by created_at desc limit 150) x), '[]'));
end $$;

-- nid null = segna tutte come lette
create or replace function public.staff_notifs_read(nid bigint default null) returns jsonb language plpgsql security definer set search_path to '' as $$
declare p public.profiles := private.active();
begin
  update public.st_notifs set read_at = now() where user_id = p.user_id and read_at is null and (nid is null or id = nid);
  return jsonb_build_object('ok', true, 'unread', (select count(*) from public.st_notifs where user_id = p.user_id and read_at is null));
end $$;

revoke all on function public.staff_notifs() from public, anon;
revoke all on function public.staff_notifs_read(bigint) from public, anon;
grant execute on function public.staff_notifs() to authenticated;
grant execute on function public.staff_notifs_read(bigint) to authenticated;

-- pulizia: le notifiche più vecchie di 60 giorni spariscono
select cron.unschedule(jobid) from cron.job where jobname = 'staff-notifs-clean';
select cron.schedule('staff-notifs-clean', '30 3 * * *', $c$delete from public.st_notifs where created_at < now() - interval '60 days'$c$);

-- Per te: aggiunge il numero di notifiche non lette (campanella)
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
    'alerts', coalesce((select jsonb_agg(jsonb_build_object('id', a.id, 'msg', a.msg, 'target', a.target, 'at', a.created_at) order by a.created_at desc) from public.st_alerts a where private.alert_for(p, a.target)), '[]'));
end $$;
