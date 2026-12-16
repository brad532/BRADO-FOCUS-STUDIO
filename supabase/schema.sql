create extension if not exists pgcrypto;

create table public.profiles (
 id uuid primary key references auth.users(id) on delete cascade,
 display_name text, avatar_url text, created_at timestamptz not null default now()
);
create table public.workspaces (
 id uuid primary key default gen_random_uuid(), name text not null,
 owner_id uuid not null references auth.users(id),
 plan text not null default 'free' check (plan in ('free','creator','pro','business')),
 created_at timestamptz not null default now()
);
create table public.workspace_members (
 workspace_id uuid references public.workspaces(id) on delete cascade,
 user_id uuid references auth.users(id) on delete cascade,
 role text not null default 'member' check (role in ('owner','admin','producer','viewer')),
 primary key(workspace_id,user_id)
);
create table public.destinations (
 id uuid primary key default gen_random_uuid(), workspace_id uuid not null references public.workspaces(id) on delete cascade,
 provider text not null, display_name text not null, status text not null default 'disconnected',
 external_account_id text, credential_secret_ref text, created_at timestamptz not null default now()
);
create table public.broadcasts (
 id uuid primary key default gen_random_uuid(), workspace_id uuid not null references public.workspaces(id) on delete cascade,
 created_by uuid not null references auth.users(id), title text not null, description text,
 status text not null default 'draft' check(status in ('draft','scheduled','starting','live','ending','ended','failed')),
 ingest_provider text, ingest_input_id text, playback_id text, scheduled_at timestamptz,
 started_at timestamptz, ended_at timestamptz, created_at timestamptz not null default now()
);
create table public.broadcast_destinations (
 broadcast_id uuid references public.broadcasts(id) on delete cascade,
 destination_id uuid references public.destinations(id) on delete cascade,
 status text not null default 'queued', remote_broadcast_id text, last_error text,
 primary key(broadcast_id,destination_id)
);
create table public.recordings (
 id uuid primary key default gen_random_uuid(), broadcast_id uuid not null references public.broadcasts(id) on delete cascade,
 provider_asset_id text, playback_url text, duration_seconds integer, status text not null default 'processing', created_at timestamptz not null default now()
);
create table public.usage_events (
 id bigint generated always as identity primary key, workspace_id uuid not null references public.workspaces(id) on delete cascade,
 event_type text not null, quantity numeric not null default 1, unit text not null, source_id text, occurred_at timestamptz not null default now()
);
create table public.subscriptions (
 id uuid primary key default gen_random_uuid(), workspace_id uuid not null unique references public.workspaces(id) on delete cascade,
 billing_provider text not null, provider_customer_id text, provider_subscription_id text,
 status text not null default 'inactive', current_period_end timestamptz
);

alter table public.profiles enable row level security;
alter table public.workspaces enable row level security;
alter table public.workspace_members enable row level security;
alter table public.destinations enable row level security;
alter table public.broadcasts enable row level security;
alter table public.broadcast_destinations enable row level security;
alter table public.recordings enable row level security;
alter table public.usage_events enable row level security;
alter table public.subscriptions enable row level security;

create policy "profile owner reads profile" on public.profiles for select using(auth.uid()=id);
create policy "profile owner updates profile" on public.profiles for update using(auth.uid()=id);
create policy "members read workspaces" on public.workspaces for select using(exists(select 1 from public.workspace_members m where m.workspace_id=id and m.user_id=auth.uid()));
create policy "workspace owner creates workspace" on public.workspaces for insert with check(auth.uid()=owner_id);
create policy "members read membership" on public.workspace_members for select using(user_id=auth.uid());
create policy "members read destinations" on public.destinations for select using(exists(select 1 from public.workspace_members m where m.workspace_id=workspace_id and m.user_id=auth.uid()));
create policy "members read broadcasts" on public.broadcasts for select using(exists(select 1 from public.workspace_members m where m.workspace_id=workspace_id and m.user_id=auth.uid()));
create policy "members read recordings" on public.recordings for select using(exists(select 1 from public.broadcasts b join public.workspace_members m on m.workspace_id=b.workspace_id where b.id=broadcast_id and m.user_id=auth.uid()));
-- Add server-authorized write policies after the application authorization model is implemented.
-- Never store plaintext OAuth tokens or stream keys in these tables.


-- Automatically create a profile for every new Auth user.
create or replace function public.handle_new_user()
returns trigger language plpgsql security definer set search_path = ''
as $$
begin
  insert into public.profiles (id, display_name)
  values (new.id, coalesce(new.raw_user_meta_data ->> 'display_name', split_part(new.email, '@', 1)));
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created after insert on auth.users
for each row execute procedure public.handle_new_user();

-- Atomic workspace creation: the authenticated creator becomes its owner.
create or replace function public.create_workspace(workspace_name text)
returns uuid language plpgsql security definer set search_path = ''
as $$
declare
  new_workspace_id uuid;
  clean_name text := btrim(workspace_name);
begin
  if auth.uid() is null then raise exception 'Authentication required'; end if;
  if clean_name is null or char_length(clean_name) < 2 or char_length(clean_name) > 80 then
    raise exception 'Workspace name must be between 2 and 80 characters';
  end if;
  insert into public.workspaces (name, owner_id)
  values (clean_name, auth.uid()) returning id into new_workspace_id;
  insert into public.workspace_members (workspace_id, user_id, role)
  values (new_workspace_id, auth.uid(), 'owner');
  return new_workspace_id;
end;
$$;
revoke all on function public.create_workspace(text) from public;
grant execute on function public.create_workspace(text) to authenticated;

drop policy if exists "members read membership" on public.workspace_members;
create policy "workspace members read memberships"
on public.workspace_members for select
using (exists (
  select 1 from public.workspace_members own
  where own.workspace_id = workspace_members.workspace_id and own.user_id = auth.uid()
));


-- SECURITY DEFINER membership helper avoids recursive RLS evaluation on workspace_members.
create or replace function public.is_workspace_member(target_workspace_id uuid)
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1 from public.workspace_members
    where workspace_id = target_workspace_id and user_id = auth.uid()
  );
$$;
revoke all on function public.is_workspace_member(uuid) from public;
grant execute on function public.is_workspace_member(uuid) to authenticated;

drop policy if exists "members read workspaces" on public.workspaces;
create policy "members read workspaces" on public.workspaces for select
using (public.is_workspace_member(id));

drop policy if exists "workspace members read memberships" on public.workspace_members;
create policy "workspace members read memberships" on public.workspace_members for select
using (public.is_workspace_member(workspace_id));

drop policy if exists "members read destinations" on public.destinations;
create policy "members read destinations" on public.destinations for select
using (public.is_workspace_member(workspace_id));

drop policy if exists "members read broadcasts" on public.broadcasts;
create policy "members read broadcasts" on public.broadcasts for select
using (public.is_workspace_member(workspace_id));
