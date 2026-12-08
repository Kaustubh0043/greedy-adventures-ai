-- Account ownership, cancellation requests and demo callback requests.
-- Run after 001_requests.sql in the same Supabase project.

alter table public.booking_requests
  add column if not exists user_id uuid references auth.users (id) on delete set null,
  add column if not exists status text not null default 'requested'
    check (status in ('requested', 'confirmed', 'declined', 'cancelled')),
  add column if not exists cancellation_requested_at timestamptz,
  add column if not exists cancellation_note text;

create index if not exists booking_requests_user_id_idx
  on public.booking_requests (user_id, created_at desc);

-- Authenticated users may read only their own requests. Writes still go
-- through the service-role adapters, which validate ownership and input.
drop policy if exists "owners read own booking requests"
  on public.booking_requests;
create policy "owners read own booking requests"
  on public.booking_requests
  for select
  to authenticated
  using (auth.uid() = user_id);

grant select on public.booking_requests to authenticated;

create table if not exists public.callback_requests (
  id uuid primary key default gen_random_uuid(),
  country text not null,
  dial_code text not null,
  phone text not null,
  interest text not null default 'Not sure yet',
  question text,
  user_agent text,
  delivery_status text not null default 'demo_only'
    check (delivery_status in ('demo_only', 'not_sent')),
  created_at timestamptz not null default now()
);

alter table public.callback_requests enable row level security;
revoke all on public.callback_requests from public, anon, authenticated;
grant insert, select on public.callback_requests to service_role;

comment on table public.callback_requests is
  'Assignment-only callback requests. Never sent to the live Greedy Adventures backend.';
comment on column public.callback_requests.delivery_status is
  'demo_only makes clear that no employee has received the request.';
