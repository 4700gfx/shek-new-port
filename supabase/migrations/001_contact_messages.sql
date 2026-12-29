-- Contact form messages. The site can add rows but never read, change or delete them.
create table if not exists public.contact_messages (
  id          bigint generated always as identity primary key,
  created_at  timestamptz not null default now(),
  name        text not null check (char_length(name) between 1 and 120),
  email       text not null check (char_length(email) between 3 and 200),
  company     text check (char_length(company) <= 160),
  topic       text not null check (char_length(topic) <= 80),
  message     text not null check (char_length(message) between 20 and 5000)
);

alter table public.contact_messages enable row level security;

create policy "Site can insert contact messages"
  on public.contact_messages for insert
  to anon
  with check (true);
