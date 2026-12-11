-- Skema tabel pesan kontak
create table if not exists public.kontak (
  id          bigserial primary key,
  full_name   text not null,
  company     text not null,
  email       text not null,
  phone       text not null,
  category    int not null default 0,
  message     text not null,
  ticket      text,
  created_at  timestamptz not null default now()
);

alter table public.kontak enable row level security;
create policy "insert all" on public.kontak for insert with check (true);
create policy "read all" on public.kontak for select using (true);
