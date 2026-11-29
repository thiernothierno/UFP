create table if not exists public.agenda_posts (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null references public.members(id),
  agenda_title text not null,
  description text not null,
  created_at timestamptz not null default now()
);

create index if not exists agenda_posts_owner_id_idx
  on public.agenda_posts(owner_id);

create index if not exists agenda_posts_created_at_idx
  on public.agenda_posts(created_at desc);

grant usage on schema public to authenticated;
grant select, insert, update, delete
  on table public.agenda_posts to authenticated;

alter table public.agenda_posts enable row level security;

drop policy if exists "Active members can read agenda posts"
  on public.agenda_posts;
create policy "Active members can read agenda posts"
on public.agenda_posts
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

drop policy if exists "Active members can create their own agenda posts"
  on public.agenda_posts;
create policy "Active members can create their own agenda posts"
on public.agenda_posts
for insert
to authenticated
with check (
  owner_id = (select auth.uid())
  and exists (
    select 1
    from public.members m
    where m.id = (select auth.uid())
      and m.status = 'active'
      and m.role in ('member', 'board')
  )
);

drop policy if exists "Authors can update their own agenda posts"
  on public.agenda_posts;
create policy "Authors can update their own agenda posts"
on public.agenda_posts
for update
to authenticated
using (
  owner_id = (select auth.uid())
  and exists (
    select 1
    from public.members m
    where m.id = (select auth.uid())
      and m.status = 'active'
      and m.role in ('member', 'board')
  )
)
with check (
  owner_id = (select auth.uid())
  and exists (
    select 1
    from public.members m
    where m.id = (select auth.uid())
      and m.status = 'active'
      and m.role in ('member', 'board')
  )
);

drop policy if exists "Authors can delete their own agenda posts"
  on public.agenda_posts;
create policy "Authors can delete their own agenda posts"
on public.agenda_posts
for delete
to authenticated
using (
  owner_id = (select auth.uid())
  and exists (
    select 1
    from public.members m
    where m.id = (select auth.uid())
      and m.status = 'active'
      and m.role in ('member', 'board')
  )
);

-- Expose only the names of members who own agenda posts to active members.
create or replace view public.agenda_post_authors
with (security_barrier = true)
as
select distinct
  agenda.owner_id,
  member.first_name,
  member.last_name
from public.agenda_posts as agenda
join public.members as member
  on member.id = agenda.owner_id
where exists (
  select 1
  from public.members as viewer
  where viewer.id = (select auth.uid())
    and viewer.status = 'active'
    and viewer.role in ('member', 'board')
);

grant select on public.agenda_post_authors to authenticated;
