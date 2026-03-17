# Plan 15 — Install Tracking

## Goal
Anonymous install counter. Records an install when user copies the install command. DB trigger syncs `items.install_count`. Basic IP rate limiting.

## Depends On
Plan 04 (installs table), Plan 07 (install command component)

## Files

### `src/app/api/installs/route.ts`
- **POST** `{ item_id: string }`
- No auth required (anonymous tracking)
- Rate limiting: max 1 install per item per IP per hour
  - Use request IP from headers (`x-forwarded-for` or `x-real-ip`)
  - Store in a simple in-memory map or check recent installs in DB
- Inserts row into `installs` table
- Returns `{ success: true }`

### `src/lib/supabase/queries/installs.ts`
- `recordInstall(supabase, itemId)` → `void`
- `getInstallCountByItem(supabase, itemId)` → `number` (for dashboard)
- `getRecentInstallsByItem(supabase, itemId, days)` → `number` (for dashboard trends)

### `supabase/migrations/00014_install_trigger.sql`
```sql
CREATE OR REPLACE FUNCTION update_item_install_count()
RETURNS TRIGGER AS $$
BEGIN
  UPDATE items SET install_count = (
    SELECT COUNT(*) FROM installs WHERE item_id = NEW.item_id
  ) WHERE id = NEW.item_id;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER trigger_update_install_count
  AFTER INSERT ON installs
  FOR EACH ROW EXECUTE FUNCTION update_item_install_count();
```

### Modify `src/components/install-command.tsx`
- After successful clipboard copy, fire a POST to `/api/installs` with the item_id
- Fire-and-forget (don't block UI on the response)
- Only fire once per component mount (prevent double-counting on re-clicks)

## Rate Limiting Strategy
Simple approach: before inserting, check if there's already an install from the same IP for the same item in the last hour:
```sql
SELECT EXISTS(
  SELECT 1 FROM installs
  WHERE item_id = $1
  AND created_at > now() - interval '1 hour'
  -- IP check via a column or separate rate limit mechanism
)
```

Alternative: add an `ip_hash` column to installs table (hash the IP, don't store raw):
```sql
ALTER TABLE installs ADD COLUMN ip_hash TEXT;
```

## Files Created
- `src/app/api/installs/route.ts`
- `src/lib/supabase/queries/installs.ts`
- `supabase/migrations/00014_install_trigger.sql`

## Files Modified
- `src/components/install-command.tsx` (add POST on copy)

## Verification
```bash
npm run type-check
npm run dev
# Visit item detail → copy install command → check installs table has new row
# Refresh page → install_count incremented on item
# Copy again within 1 hour → should be rate-limited (no new row)
```
