create table if not exists public.ruling_schedule (
  id smallint primary key default 1 check (id = 1),
  groups jsonb not null,
  active_group integer,
  constraint ruling_schedule_groups_array
    check (jsonb_typeof(groups) = 'array'),
  constraint ruling_schedule_active_group_valid
    check (
      active_group is null
      or (
        active_group >= 0
        and active_group < jsonb_array_length(groups)
      )
    )
);

grant usage on schema public to authenticated;
grant select, insert, update
  on table public.ruling_schedule to authenticated;

alter table public.ruling_schedule enable row level security;

drop policy if exists "Active members can read ruling schedule"
  on public.ruling_schedule;
create policy "Active members can read ruling schedule"
on public.ruling_schedule
for select
to authenticated
using (
  exists (
    select 1
    from public.members m
    where m.id = (select auth.uid())
      and m.status = 'active'
      and m.role in ('member', 'board')
  )
);

drop policy if exists "Active board members can initialize ruling schedule"
  on public.ruling_schedule;
create policy "Active board members can initialize ruling schedule"
on public.ruling_schedule
for insert
to authenticated
with check (
  exists (
    select 1
    from public.members m
    where m.id = (select auth.uid())
      and m.status = 'active'
      and m.role = 'board'
  )
);

drop policy if exists "Active board members can update ruling schedule"
  on public.ruling_schedule;
create policy "Active board members can update ruling schedule"
on public.ruling_schedule
for update
to authenticated
using (
  exists (
    select 1
    from public.members m
    where m.id = (select auth.uid())
      and m.status = 'active'
      and m.role = 'board'
  )
)
with check (
  exists (
    select 1
    from public.members m
    where m.id = (select auth.uid())
      and m.status = 'active'
      and m.role = 'board'
  )
);

do $$
begin
  if exists (
    select 1
    from pg_publication
    where pubname = 'supabase_realtime'
  ) and not exists (
    select 1
    from pg_publication_tables
    where pubname = 'supabase_realtime'
      and schemaname = 'public'
      and tablename = 'ruling_schedule'
  ) then
    alter publication supabase_realtime
      add table public.ruling_schedule;
  end if;
end
$$;
