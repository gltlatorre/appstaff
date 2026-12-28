-- Notifiche su misura per Gian e i responsabili, per ruolo e per strumento (push_prefs.prefs, app 'staff'):
--   r:<ruolo> = false        → niente dal ruolo, qualunque strumento
--   t:<strumento> = false    → niente da quello strumento; = true → anche quello che di solito non gli arriverebbe
--   turni = false            → niente promemoria e cambi dei turni
--   programma_tutti = true   → «Programma aggiornato» anche per gli eventi in cui non ha un ruolo
-- Senza chiavi vale la regola di sempre. Per il resto dello staff non cambia nulla.

-- vuole anche quello che di solito non gli arriverebbe da questo strumento?
create or replace function private.notif_extra(p public.profiles, card text) returns boolean
language sql stable security definer set search_path to '' as $$
  select private.approver(p) and p.status = 'active' and exists (
    select 1 from public.push_prefs x join public.st_tools t on t.id = notif_extra.card
    where x.user_id = p.user_id and x.app = 'staff' and x.prefs->>('t:'||t.id) = 'true' and x.prefs->>('r:'||t.role_id) is distinct from 'false') $$;

-- ha spento questa notifica?
create or replace function private.notif_off(u uuid, app text, kind text, url text, pr jsonb) returns boolean
language plpgsql stable security definer set search_path to '' as $$
declare c text; r text; p public.profiles;
begin
  if kind = 'prova' or pr is null then return false; end if;
  if app = 'staff' and kind = 'perte' then
    select * into p from public.profiles x where x.user_id = u;
    if private.approver(p) then
      if url like '/#turni%' then return coalesce(pr->>'turni' = 'false', false); end if;
      c := substring(url from '^/#perte-([^~]+)');
      select t.role_id into r from public.st_tools t where t.id = c;
      return coalesce(pr->>('t:'||c) = 'false', false) or coalesce(pr->>('r:'||r) = 'false', false);
    end if;
  end if;
  return coalesce(pr->>kind = 'false', false);
end $$;

create or replace function private.push_notify(uids uuid[], kind text, title text, body text, url text, tag text default null) returns integer
language plpgsql security definer set search_path to '' as $$
declare n int; c text := case when kind = 'perte' then substring(url from '^/#perte-([^~]+)') end;
begin
  if c is not null then
    uids := coalesce(uids, '{}') || coalesce((select array_agg(p.user_id) from public.profiles p where private.notif_extra(p, c)), '{}');
  end if;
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

-- push_job: stesso di prima, ma decide notif_off
do $do$ declare d text; a text := $x$if o.kind <> 'prova' and coalesce((pr->>o.kind)::boolean, true) = false then$x$;
begin
  select pg_get_functiondef('public.push_job(text,bigint)'::regprocedure) into d;
  if position('notif_off' in d) = 0 then
    if position(a in d) = 0 then raise exception 'push_job diversa dal previsto'; end if;
    execute replace(d, a, 'if private.notif_off(o.user_id, o.app, o.kind, o.url, pr) then');
  end if;
end $do$;

-- «Programma aggiornato» anche ai responsabili che lo vogliono per tutti gli eventi
do $do$ declare d text; a text := $x$where p.status = 'active' and p.staff_id is not null and (new.data->'staff'->'roles') ? ('s:' || p.staff_id)$x$;
begin
  select pg_get_functiondef('private.push_on_event()'::regprocedure) into d;
  if position('programma_tutti' in d) = 0 then
    if position(a in d) = 0 then raise exception 'push_on_event diversa dal previsto'; end if;
    execute replace(d, a, $x$where p.status = 'active' and (coalesce(p.staff_id is not null and (new.data->'staff'->'roles') ? ('s:' || p.staff_id), false)
        or (private.approver(p) and exists (select 1 from public.push_prefs x where x.user_id = p.user_id and x.app = 'staff' and x.prefs->>'programma_tutti' = 'true')))$x$);
  end if;
end $do$;

-- Strumenti che finora non mandavano notifiche: avvisano solo i responsabili che li hanno accesi
create or replace function private.mat_da_comprare(d jsonb) returns boolean language sql immutable set search_path to '' as $$
  select coalesce(case when d->>'need' ~ '^\d+(\.\d+)?$' then (d->>'need')::numeric end, 0) > 0
    or case when d->>'min' ~ '^\d+(\.\d+)?$' then coalesce(case when d->>'q' ~ '^\d+(\.\d+)?$' then (d->>'q')::numeric end, 0) <= (d->>'min')::numeric
       else coalesce(d->>'buy','') = 'true' and coalesce(case when d->>'q' ~ '^\d+(\.\d+)?$' then (d->>'q')::numeric end, 0) = 0 end $$;
create or replace function private.push_on_item() returns trigger language plpgsql security definer set search_path to '' as $$
declare t public.st_tools; nome text;
begin
  select * into t from public.st_tools x where x.id = new.card;
  if t.id is null or t.kind not in ('task','lista','elenco','contatti','idee','agenda','materiali') then return new; end if;
  nome := left(coalesce(nullif(new.data->>'title',''), nullif(new.data->>'name',''), nullif(new.data->>'text',''), ''), 150);
  if t.kind = 'materiali' then
    if private.mat_da_comprare(new.data) and (tg_op = 'INSERT' or not private.mat_da_comprare(old.data)) then
      perform private.push_notify('{}'::uuid[], 'perte', 'Da comprare · '||t.title, nome, '/#perte-'||t.id, 'item-'||new.id);
    end if;
  elsif tg_op = 'INSERT' then
    perform private.push_notify('{}'::uuid[], 'perte', 'Nuovo in '||t.title, coalesce(nullif(new.by_name,''),'')||': '||nome, '/#perte-'||t.id, 'item-'||new.id);
  end if;
  return new;
end $$;
drop trigger if exists st_items_push on public.st_items;
create trigger st_items_push after insert or update of data on public.st_items for each row execute function private.push_on_item();
revoke all on function private.notif_extra(public.profiles, text), private.notif_off(uuid, text, text, text, jsonb), private.push_on_item(), private.mat_da_comprare(jsonb) from public, anon, authenticated;
