-- Run this in Supabase SQL Editor.
create extension if not exists pgcrypto;

create table if not exists public.access_codes (
  id uuid primary key default gen_random_uuid(),
  roblox_username text not null,
  code_hash text not null,
  used_at timestamptz,
  expires_at timestamptz not null,
  created_at timestamptz not null default now()
);
create index if not exists access_codes_username_idx on public.access_codes (lower(roblox_username));

create table if not exists public.members (
  roblox_username text primary key,
  last_login_at timestamptz,
  created_at timestamptz not null default now()
);

create table if not exists public.flights (
  id uuid primary key default gen_random_uuid(),
  flight_number text not null,
  departure_airport text not null,
  arrival_airport text not null,
  departure_at timestamptz not null,
  pilot_name text,
  status text not null default 'Scheduled',
  created_at timestamptz not null default now()
);
create index if not exists flights_departure_idx on public.flights (departure_at);

create table if not exists public.tickets (
  id uuid primary key default gen_random_uuid(),
  roblox_username text not null references public.members(roblox_username) on update cascade,
  subject text not null,
  message text not null,
  status text not null default 'Open',
  staff_reply text,
  created_at timestamptz not null default now()
);
create index if not exists tickets_member_idx on public.tickets (lower(roblox_username), created_at desc);

-- The app uses the server-only service role key. Do not expose it in browser code.
alter table public.access_codes enable row level security;
alter table public.members enable row level security;
alter table public.flights enable row level security;
alter table public.tickets enable row level security;
-- No anon policies are intentionally created. Server routes use SUPABASE_SERVICE_ROLE_KEY.
