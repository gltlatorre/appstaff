-- Gruppi del camp: responsabili e ragazzi assegnati. Una riga sola in st_items per strumento (id = <strumento>-gruppi).
-- data = { groups: { <id gruppo>: { cap: <chiave persona>, pos } }, ass: { <chiave persona>: <id gruppo> } }; gli iscritti restano sul foglio delle stanze.
-- Si mandano solo le differenze (null = togli), così due persone possono lavorarci insieme senza cancellarsi le modifiche.
create or replace function public.staff_gruppi(card text, groups jsonb default '{}'::jsonb, ass jsonb default '{}'::jsonb)
returns jsonb language plpgsql security definer set search_path to '' as $$
#variable_conflict use_variable
declare p public.profiles := private.active(); acc text := private.card_access(p, card); d jsonb; g jsonb; a jsonb; iid text := card||'-gruppi';
begin
  if not exists (select 1 from public.st_tools t where t.id = card and t.kind = 'gruppi') then raise exception 'Strumento non trovato.'; end if;
  if acc = 'nessuno' then raise exception 'Non puoi vedere questo strumento.'; end if;
  if coalesce(groups,'{}') = '{}'::jsonb and coalesce(ass,'{}') = '{}'::jsonb then
    select i.data into d from public.st_items i where i.id = iid;
    return coalesce(d, '{"groups":{},"ass":{}}'::jsonb);
  end if;
  if acc <> 'modifica' then raise exception 'Non puoi modificare questo strumento.'; end if;
  if jsonb_typeof(coalesce(groups,'{}')) <> 'object' or jsonb_typeof(coalesce(ass,'{}')) <> 'object' then raise exception 'Dati non validi.'; end if;
  insert into public.st_items(id, card, kind, data, by_user, by_name)
    values (iid, card, 'gruppi', '{"groups":{},"ass":{}}', p.user_id, trim(coalesce(p.first_name,'')||' '||coalesce(p.last_name,''))) on conflict (id) do nothing;
  select i.data into d from public.st_items i where i.id = iid for update;
  g := jsonb_strip_nulls(coalesce(d->'groups','{}') || coalesce(groups,'{}'));
  -- restano solo le assegnazioni a gruppi che esistono, e un responsabile non è anche membro di un gruppo
  select coalesce(jsonb_object_agg(e.key, e.value), '{}') into a from jsonb_each(coalesce(d->'ass','{}') || coalesce(ass,'{}')) e
    where jsonb_typeof(e.value) = 'string' and g ? (e.value #>> '{}')
      and not exists (select 1 from jsonb_each(g) x where x.value->>'cap' = e.key);
  d := jsonb_build_object('groups', g, 'ass', a);
  if length(d::text) > 100000 then raise exception 'Troppi dati.'; end if;
  update public.st_items i set data = d, updated_at = now(), by_user = p.user_id, by_name = trim(coalesce(p.first_name,'')||' '||coalesce(p.last_name,'')) where i.id = iid;
  return d;
end $$;
revoke all on function public.staff_gruppi(text, jsonb, jsonb) from public, anon;
grant execute on function public.staff_gruppi(text, jsonb, jsonb) to authenticated;

-- Lo strumento nasce fuori dai ruoli (role_id '_prova': non compare a nessuno); alla pubblicazione passa al ruolo HR:
-- insert into public.st_tools(id, role_id, kind, title, pos) values ('gruppi', '_prova', 'gruppi', 'Gruppi Winter Camp', 1) on conflict (id) do nothing;
-- update public.st_tools set role_id = 'mxalfp5iqeagqi' where id = 'gruppi';
