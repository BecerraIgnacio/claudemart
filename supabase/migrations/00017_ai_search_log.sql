-- AI Search usage tracking for daily rate limiting
create table ai_search_log (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references users(id) on delete cascade not null,
  created_at timestamptz default now()
);

alter table ai_search_log enable row level security;

-- Users can read their own usage
create policy "Users can read own ai search log"
  on ai_search_log for select
  using (auth.uid() = user_id);

-- Only service role (API route) can insert
-- No insert policy for authenticated users

create index idx_ai_search_log_user_date on ai_search_log(user_id, created_at);
