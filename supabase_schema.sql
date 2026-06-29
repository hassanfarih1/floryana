-- SQL Migration Schema for FLORYANA Supabase Database

-- Enable UUID extension
create extension if not exists "uuid-ossp";

-- Define Enums for Inquiries Table
do $$
begin
  if not exists (select 1 from pg_type where typname = 'inquiry_type') then
    create type inquiry_type as enum ('bouquet', 'box', 'evenement', 'autre');
  end if;
  
  if not exists (select 1 from pg_type where typname = 'inquiry_status') then
    create type inquiry_status as enum ('nouveau', 'traite');
  end if;
end$$;

-- Create inquiries Table
create table if not exists inquiries (
  id uuid primary key default uuid_generate_v4(),
  nom text not null,
  contact text not null, -- phone or email
  type_demande inquiry_type not null default 'bouquet',
  vision text not null,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  status inquiry_status not null default 'nouveau'
);

-- Create catalog_items Table
create table if not exists catalog_items (
  id uuid primary key default uuid_generate_v4(),
  nom text not null,
  description text,
  image_url text,
  categorie text not null, -- 'bouquet', 'box', 'evenement'
  disponible boolean default true not null,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Enable Row Level Security (RLS)
alter table inquiries enable row level security;
alter table catalog_items enable row level security;

-- Create Policies
-- inquiries: anyone can insert, only authenticated (admins) can select/update/delete
create policy "Allow public inserts on inquiries" 
  on inquiries for insert 
  with check (true);

create policy "Allow admin select on inquiries" 
  on inquiries for select 
  using (true); -- simplified read for prototype access, change to auth.role() = 'authenticated' in production

-- catalog_items: anyone can read, only authenticated (admins) can modify
create policy "Allow public select on catalog_items" 
  on catalog_items for select 
  using (true);

create policy "Allow admin modifications on catalog_items" 
  on catalog_items for all 
  using (true); -- simplified for prototype access, change to auth.role() = 'authenticated' in production

-- Seed Default Catalog Items
insert into catalog_items (nom, description, image_url, categorie, disponible) values
('Bouquet Royal Gold', 'Une création somptueuse alliant des roses crème, des touches dorées et des eucalyptus pour un rendu prestigieux.', 'https://lh3.googleusercontent.com/aida-public/AB6AXuCW76G9nIQvncIZD8JDwFZL50gtyunPNP--tXiHwKEkZrXgRAjfybEzscUL_ggv2czJrPpXHaYGaTTTtXLyMGTJ6rmbXNdr3xkhu1B1pHnbAnf2YqaEiQE1BedDeXLP8qg3CUIXz0TrI7ALZ7X9iU1eFZFeGjnR_zzdpc3_KM-y_k9YQSV_vlwlsAo7TB71ggucvqeVkqBdBe2endeGCBYQ2URrYBkT3HyFO-Ygqnu48zTsO6NoEq81SUjyr7-OfQwWshGrndVJXiw', 'bouquet', true),
('Élégance de Rose', 'Roses majestueuses de couleur deep-rose sublimées par un feuillage d''exception dans un style botanique unique.', 'https://lh3.googleusercontent.com/aida-public/AB6AXuB8MxdgD4VgCHvfVQ8VyVg4uYcO9MI4kEZ6jwTTustbeJBIMAaoeH6_55AwyLGlsSACvdT4RTTiSqHBCyc_byfNbEtWGdu4rkRD3QLRnHVQQ533XeCYnecvz7efRNTLioj9ofihw5p-1M5vQhVYknLYflfSKThzbgN5pWFAtoEM5h3YFtkHygv91rfdzmZr5VH_sXV0QiVQd3I8g7C5JDm8WfF2gu7MwdeoKsgBt23ofWLQrrPul2-6AXHKhtDcrs4G1VGHSCj_Bgs', 'bouquet', true),
('Le Secret d''Hassan', 'Un bouquet asymétrique sauvage avec des fleurs de saison locales, parfait pour exprimer des émotions brutes.', 'https://lh3.googleusercontent.com/aida-public/AB6AXuBllTq6fN63xMrxrsxr3Gibcdsn8W4tlyOyddvokiOu0SJZvUt--gZfhbsWCRTskANmYG7dd0EvhVx9VifipDvWsaU7QGYmaZ4WUOyHildPAcJfTq1dOcJkNf9rl9vihd0cZkr81j8Dz33xH_NtPtc78Y0TgJMFp4v5VXMj4sVsnUdN0b_RzPhjbgfNBkytaPUmzB-CED8puX4u46IEZ60JRKKQpNJrZwMG_xeklUt-fV-2NuHLoCr22yrfRnt8iKl4ctxUvGyEy_4', 'bouquet', true),
('Box Chocolat Prestige', 'Un coffret alliant la gourmandise de chocolats fins et l''élégance de roses fraîches assorties dans leur boîte signature.', 'https://lh3.googleusercontent.com/aida-public/AB6AXuCrrzDI2_WrsNfNwUYluviU8nO5FC_rfZ-mJg9diczBat8fKlEtplillryI7vU9ATYcjQLRBfrOnnwr9co2W7zwYGGZ8kwhSZCburR474EwYRGb5Qz9UrR7AOPLm8Kxpp2M6rbRD7Hp9Rl0hgZsE79tY01U_WPf9fgdEM2-yXQZcbPnDrC6KbBTW-x9FOLjIbKv8dxxZw542IQjZs1wv-YA9HsXdKtZSyPvnCFu01y2lJNXJGTIXEhWpHS-a8FBjoj8QroUgc2hZkw', 'box', true),
('Arche Botanique Riad', 'Une décoration florale majestueuse conçue sur mesure pour habiller vos événements, mariages ou réceptions à Rabat.', 'https://lh3.googleusercontent.com/aida-public/AB6AXuAJZh-5UvkdM_jRH-NxiXmdWLEJsTAZw7UDJM6bCPkbENHeU8lNWeHSEst85O-VKQjbvviV2qUcSU03Am5nJAXuNvUKmD3TvU5OmFryVg9lIEQOTYJbAOt6MiQIZzf9JjEzHAAyA857P6vEcbkT84DQnScpZCJ8tAMpzmMvePERm5uqasBFyr0w7j3aXtJOLjZ_eFlnRAyZBrfwl7iQLjeQgmvVMAXCbuAZQ7u0940u2oemmxmZv4S0Ok1doKZwibjzvBOT-iTzQss', 'evenement', true);
