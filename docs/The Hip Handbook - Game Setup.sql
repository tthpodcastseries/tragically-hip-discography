-- The Hip Handbook - Game Setup (v6.0.4)
--
-- The change that adds the setup page (/game-setup) to the LIVE project.
-- APPLIED to the live project December 10, 2026 (migration game_setup_v6_0_4), and
-- the passphrase was set the same day. Don't run it again; it's kept as the record. It is also in the
-- Database Rebuild file (step 10), which stays the record of the whole database.
--
-- What it adds:
--   setup_picks      jD's puzzle picks from the setup page (start points, "wrong
--                    song" marks, notes). Closed to the public key like every
--                    other table: only the three functions below can touch it.
--   setup_sign_in, setup_list_picks, setup_save_pick
--                    the only things the setup page can call, and each one needs
--                    jD's passphrase. Wrong passphrases count against the same
--                    per-address limit as membersHIP sign-ins (20 an hour).
--
-- Supabase logins stay OFF (audit SEC-04): the page uses a passphrase checked
-- inside the database, the same way membersHIP numbers are checked.
--
-- AFTER RUNNING IT: set yer passphrase (four or more random words is best).
-- In the SQL Editor, on its own, with yer own words in place of the example:
--
--   select public.setup_set_passphrase('four random words here');
--
-- Only its scrambled form is kept. Never put the passphrase in a file in the repo.
-- To change it later, run the same line with new words. The public key can't
-- call setup_set_passphrase: only the SQL Editor can.
--
-- Check (read-only, any time):
--   select has_function_privilege('anon', 'public.setup_set_passphrase(text)', 'execute');  -- false
--   select count(*) from public.setup_picks;

begin;

create table if not exists public.setup_picks (
  game       text        not null,             -- 'little-bones' for now
  puzzle_key text        not null,             -- little-bones: "song-slug@showId"
  puzzle_no  integer     not null,
  start_at   numeric(7,1),                     -- seconds into the track; null = no change
  status     text        not null default 'done' check (status in ('done', 'wrong', 'later')),
  note       text        check (note is null or length(note) <= 500),
  updated_at timestamptz not null default now(),
  primary key (game, puzzle_key)
);
alter table public.setup_picks enable row level security;
revoke all on table public.setup_picks from anon, authenticated;

-- Sets the passphrase (SQL Editor only)
create or replace function public.setup_set_passphrase(p_pass text)
returns text
language plpgsql
security definer
set search_path to 'public'
as $function$
declare
  v_salt text := replace(gen_random_uuid()::text, '-', '');
begin
  if p_pass is null or length(btrim(p_pass)) < 16 then
    raise exception 'Use at least 16 characters (four or more random words).';
  end if;
  insert into member_secrets (name, value)
  values ('setup_pass', v_salt || ':' || encode(sha256(convert_to(v_salt || '|' || btrim(p_pass), 'UTF8')), 'hex'))
  on conflict (name) do update set value = excluded.value, created_at = now();
  return 'Passphrase set.';
end;
$function$;

-- True when the passphrase is right. A wrong one is counted against this address.
create or replace function public.setup_pass_ok(p_pass text)
returns boolean
language plpgsql
security definer
set search_path to 'public'
as $function$
declare
  v_stored text := (select value from member_secrets where name = 'setup_pass');
  v_salt   text := split_part(coalesce(v_stored, ''), ':', 1);
begin
  perform public.member_auth_check();
  if v_stored is not null and p_pass is not null
     and split_part(v_stored, ':', 2) = encode(sha256(convert_to(v_salt || '|' || btrim(p_pass), 'UTF8')), 'hex') then
    return true;
  end if;
  perform public.member_auth_fail();
  return false;
end;
$function$;

-- The setup page's sign-in: true or false
create or replace function public.setup_sign_in(p_pass text)
returns boolean
language sql
security definer
set search_path to 'public'
as $function$
  select public.setup_pass_ok(p_pass);
$function$;

-- Every pick for one game, or null when the passphrase is wrong
create or replace function public.setup_list_picks(p_pass text, p_game text)
returns jsonb
language plpgsql
security definer
set search_path to 'public'
as $function$
begin
  if not public.setup_pass_ok(p_pass) then return null; end if;
  return coalesce((
    select jsonb_agg(jsonb_build_object(
             'key', puzzle_key, 'no', puzzle_no, 'at', start_at, 'status', status,
             'note', note, 'updated', updated_at) order by puzzle_no)
    from setup_picks where game = p_game), '[]'::jsonb);
end;
$function$;

-- Saves one pick (a later save of the same puzzle replaces it), or null when
-- the passphrase is wrong
create or replace function public.setup_save_pick(p_pass text, p_game text, p_key text, p_no integer,
                                                  p_at numeric, p_status text, p_note text)
returns jsonb
language plpgsql
security definer
set search_path to 'public'
as $function$
declare
  r setup_picks;
begin
  if not public.setup_pass_ok(p_pass) then return null; end if;
  if p_game not in ('little-bones') then raise exception 'unknown_game'; end if;
  if p_key is null or length(p_key) > 200 or p_no is null or p_no < 1 then raise exception 'bad_puzzle'; end if;
  if p_at is not null and (p_at < 0 or p_at > 7200) then raise exception 'bad_start'; end if;
  if (select count(*) from setup_picks) >= 5000 then raise exception 'too_many_picks'; end if;
  insert into setup_picks (game, puzzle_key, puzzle_no, start_at, status, note, updated_at)
  values (p_game, p_key, p_no, round(p_at, 1), coalesce(p_status, 'done'), nullif(btrim(p_note), ''), now())
  on conflict (game, puzzle_key) do update
    set puzzle_no = excluded.puzzle_no, start_at = excluded.start_at, status = excluded.status,
        note = excluded.note, updated_at = now()
  returning * into r;
  return jsonb_build_object('key', r.puzzle_key, 'no', r.puzzle_no, 'at', r.start_at,
                            'status', r.status, 'note', r.note, 'updated', r.updated_at);
end;
$function$;

revoke all on function public.setup_set_passphrase(text) from public, anon, authenticated;
revoke all on function public.setup_pass_ok(text) from public, anon, authenticated;
revoke all on function public.setup_sign_in(text) from public;
revoke all on function public.setup_list_picks(text, text) from public;
revoke all on function public.setup_save_pick(text, text, text, integer, numeric, text, text) from public;
grant execute on function public.setup_sign_in(text) to anon, authenticated;
grant execute on function public.setup_list_picks(text, text) to anon, authenticated;
grant execute on function public.setup_save_pick(text, text, text, integer, numeric, text, text) to anon, authenticated;

commit;
