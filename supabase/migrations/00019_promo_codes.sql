create table promo_codes (
  id uuid primary key default gen_random_uuid(),
  code text not null unique,
  access_type text not null check (access_type in ('unlimited', 'days')),
  duration_days integer,
  max_redemptions integer not null check (max_redemptions > 0),
  active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  check (
    (access_type = 'unlimited' and duration_days is null) or
    (access_type = 'days' and duration_days is not null and duration_days > 0)
  )
);

create table promo_code_redemptions (
  id uuid primary key default gen_random_uuid(),
  promo_code_id uuid references promo_codes(id) on delete cascade not null,
  user_id uuid references users(id) on delete cascade not null,
  redeemed_code text not null,
  access_type text not null check (access_type in ('unlimited', 'days')),
  current_period_end timestamptz,
  redeemed_at timestamptz not null default now(),
  created_at timestamptz not null default now(),
  unique (promo_code_id, user_id)
);

alter table promo_codes enable row level security;
alter table promo_code_redemptions enable row level security;

create policy "Users can read own promo code redemptions"
  on promo_code_redemptions for select
  using (auth.uid() = user_id);

create index idx_promo_codes_code on promo_codes(code);
create index idx_promo_code_redemptions_user_id on promo_code_redemptions(user_id, redeemed_at desc);
create index idx_promo_code_redemptions_code_id on promo_code_redemptions(promo_code_id);

insert into promo_codes (code, access_type, duration_days, max_redemptions, active)
values
  ('TEQUIEROCLAUDITO', 'unlimited', null, 20, true),
  ('CRECIMIENTO', 'days', 30, 50, true)
on conflict (code) do update
set
  access_type = excluded.access_type,
  duration_days = excluded.duration_days,
  max_redemptions = excluded.max_redemptions,
  active = excluded.active,
  updated_at = now();

create or replace function redeem_promo_code(p_user_id uuid, p_code text)
returns table (
  redemption_id uuid,
  code text,
  access_type text,
  current_period_end timestamptz,
  redeemed_at timestamptz
)
language plpgsql
security definer
set search_path = public
as $$
declare
  normalized_code text := upper(trim(p_code));
  code_row promo_codes%rowtype;
  redemption_count integer;
  existing_redemption promo_code_redemptions%rowtype;
  expiry timestamptz;
begin
  if normalized_code = '' then
    raise exception 'Promo code is required.';
  end if;

  select *
  into code_row
  from promo_codes
  where upper(code) = normalized_code
    and active = true
  for update;

  if not found then
    raise exception 'Invalid promo code.';
  end if;

  select *
  into existing_redemption
  from promo_code_redemptions
  where promo_code_id = code_row.id
    and user_id = p_user_id
  limit 1;

  if found then
    raise exception 'You already redeemed this promo code.';
  end if;

  select count(*)
  into redemption_count
  from promo_code_redemptions
  where promo_code_id = code_row.id;

  if redemption_count >= code_row.max_redemptions then
    raise exception 'This promo code has reached its redemption limit.';
  end if;

  if code_row.access_type = 'days' then
    expiry := now() + make_interval(days => code_row.duration_days);
  else
    expiry := null;
  end if;

  return query
  insert into promo_code_redemptions (
    promo_code_id,
    user_id,
    redeemed_code,
    access_type,
    current_period_end
  )
  values (
    code_row.id,
    p_user_id,
    code_row.code,
    code_row.access_type,
    expiry
  )
  returning
    promo_code_redemptions.id,
    promo_code_redemptions.redeemed_code,
    promo_code_redemptions.access_type,
    promo_code_redemptions.current_period_end,
    promo_code_redemptions.redeemed_at;
end;
$$;
