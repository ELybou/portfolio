create table if not exists public.contact_messages (
  id uuid primary key default gen_random_uuid(),
  name text not null check (char_length(btrim(name)) between 2 and 80),
  email text not null check (char_length(btrim(email)) between 5 and 160),
  subject text not null check (char_length(btrim(subject)) between 3 and 120),
  message text not null check (char_length(btrim(message)) between 10 and 2000),
  created_at timestamptz not null default now()
);

alter table public.contact_messages enable row level security;

revoke all on table public.contact_messages from anon, authenticated;
grant insert (name, email, subject, message)
  on table public.contact_messages to anon;

drop policy if exists "Allow anonymous contact submissions"
  on public.contact_messages;
create policy "Allow anonymous contact submissions"
  on public.contact_messages
  for insert
  to anon
  with check (true);
