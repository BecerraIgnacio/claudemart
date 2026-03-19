create table usage_events (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references users(id) on delete cascade not null,
  action text not null check (action in ('compare', 'publish_analyze')),
  metadata jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);

alter table usage_events enable row level security;

create policy "Users can read own usage events"
  on usage_events for select
  using (auth.uid() = user_id);

create index idx_usage_events_user_action_created_at
  on usage_events(user_id, action, created_at desc);

create index idx_usage_events_metadata
  on usage_events using gin(metadata);
