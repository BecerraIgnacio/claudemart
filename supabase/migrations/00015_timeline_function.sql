CREATE OR REPLACE FUNCTION get_items_timeline(
  p_granularity TEXT DEFAULT 'week',
  p_limit INTEGER DEFAULT 12
)
RETURNS TABLE (period TIMESTAMPTZ, item_count BIGINT, cumulative_count BIGINT)
LANGUAGE sql STABLE
AS $$
  WITH periods AS (
    SELECT date_trunc(p_granularity, created_at) AS period,
           COUNT(*) AS item_count
    FROM items
    GROUP BY 1
    ORDER BY 1 DESC
    LIMIT p_limit
  )
  SELECT period,
         item_count,
         SUM(item_count) OVER (ORDER BY period) AS cumulative_count
  FROM periods
  ORDER BY period;
$$;
