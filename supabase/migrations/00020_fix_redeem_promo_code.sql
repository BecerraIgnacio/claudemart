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
  where upper(promo_codes.code) = normalized_code
    and promo_codes.active = true
  for update;

  if not found then
    raise exception 'Invalid promo code.';
  end if;

  select *
  into existing_redemption
  from promo_code_redemptions
  where promo_code_redemptions.promo_code_id = code_row.id
    and promo_code_redemptions.user_id = p_user_id
  limit 1;

  if found then
    raise exception 'You already redeemed this promo code.';
  end if;

  select count(*)
  into redemption_count
  from promo_code_redemptions
  where promo_code_redemptions.promo_code_id = code_row.id;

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
