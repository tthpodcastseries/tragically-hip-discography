-- The Hip Handbook - Game Setup - Are We Family (v6.0.8)
--
-- Lets the setup page (/game-setup) hold whole 'Are We Family' puzzles: Claude Code
-- sends drafts, jD fixes the details and approves them on the page, and
-- scripts/pull-game-setup.js adds the approved ones to data/family-puzzles.json.
-- APPLIED to the live project December 10, 2026 (migration game_setup_are_we_family).
-- Also in the Database Rebuild file (step 9b). Don't run it again.
--
-- What it changes:
--   setup_picks.data     a whole puzzle (four groups of four) as JSON
--   setup_picks.status   adds 'draft', 'approved' and 'change'
--   setup_list_picks     also returns data
--   setup_save_puzzle    new: saves one puzzle, passphrase first, like setup_save_pick.
--                        setup_save_pick is unchanged, so the live page keeps working.

begin;

alter table public.setup_picks add column if not exists data jsonb
  check (data is null or (jsonb_typeof(data) = 'object' and length(data::text) <= 20000));
alter table public.setup_picks drop constraint if exists setup_picks_status_check;
alter table public.setup_picks add constraint setup_picks_status_check
  check (status in ('done', 'wrong', 'later', 'draft', 'approved', 'change'));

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
             'note', note, 'data', data, 'updated', updated_at) order by puzzle_no)
    from setup_picks where game = p_game), '[]'::jsonb);
end;
$function$;

-- Saves one 'Are We Family' puzzle (a later save of the same number replaces it), or
-- null when the passphrase is wrong
create or replace function public.setup_save_puzzle(p_pass text, p_game text, p_no integer,
                                                    p_status text, p_note text, p_data jsonb)
returns jsonb
language plpgsql
security definer
set search_path to 'public'
as $function$
declare
  r setup_picks;
begin
  if not public.setup_pass_ok(p_pass) then return null; end if;
  if p_game not in ('are-we-family') then raise exception 'unknown_game'; end if;
  if p_no is null or p_no < 1 or p_no > 1000 then raise exception 'bad_puzzle'; end if;
  if p_status not in ('draft', 'approved', 'change') then raise exception 'bad_status'; end if;
  if (select count(*) from setup_picks) >= 5000 then raise exception 'too_many_picks'; end if;
  insert into setup_picks (game, puzzle_key, puzzle_no, status, note, data, updated_at)
  values (p_game, 'no-' || p_no, p_no, p_status, nullif(btrim(p_note), ''), p_data, now())
  on conflict (game, puzzle_key) do update
    set status = excluded.status, note = excluded.note,
        data = coalesce(excluded.data, setup_picks.data), updated_at = now()
  returning * into r;
  return jsonb_build_object('key', r.puzzle_key, 'no', r.puzzle_no, 'status', r.status,
                            'note', r.note, 'data', r.data, 'updated', r.updated_at);
end;
$function$;

revoke all on function public.setup_save_puzzle(text, text, integer, text, text, jsonb) from public;
grant execute on function public.setup_save_puzzle(text, text, integer, text, text, jsonb) to anon, authenticated;

commit;
