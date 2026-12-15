create extension if not exists pgcrypto;

create table if not exists public.home_slides (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  image_url text not null unique,
  storage_path text,
  is_active boolean not null default true,
  display_order int not null default 0,
  created_at timestamptz not null default now()
);

create table if not exists public.articles (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  slug text unique,
  category text not null check (category in ('Club','Équipe Première','Académie','Matchs')),
  excerpt text,
  content text,
  cover_image_url text,
  is_published boolean not null default true,
  published_at timestamptz,
  created_at timestamptz not null default now()
);

create table if not exists public.matches (
  id uuid primary key default gen_random_uuid(),
  competition text not null default 'EUFKIN-Lipopo D2',
  match_date timestamptz,
  venue text,
  home_team text not null,
  away_team text not null,
  home_score int,
  away_score int,
  status text not null default 'À venir' check (status in ('À venir','En cours','Terminé')),
  is_featured boolean not null default false,
  created_at timestamptz not null default now()
);

create table if not exists public.academy_registrations (
  id uuid primary key default gen_random_uuid(),
  tracking_code text unique not null,
  category text not null check (category in ('U9-U11','U12-U14','U15-U17','U18-U20')),
  player_last_name text not null,
  player_post_name text not null,
  player_first_name text not null,
  birth_date date not null,
  preferred_position text not null check (preferred_position in ('Gardien','Défenseur','Milieu','Attaquant')),
  previous_club text,
  medical_notes text,
  guardian_full_name text not null,
  relationship text not null,
  guardian_phone text not null,
  guardian_email text,
  commune text not null,
  photo_url text,
  birth_cert_url text,
  status text not null default 'En attente' check (status in ('En attente','Convoqué au test','Validé','Refusé')),
  admin_notes text,
  created_at timestamptz not null default now()
);

create table if not exists public.partners (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  logo_url text,
  website_url text,
  tier text not null check (tier in ('Officiel','Technique','Institutionnel')),
  is_active boolean not null default true,
  display_order int not null default 0
);

create table if not exists public.players (
  id uuid primary key default gen_random_uuid(),
  full_name text not null,
  shirt_number int,
  position text not null,
  category text not null,
  nationality text not null default 'RD Congo',
  birth_date date,
  height_cm int,
  preferred_foot text check (preferred_foot in ('Gauche','Droite','Ambidextre')),
  biography text,
  photo_url text,
  instagram_url text,
  facebook_url text,
  tiktok_url text,
  youtube_video_ids text[] not null default '{}',
  is_active boolean not null default true,
  display_order int not null default 0,
  created_at timestamptz not null default now()
);

create table if not exists public.contact_messages (
  id uuid primary key default gen_random_uuid(),
  full_name text not null,
  email text,
  phone text not null,
  subject text not null check (subject in ('Information générale','Partenariat / Sponsoring','Presse','Autre')),
  message text not null,
  is_read boolean not null default false,
  created_at timestamptz not null default now()
);

alter table public.articles enable row level security;
alter table public.matches enable row level security;
alter table public.players enable row level security;
alter table public.home_slides enable row level security;
alter table public.academy_registrations enable row level security;
alter table public.partners enable row level security;
alter table public.contact_messages enable row level security;

drop policy if exists "Public reads published articles" on public.articles;
drop policy if exists "Public reads matches" on public.matches;
drop policy if exists "Public reads active players" on public.players;
drop policy if exists "Public reads active home slides" on public.home_slides;
drop policy if exists "Public reads active partners" on public.partners;
drop policy if exists "Public submits academy registrations" on public.academy_registrations;
drop policy if exists "Public submits contact messages" on public.contact_messages;
drop policy if exists "Admins manage articles" on public.articles;
drop policy if exists "Admins manage matches" on public.matches;
drop policy if exists "Admins manage players" on public.players;
drop policy if exists "Admins manage home slides" on public.home_slides;
drop policy if exists "Admins manage academy" on public.academy_registrations;
drop policy if exists "Admins manage partners" on public.partners;
drop policy if exists "Admins manage messages" on public.contact_messages;

create policy "Public reads published articles" on public.articles for select
  using (is_published = true);
create policy "Public reads matches" on public.matches for select using (true);
create policy "Public reads active players" on public.players for select
  using (is_active = true);
create policy "Public reads active home slides" on public.home_slides for select
  using (is_active = true);
create policy "Public reads active partners" on public.partners for select
  using (is_active = true);

create policy "Public submits academy registrations" on public.academy_registrations
  for insert to anon, authenticated with check (true);
create policy "Public submits contact messages" on public.contact_messages
  for insert to anon, authenticated with check (true);

create policy "Admins manage articles" on public.articles for all
  to authenticated using (true) with check (true);
create policy "Admins manage matches" on public.matches for all
  to authenticated using (true) with check (true);
create policy "Admins manage players" on public.players for all
  to authenticated using (true) with check (true);
create policy "Admins manage home slides" on public.home_slides for all
  to authenticated using (true) with check (true);
create policy "Admins manage academy" on public.academy_registrations for all
  to authenticated using (true) with check (true);
create policy "Admins manage partners" on public.partners for all
  to authenticated using (true) with check (true);
create policy "Admins manage messages" on public.contact_messages for all
  to authenticated using (true) with check (true);

create or replace function public.check_registration_status(
  p_tracking_code text,
  p_phone text
) returns table(status text, admin_notes text, created_at timestamptz)
language sql
security definer
set search_path = public
as $$
  select r.status, r.admin_notes, r.created_at
  from public.academy_registrations r
  where r.tracking_code = upper(trim(p_tracking_code))
    and r.guardian_phone = trim(p_phone)
  limit 1;
$$;

grant execute on function public.check_registration_status(text,text) to anon, authenticated;

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values
  ('public-media', 'public-media', true, 5242880, array['image/jpeg','image/png','image/webp']),
  ('academy-docs', 'academy-docs', false, 5242880, array['image/jpeg','image/png','image/webp','application/pdf'])
on conflict (id) do update set public = excluded.public,
  file_size_limit = excluded.file_size_limit,
  allowed_mime_types = excluded.allowed_mime_types;

drop policy if exists "Public reads public media" on storage.objects;
drop policy if exists "Public uploads academy documents" on storage.objects;
drop policy if exists "Admin reads academy documents" on storage.objects;
drop policy if exists "Admins manage public media" on storage.objects;
drop policy if exists "Admins manage academy documents" on storage.objects;

create policy "Public reads public media" on storage.objects for select
  using (bucket_id = 'public-media');
create policy "Public uploads academy documents" on storage.objects for insert
  to anon, authenticated with check (bucket_id = 'academy-docs');
create policy "Admin reads academy documents" on storage.objects for select
  to authenticated using (bucket_id = 'academy-docs');
create policy "Admins manage public media" on storage.objects for all
  to authenticated using (bucket_id = 'public-media') with check (bucket_id = 'public-media');
create policy "Admins manage academy documents" on storage.objects for all
  to authenticated using (bucket_id = 'academy-docs') with check (bucket_id = 'academy-docs');

insert into public.home_slides (title, image_url, display_order)
values ('AS Hegra - Photo de l’équipe', '/banner1_Ashegra.jpeg', 0)
on conflict (image_url) do nothing;
