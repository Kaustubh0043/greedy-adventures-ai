create table public.booking_requests (
 id uuid primary key default gen_random_uuid(),
 idempotency_key uuid not null unique,
 package_id text not null,
 requested_date date not null,
 contact_name text not null,
 contact_email text not null,
 price integer not null,
 currency text not null,
 confirmed boolean not null check (confirmed),
 created_at timestamptz not null default now()
);
alter table public.booking_requests enable row level security;
revoke all on public.booking_requests from public, anon, authenticated;
grant insert,select on public.booking_requests to service_role;
