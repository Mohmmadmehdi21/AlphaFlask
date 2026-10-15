create table if not exists public.alphaflask_contact_rate_limits (
  client_key text not null,
  window_start timestamptz not null,
  request_count integer not null check (request_count > 0),
  expires_at timestamptz not null,
  primary key (client_key, window_start)
);

create index if not exists alphaflask_contact_rate_limits_expires_at_idx
  on public.alphaflask_contact_rate_limits (expires_at);
