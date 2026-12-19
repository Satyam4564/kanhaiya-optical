-- Optional Supabase PostgreSQL schema for appointment enquiries
-- Run this in your Supabase SQL Editor if enabling Supabase persistence.

create table if not exists public.appointments (
  id uuid primary key default gen_random_uuid(),
  customer_name text not null,
  phone_number text not null,
  requested_date date not null,
  preferred_time text not null,
  service_type text not null,
  message text,
  status text not null default 'PENDING_CONFIRMATION',
  created_at timestamptz not null default now()
);

alter table public.appointments enable row level security;

-- Prevent public read/update/delete of other customers' submissions
create policy "Deny public read on appointments"
  on public.appointments for select
  using (false);

create policy "Deny public update on appointments"
  on public.appointments for update
  using (false);

create policy "Deny public delete on appointments"
  on public.appointments for delete
  using (false);
