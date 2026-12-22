-- Run this in Supabase SQL Editor.
create table if not exists public.messages (
  id bigint generated always as identity primary key,
  user_id uuid not null references auth.users(id) on delete cascade,
  nickname text not null check (char_length(nickname) <= 60),
  content text not null check (char_length(content) between 1 and 1000),
  created_at timestamptz not null default now()
);

alter table public.messages enable row level security;

drop policy if exists "Authenticated users can read forum" on public.messages;
create policy "Authenticated users can read forum"
on public.messages for select
to authenticated
using (true);

drop policy if exists "Users can post as themselves" on public.messages;
create policy "Users can post as themselves"
on public.messages for insert
to authenticated
with check (auth.uid() = user_id);

create index if not exists messages_created_at_idx
on public.messages (created_at);

-- Enable Realtime for the forum table.
alter publication supabase_realtime add table public.messages;
