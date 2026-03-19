-- Subscriptions table for PRO plan (NOWPayments)
create table subscriptions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references users(id) on delete cascade not null unique,
  np_payment_id text not null,
  np_subscription_id text not null,
  status text not null default 'active',
  current_period_end timestamptz not null,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

alter table subscriptions enable row level security;

-- Users can read their own subscription
create policy "Users can read own subscription"
  on subscriptions for select
  using (auth.uid() = user_id);

-- Only service role (webhook) can insert/update/delete
-- No insert/update/delete policies for authenticated users

create index idx_subscriptions_user_id on subscriptions(user_id);
create index idx_subscriptions_np_subscription_id on subscriptions(np_subscription_id);
