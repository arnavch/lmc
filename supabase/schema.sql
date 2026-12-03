-- Face Value poll storage. Run once in Supabase → SQL Editor.

create table if not exists public.votes (
  id          bigint generated always as identity primary key,
  session_id  uuid        not null,
  poll        text        not null check (poll in (
                'before', 'after',
                'scenario_airport', 'scenario_street', 'scenario_store', 'scenario_protest')),
  choice      text        not null check (choice in (
                'strongly_agree', 'agree', 'unsure', 'disagree', 'strongly_disagree', 'yes', 'no')),
  created_at  timestamptz not null default now()
);

create index if not exists votes_session_poll_idx on public.votes (session_id, poll, created_at desc);

-- Row Level Security: visitors may only INSERT. No one can read, edit or delete rows through the API.
alter table public.votes enable row level security;
grant insert on public.votes to anon;  -- newer projects may not grant this by default

drop policy if exists "anyone can vote" on public.votes;
create policy "anyone can vote" on public.votes
  for insert to anon
  with check (true);

-- Totals only. Counts each visitor's latest answer per poll, so changing your mind doesn't double count.
create or replace function public.poll_results()
returns table (poll text, choice text, n bigint)
language sql
security definer
set search_path = public
as $$
  select poll, choice, count(*) as n
  from (
    select distinct on (session_id, poll) poll, choice
    from public.votes
    order by session_id, poll, created_at desc
  ) latest
  group by poll, choice;
$$;

revoke all on function public.poll_results() from public;
grant execute on function public.poll_results() to anon;
