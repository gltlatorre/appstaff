-- Staff 2.8: strumenti «Materiali» (inventario) e «Richieste» (da un ruolo a un team, con promemoria).
-- Richieste: st_tools.url = id del ruolo destinatario. Gli elementi si gestiscono solo con staff_req.

create extension if not exists pg_cron;

create or replace function private.card_access(p public.profiles, card text) returns text language plpgsql stable security definer set search_path to '' as $$
#variable_conflict use_variable
declare t public.st_tools; o text; gr text;
begin
  select * into t from public.st_tools x where x.id = card;
  if t.id is null then return 'nessuno'; end if;
  if private.approver(p) then return 'modifica'; end if;
  o := t.cfg->'people'->>coalesce(p.staff_id,'');
  if o in ('vedi','modifica') then return o; end if;
  if o is null and private.in_role(p.staff_id, t.role_id) then return 'modifica'; end if;
  -- richieste: anche il team destinatario le gestisce
  if o is null and t.kind = 'richieste' and private.in_role(p.staff_id, t.url) then return 'modifica'; end if;
  if o is null and t.kind = 'calendario' then
    select id into gr from public.st_roles where private.norm(data->>'name') like 'graphic%' order by pos limit 1;
    if private.in_role(p.staff_id, gr) then return 'vedi'; end if;
  end if;
  if t.kind <> 'collegamento' and exists (select 1 from public.st_tools l where l.kind = 'collegamento' and l.url = t.id and private.card_access(p, l.id) <> 'nessuno') then return 'vedi'; end if;
  return 'nessuno';
end $$;

-- chi riceve le richieste di uno strumento: i membri attivi del team destinatario
create or replace function private.req_receivers(card text) returns uuid[] language sql stable security definer set search_path to '' as $$
  select coalesce(array_agg(p.user_id), '{}') from public.profiles p, public.st_tools t
  where t.id = req_receivers.card and p.status = 'active' and private.in_role(p.staff_id, t.url) $$;

create or replace function public.staff_tool_save(tool_id text, role_id text, kind text, title text, url text default '', ev text default '', parent text default '') returns jsonb language plpgsql security definer set search_path to '' as $$
#variable_conflict use_variable
declare p public.profiles := private.active(); nid text; k text := kind; rid text := role_id;
begin
  if not private.approver(p) then raise exception 'Solo Gian e i responsabili gestiscono gli strumenti.'; end if;
  if coalesce(trim(title),'') = '' then raise exception 'Scrivi il nome dello strumento.'; end if;
  if coalesce(tool_id,'') <> '' then select x.kind, x.role_id into k, rid from public.st_tools x where x.id = tool_id; end if;
  if k = 'collegamento' then
    if not exists (select 1 from public.st_tools x where x.id = url and x.kind not in ('collegamento','cartella')) then raise exception 'Scegli lo strumento da collegare.'; end if;
  elsif k = 'richieste' then
    if not exists (select 1 from public.st_roles r where r.id = url) then raise exception 'Scegli il team che riceve le richieste.'; end if;
    if url = rid then raise exception 'Il team destinatario deve essere diverso dal ruolo che invia.'; end if;
  elsif coalesce(url,'') <> '' and url !~ '^https://' then raise exception 'Il link deve iniziare con https://'; end if;
  if coalesce(tool_id,'') <> '' then
    update public.st_tools set title = left(trim(title), 80), url = coalesce(url,''), ev = coalesce(ev,'') where id = tool_id;
    return jsonb_build_object('ok', true, 'id', tool_id);
  end if;
  if not exists (select 1 from public.st_roles r where r.id = role_id) then raise exception 'Ruolo non trovato.'; end if;
  if kind not in ('pagina','lista','agenda','contatti','cartella','collegamento','materiali','richieste') then raise exception 'Tipo non valido.'; end if;
  if coalesce(parent,'') <> '' and not exists (select 1 from public.st_tools x where x.id = parent and x.kind = 'cartella' and x.role_id = role_id) then raise exception 'Cartella non trovata.'; end if;
  insert into public.st_tools(role_id, kind, title, url, ev, parent, pos) values (role_id, kind, left(trim(title), 80), coalesce(url,''), coalesce(ev,''), coalesce(parent,''),
    coalesce((select max(pos) + 1 from public.st_tools x where x.role_id = role_id), 0)) returning id into nid;
  return jsonb_build_object('ok', true, 'id', nid);
end $$;

-- gli elementi delle richieste non passano dal salvataggio generico (servono chi ha chiesto e le notifiche)
create or replace function public.staff_item_save(card text, item_id text, kind text, data jsonb) returns jsonb language plpgsql security definer set search_path to '' as $$
#variable_conflict use_variable
declare p public.profiles := private.active(); appr boolean := private.approver(p); old public.st_items; nid text; nm text; d jsonb := coalesce(data,'{}'); tk text; tt text;
begin
  select x.kind, x.title into tk, tt from public.st_tools x where x.id = card;
  if tk is null then raise exception 'Strumento non trovato.'; end if;
  if tk = 'richieste' then raise exception 'Usa i tasti della richiesta.'; end if;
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
declare p public.profiles := private.active(); it public.st_items; tk text;
begin
  select * into it from public.st_items where id = item_id;
  if it.id is null then return jsonb_build_object('ok', true); end if;
  if private.card_access(p, it.card) <> 'modifica' then raise exception 'Non puoi modificare questo strumento.'; end if;
  select kind into tk from public.st_tools where id = it.card;
  if tk = 'richieste' and it.by_user is distinct from p.user_id and not private.approver(p) then raise exception 'Solo chi ha fatto la richiesta può eliminarla.'; end if;
  delete from public.st_items where id = item_id or (card = it.card and data->>'folder' = item_id);
  return jsonb_build_object('ok', true);
end $$;

-- richieste: new (title, note, due) · edit · stato (inviata/presa/fatta) · comment (text)
create or replace function public.staff_req(card text, item_id text, action text, payload jsonb) returns jsonb language plpgsql security definer set search_path to '' as $$
#variable_conflict use_variable
declare p public.profiles := private.active(); t public.st_tools; it public.st_items; nm text; d jsonb := coalesce(payload,'{}'); nid text; st text; txt text; rname text; who uuid[];
begin
  select * into t from public.st_tools x where x.id = card and x.kind = 'richieste';
  if t.id is null then raise exception 'Strumento non trovato.'; end if;
  if private.card_access(p, card) <> 'modifica' then raise exception 'Non puoi usare questo strumento.'; end if;
  if length(d::text) > 8000 then raise exception 'Testo troppo lungo.'; end if;
  nm := trim(coalesce(p.first_name,'')||' '||coalesce(p.last_name,''));
  select coalesce(data->>'name','') into rname from public.st_roles where id = t.role_id;
  if action = 'new' then
    if coalesce(trim(d->>'title'),'') = '' then raise exception 'Scrivi cosa serve.'; end if;
    insert into public.st_items(card, kind, data, by_user, by_name) values (card, 'req',
      jsonb_build_object('title', left(trim(d->>'title'),200), 'note', left(coalesce(d->>'note',''),2000), 'due', coalesce(d->>'due',''), 'stato', 'inviata', 'comments', '[]'::jsonb),
      p.user_id, nm) returning id into nid;
    perform private.push_notify(private.req_receivers(card), 'perte', 'Nuova richiesta da '||rname, nm||': '||left(trim(d->>'title'),120)||case when coalesce(d->>'due','') <> '' then ' · entro il '||to_char((d->>'due')::date,'DD/MM') else '' end, '/#perte-'||card, 'req-'||nid);
    return jsonb_build_object('ok', true, 'id', nid);
  end if;
  select * into it from public.st_items i where i.id = item_id and i.card = card;
  if it.id is null then raise exception 'Richiesta non trovata.'; end if;
  if action = 'edit' then
    if it.by_user is distinct from p.user_id and not private.approver(p) then raise exception 'Solo chi ha fatto la richiesta può modificarla.'; end if;
    if coalesce(trim(d->>'title'),'') = '' then raise exception 'Scrivi cosa serve.'; end if;
    update public.st_items set data = data || jsonb_build_object('title', left(trim(d->>'title'),200), 'note', left(coalesce(d->>'note',''),2000), 'due', coalesce(d->>'due','')), updated_at = now() where id = it.id;
  elsif action = 'stato' then
    st := d->>'stato';
    if st not in ('inviata','presa','fatta') then raise exception 'Stato non valido.'; end if;
    update public.st_items set data = data || jsonb_build_object('stato', st,
        'presaDa', case when st = 'inviata' then '' when st = 'presa' then nm else coalesce(nullif(data->>'presaDa',''), nm) end,
        'fattaIl', case when st = 'fatta' then now()::date::text else '' end), updated_at = now() where id = it.id;
    if st in ('presa','fatta') then
      perform private.push_notify(array[it.by_user], 'perte', case st when 'fatta' then 'Richiesta fatta' else 'Richiesta presa in carico' end, nm||': '||coalesce(it.data->>'title',''), '/#perte-'||card, 'req-'||it.id);
    end if;
  elsif action = 'comment' then
    txt := left(trim(coalesce(d->>'text','')), 1000);
    if txt = '' then raise exception 'Scrivi il commento.'; end if;
    update public.st_items set data = jsonb_set(data, '{comments}', coalesce(data->'comments','[]'::jsonb) || jsonb_build_array(jsonb_build_object('by', nm, 'at', now(), 'text', txt))), updated_at = now() where id = it.id;
    who := case when it.by_user = p.user_id then private.req_receivers(card) else array[it.by_user] end;
    perform private.push_notify(who, 'perte', 'Commento · '||left(coalesce(it.data->>'title',''),60), nm||': '||left(txt,150), '/#perte-'||card, 'req-'||it.id);
  else
    raise exception 'Azione non valida.';
  end if;
  return jsonb_build_object('ok', true, 'id', it.id);
end $$;

revoke all on function public.staff_req(text,text,text,jsonb) from public, anon;
grant execute on function public.staff_req(text,text,text,jsonb) to authenticated;

-- promemoria: ogni mattina, al team destinatario, 3 giorni e 1 giorno prima della scadenza delle richieste non fatte
create or replace function private.req_reminders() returns int language plpgsql security definer set search_path to '' as $$
declare r record; n int := 0; g int; oggi date := (now() at time zone 'Europe/Rome')::date;
begin
  for r in select i.id, i.card, i.data, (i.data->>'due')::date - oggi as gg, coalesce(ro.data->>'name','') rname
    from public.st_items i join public.st_tools t on t.id = i.card and t.kind = 'richieste' left join public.st_roles ro on ro.id = t.role_id
    where coalesce(i.data->>'stato','inviata') <> 'fatta' and coalesce(i.data->>'due','') ~ '^\d{4}-\d{2}-\d{2}$'
      and (i.data->>'due')::date - oggi in (3, 1)
  loop
    g := private.push_notify(private.req_receivers(r.card), 'perte',
      case r.gg when 1 then 'Scade domani' else 'Scade tra 3 giorni' end||' · richiesta da '||r.rname, coalesce(r.data->>'title',''), '/#perte-'||r.card, 'req-'||r.id||'-'||r.gg);
    n := n + g;
  end loop;
  return n;
end $$;
revoke all on function private.req_reminders() from public, anon, authenticated;

select cron.unschedule(jobid) from cron.job where jobname = 'staff-req-reminders';
select cron.schedule('staff-req-reminders', '0 7 * * *', 'select private.req_reminders()');
