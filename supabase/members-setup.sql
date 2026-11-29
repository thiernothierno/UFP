create table if not exists public.members (
  id uuid not null,
  first_name text not null,
  last_name text not null,
  member_number text null,
  phone text null,
  status text not null default 'inactive'::text,
  role text not null default 'member'::text,
  created_at timestamp with time zone not null default now(),
  constraint members_pkey primary key (id),
  constraint members_member_number_key unique (member_number),
  constraint members_id_fkey foreign key (id) references auth.users (id),
  constraint members_role_check check (
    role = any (array['member'::text, 'board'::text])
  ),
  constraint members_status_check check (
    status = any (array['active'::text, 'inactive'::text])
  )
) tablespace pg_default;
