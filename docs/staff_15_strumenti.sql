-- Per te 2: ruoli con più strumenti. Gli strumenti di oggi diventano i primi strumenti dei ruoli (stesso id, così st_items e i permessi restano).
create table if not exists public.st_tools (id text primary key default private.uid36(), role_id text not null, kind text not null, title text not null,
  url text not null default '', ev text not null default '', pos int not null default 0, cfg jsonb not null default '{}', created_at timestamptz not null default now());
alter table public.st_tools enable row level security;
revoke all on public.st_tools from anon, authenticated;

insert into public.st_tools(id, role_id, kind, title, url, pos, cfg)
select c.id, r.id, c.kind, c.title, coalesce(cf.data->>'url',''), 0, jsonb_build_object('people', coalesce(cf.data->'people','{}'))
from (values ('hr','hr','pagina','Stanze Winter Camp'),('accoglienza','accoglienza','inserimenti','Nuovi inserimenti'),('operativita','operativita','task','Cose da fare'),
  ('servizi','servizi','elenco','Servizi'),('cuore','cuore','idee','Idee'),('social','social','calendario','Calendario social'),
  ('redazione','redazione','comunicazioni','Comunicazioni'),('graphic','graphic','grafiche','Grafiche')) c(id, word, kind, title)
join lateral (select id from public.st_roles where private.norm(data->>'name') like c.word||'%' order by pos limit 1) r on true
left join public.st_card_cfg cf on cf.card = c.id
on conflict (id) do nothing;

create or replace function private.approver(p public.profiles) returns boolean language sql stable security definer set search_path to '' as $$
  select p.user_id = private.owner() or p.level = 'responsabile' $$;

create or replace function private.card_access(p public.profiles, card text) returns text language plpgsql stable security definer set search_path to '' as $$
#variable_conflict use_variable
declare t public.st_tools; o text; gr text;
begin
  select * into t from public.st_tools x where x.id = card;
  if t.id is null then return 'nessuno'; end if;
  if private.approver(p) then return 'modifica'; end if;
  o := t.cfg->'people'->>coalesce(p.staff_id,'');
  if o in ('nessuno','vedi','modifica') then return o; end if;
  if private.in_role(p.staff_id, t.role_id) then return 'modifica'; end if;
  if t.kind = 'calendario' then
    select id into gr from public.st_roles where private.norm(data->>'name') like 'graphic%' order by pos limit 1;
    if private.in_role(p.staff_id, gr) then return 'vedi'; end if;
  end if;
  return 'nessuno';
end $$;

create or replace function private.card_users(card text) returns uuid[] language sql stable security definer set search_path to '' as $$
  select coalesce(array_agg(user_id), '{}') from public.profiles p where p.status = 'active' and private.card_access(p, card_users.card) <> 'nessuno' $$;

create or replace function public.staff_perte2() returns jsonb language plpgsql stable security definer set search_path to '' as $$
declare p public.profiles := private.active(); appr boolean := private.approver(p); tools jsonb; gp jsonb;
begin
  select coalesce(jsonb_agg(z order by z->>'pos', z->>'at'), '[]') into tools from (
    select jsonb_build_object('id', t.id, 'roleId', t.role_id, 'kind', t.kind, 'title', t.title, 'ev', t.ev, 'pos', lpad(t.pos::text, 4, '0'), 'at', t.created_at, 'access', a.acc,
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
    'alerts', coalesce((select jsonb_agg(jsonb_build_object('id', a.id, 'msg', a.msg, 'target', a.target, 'at', a.created_at) order by a.created_at desc) from public.st_alerts a where private.alert_for(p, a.target)), '[]'));
end $$;

create or replace function public.staff_item_save(card text, item_id text, kind text, data jsonb) returns jsonb language plpgsql security definer set search_path to '' as $$
#variable_conflict use_variable
declare p public.profiles := private.active(); appr boolean := private.approver(p); old public.st_items; nid text; nm text; d jsonb := coalesce(data,'{}'); tk text; tt text;
begin
  select x.kind, x.title into tk, tt from public.st_tools x where x.id = card;
  if tk is null then raise exception 'Strumento non trovato.'; end if;
  if private.card_access(p, card) <> 'modifica' then raise exception 'Non puoi modificare questo strumento.'; end if;
  if length(d::text) > 20000 then raise exception 'Testo troppo lungo.'; end if;
  nm := trim(coalesce(p.first_name,'')||' '||coalesce(p.last_name,''));
  if coalesce(item_id,'') <> '' then
    select * into old from public.st_items i where i.id = item_id and i.card = card;
    if old.id is null then raise exception 'Elemento non trovato.'; end if;
    if tk = 'inserimenti' then
      if coalesce(old.data->>'stato','attesa') in ('ok','invio') then raise exception 'Questo inserimento è già stato approvato.'; end if;
      if not appr or coalesce(d->>'stato','attesa') not in ('attesa','sospeso') then d := jsonb_set(d, '{stato}', coalesce(old.data->'stato', '"attesa"')); end if;
    end if;
    update public.st_items set data = d, kind = coalesce(kind, old.kind), updated_at = now(),
      by_user = case when tk = 'inserimenti' then old.by_user else p.user_id end, by_name = case when tk = 'inserimenti' then old.by_name else nm end where id = item_id;
    return jsonb_build_object('ok', true, 'id', item_id);
  end if;
  if tk = 'inserimenti' then d := jsonb_set(d, '{stato}', '"attesa"'); end if;
  insert into public.st_items(card, kind, data, by_user, by_name) values (card, coalesce(kind,''), d, p.user_id, nm) returning id into nid;
  if tk in ('comunicazioni','grafiche','inserimenti','calendario') then
    perform private.push_notify(case when tk = 'inserimenti' then (select coalesce(array_agg(user_id),'{}') from public.profiles x where x.status='active' and private.approver(x)) else private.card_users(card) end, 'perte',
      case tk when 'inserimenti' then 'Nuovo inserimento da approvare' when 'comunicazioni' then 'Nuova comunicazione · '||tt when 'grafiche' then 'Nuova grafica · '||tt else 'Nuovo in '||tt end,
      nm||': '||coalesce(nullif(d->>'title',''), nullif(d->>'nome','')||' '||coalesce(d->>'cognome',''), ''), '/#perte-'||card, 'perte-'||card);
  end if;
  return jsonb_build_object('ok', true, 'id', nid);
end $$;

create or replace function public.staff_item_del(item_id text) returns jsonb language plpgsql security definer set search_path to '' as $$
declare p public.profiles := private.active(); c text;
begin
  select card into c from public.st_items where id = item_id;
  if c is null then return jsonb_build_object('ok', true); end if;
  if private.card_access(p, c) <> 'modifica' then raise exception 'Non puoi modificare questo strumento.'; end if;
  delete from public.st_items where id = item_id or (card = c and data->>'folder' = item_id);
  return jsonb_build_object('ok', true);
end $$;

-- strumenti: solo Gian e i responsabili li creano, rinominano, collegano, eliminano
create or replace function public.staff_tool_save(tool_id text, role_id text, kind text, title text, url text default '', ev text default '') returns jsonb language plpgsql security definer set search_path to '' as $$
#variable_conflict use_variable
declare p public.profiles := private.active(); nid text;
begin
  if not private.approver(p) then raise exception 'Solo Gian e i responsabili gestiscono gli strumenti.'; end if;
  if coalesce(trim(title),'') = '' then raise exception 'Scrivi il nome dello strumento.'; end if;
  if coalesce(url,'') <> '' and url !~ '^https://' then raise exception 'Il link deve iniziare con https://'; end if;
  if coalesce(tool_id,'') <> '' then
    update public.st_tools set title = left(trim(title), 80), url = coalesce(url,''), ev = coalesce(ev,'') where id = tool_id;
    return jsonb_build_object('ok', true, 'id', tool_id);
  end if;
  if not exists (select 1 from public.st_roles r where r.id = role_id) then raise exception 'Ruolo non trovato.'; end if;
  if kind not in ('pagina','inserimenti','task','elenco','idee','calendario','comunicazioni','grafiche') then raise exception 'Tipo non valido.'; end if;
  insert into public.st_tools(role_id, kind, title, url, ev, pos) values (role_id, kind, left(trim(title), 80), coalesce(url,''), coalesce(ev,''),
    coalesce((select max(pos) + 1 from public.st_tools x where x.role_id = role_id), 0)) returning id into nid;
  return jsonb_build_object('ok', true, 'id', nid);
end $$;

create or replace function public.staff_tool_del(tool_id text) returns jsonb language plpgsql security definer set search_path to '' as $$
declare p public.profiles := private.active();
begin
  if not private.approver(p) then raise exception 'Solo Gian e i responsabili gestiscono gli strumenti.'; end if;
  delete from public.st_items where card = tool_id;
  delete from public.st_card_seen where card = tool_id;
  delete from public.st_tools where id = tool_id;
  return jsonb_build_object('ok', true);
end $$;

create or replace function public.staff_owner_card_cfg(card text, people jsonb, url text default null) returns jsonb language plpgsql security definer set search_path to '' as $$
declare p public.profiles := private.active(); c text := card; pp jsonb := people; u text := url;
begin
  if not private.approver(p) then raise exception 'Solo Gian e i responsabili.'; end if;
  if coalesce(u,'') <> '' and u !~ '^https://' then raise exception 'Il link deve iniziare con https://'; end if;
  update public.st_tools x set cfg = jsonb_set(x.cfg, '{people}', coalesce(pp,'{}')), url = coalesce(u, x.url) where x.id = c;
  return jsonb_build_object('ok', true);
end $$;

create or replace function public.staff_acc_scope() returns jsonb language plpgsql stable security definer set search_path to '' as $$
declare p public.profiles := private.active();
begin return jsonb_build_object('ins', exists (select 1 from public.st_tools t where t.kind = 'inserimenti' and private.card_access(p, t.id) = 'modifica'), 'approver', private.approver(p)); end $$;

create or replace function public.staff_ins_take(item_id text) returns jsonb language plpgsql security definer set search_path to '' as $$
declare p public.profiles := private.active(); d jsonb;
begin
  if not private.approver(p) then raise exception 'Solo Gian e i responsabili approvano.'; end if;
  update public.st_items set data = jsonb_set(data, '{stato}', '"invio"') where id = item_id and card in (select id from public.st_tools where kind = 'inserimenti') and coalesce(data->>'stato','attesa') in ('attesa','sospeso') returning data into d;
  if d is null then raise exception 'Inserimento già approvato o non trovato.'; end if;
  return d;
end $$;

create or replace function public.staff_ins_done(item_id text, ok boolean, err text default '') returns jsonb language plpgsql security definer set search_path to '' as $$
declare p public.profiles := private.active(); it public.st_items;
begin
  if not private.approver(p) then raise exception 'Solo Gian e i responsabili approvano.'; end if;
  update public.st_items set data = case when ok then data || jsonb_build_object('stato','ok','approvatoDa', trim(coalesce(p.first_name,'')||' '||coalesce(p.last_name,'')), 'approvatoIl', now()::date, 'errore', '')
      else data || jsonb_build_object('stato','attesa','errore', left(coalesce(err,''),200)) end, updated_at = now()
    where id = item_id and card in (select id from public.st_tools where kind = 'inserimenti') and data->>'stato' = 'invio' returning * into it;
  if ok and it.id is not null then
    perform private.push_notify(array[it.by_user], 'perte', 'Inserimento approvato', coalesce(it.data->>'nome','')||' '||coalesce(it.data->>'cognome','')||' → '||coalesce(it.data->>'labName',''), '/#perte-'||it.card, 'ins-'||item_id);
  end if;
  return jsonb_build_object('ok', true);
end $$;

revoke all on function public.staff_tool_save(text,text,text,text,text,text), public.staff_tool_del(text) from public, anon;
grant execute on function public.staff_tool_save(text,text,text,text,text,text), public.staff_tool_del(text) to authenticated;
revoke all on function public.staff_perte2() from public, anon;
grant execute on function public.staff_perte2() to authenticated;
