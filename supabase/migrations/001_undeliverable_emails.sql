-- Addresses that hard bounced or marked your email as spam.
create table public.undeliverable_emails (
  email text primary key,
  reason text not null check (reason in ('bounce', 'complaint')),
  created_at timestamptz not null default now()
);

-- RLS on with no policies: only your server's secret key can read or write.
alter table public.undeliverable_emails enable row level security;
