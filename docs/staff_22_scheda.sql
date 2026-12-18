-- staff_22_scheda: ognuno modifica la propria scheda (foto, data di nascita, telefono).
-- Scrive su st_members, che App Gian legge: il trigger bump avvisa App Gian di ricaricare.

create or replace function public.staff_me_update(photo_ text, birth_ text, phone_ text)
returns jsonb language plpgsql security definer set search_path to ''
as $function$
declare p public.profiles := private.active(); ph text := coalesce(photo_, ''); b text := coalesce(btrim(birth_), ''); t text := coalesce(btrim(phone_), '');
begin
  if coalesce(p.staff_id, '') = '' or not exists (select 1 from public.st_members where id = p.staff_id) then
    raise exception 'Il tuo account non è ancora collegato a una scheda dello staff.';
  end if;
  if ph <> '' and (ph !~ '^data:image/(png|jpe?g|webp);base64,[A-Za-z0-9+/=]+$' or length(ph) > 300000) then raise exception 'Foto non valida o troppo grande.'; end if;
  if b <> '' and (b !~ '^\d{4}-\d{2}-\d{2}$' or b::date > current_date or b::date < date '1930-01-01') then raise exception 'Data di nascita non valida.'; end if;
  if t <> '' and (t !~ '^[0-9+ ()./-]{6,25}$') then raise exception 'Numero di telefono non valido.'; end if;
  update public.st_members set data = data || jsonb_build_object('photo', ph, 'birth', b, 'phone', t) where id = p.staff_id;
  return jsonb_build_object('ok', true, 'photo', ph, 'birth', b, 'phone', t);
end $function$;
revoke all on function public.staff_me_update(text, text, text) from public, anon;
grant execute on function public.staff_me_update(text, text, text) to authenticated;

-- staff_data: il telefono nella propria scheda
do $$
declare d text := pg_get_functiondef('public.staff_data'::regproc); n text;
begin
  n := replace(d, $a$'sex', coalesce(io->>'sex',''));$a$, $a$'sex', coalesce(io->>'sex',''), 'phone', coalesce(io->>'phone',''));$a$);
  if n = d then raise exception 'staff_data: sostituzione non applicata'; end if;
  execute n;
end $$;
