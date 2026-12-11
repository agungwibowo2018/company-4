-- Skema tabel visi & misi
create table if not exists public.visi_misi (
  id          bigserial primary key,
  type        text not null check (type in ('vision','mission')),
  number      text,
  icon        text,
  tone        text check (tone in ('amber','emerald')),
  title_id    text,
  title_en    text,
  desc_id     text,
  desc_en     text,
  sort_order  int not null default 0,
  created_at  timestamptz not null default now()
);

alter table public.visi_misi enable row level security;
create policy "read all" on public.visi_misi for select using (true);

-- Contoh isi
insert into public.visi_misi (type, number, icon, tone, title_id, title_en, desc_id, desc_en, sort_order) values
('vision', null, 'Compass', 'amber', 'Visi', 'Vision', 'Menjadi perusahaan energi terdepan yang berkelanjutan dan berkontribusi bagi nusantara.', 'To become a leading sustainable energy company contributing to the archipelago.', 0),
('mission', '01', 'Layers', 'emerald', 'm1_title', 'm1_title', 'm1_desc', 'm1_desc', 1),
('mission', '02', 'ShieldCheck', 'amber', 'm2_title', 'm2_title', 'm2_desc', 'm2_desc', 2),
('mission', '03', 'TrendingUp', 'amber', 'm3_title', 'm3_title', 'm3_desc', 'm3_desc', 3),
('mission', '04', 'Users', 'emerald', 'm4_title', 'm4_title', 'm4_desc', 'm4_desc', 4);
