# Plan 10 — Voting Module

## Goal
Implement upvote/downvote on items. API route, optimistic UI, RLS, DB trigger to sync `items.vote_count`.

## Depends On
Plan 07 (item detail page), Plan 09 (auth required)

## Files

### `src/app/api/votes/route.ts`
- **POST** — Cast or change a vote
  - Body: `{ item_id: string, value: 1 | -1 }`
  - Auth required (401 if not logged in)
  - Upserts into votes table (unique on user_id + item_id)
  - Returns updated vote count
- **DELETE** — Remove a vote
  - Body: `{ item_id: string }`
  - Auth required
  - Deletes the vote row
  - Returns updated vote count

### `src/lib/supabase/queries/votes.ts`
- `getUserVote(supabase, userId, itemId)` → `Vote | null`
- `getUserVotesForItems(supabase, userId, itemIds)` → `Map<string, 1 | -1>` (bulk for browse page)
- `castVote(supabase, userId, itemId, value)` → `void`
- `removeVote(supabase, userId, itemId)` → `void`

### `src/components/vote-buttons.tsx` — `"use client"`
- Props: `itemId: string`, `initialCount: number`, `initialUserVote: 1 | -1 | null`
- Up arrow and down arrow buttons with count between them
- **Optimistic updates**: immediately update UI on click, revert on error
- When not logged in: clicking shows a "Sign in to vote" tooltip or redirects to login
- Visual states: neutral (no vote), upvoted (green up arrow), downvoted (red down arrow)

### `supabase/migrations/00009_rls_votes.sql`
```sql
-- Authenticated users can read all votes (needed to show user's own vote)
CREATE POLICY "Votes are readable by authenticated users"
  ON votes FOR SELECT
  TO authenticated
  USING (true);

-- Users can insert their own votes
CREATE POLICY "Users can insert own votes"
  ON votes FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

-- Users can update their own votes
CREATE POLICY "Users can update own votes"
  ON votes FOR UPDATE
  TO authenticated
  USING (auth.uid() = user_id);

-- Users can delete their own votes
CREATE POLICY "Users can delete own votes"
  ON votes FOR DELETE
  TO authenticated
  USING (auth.uid() = user_id);
```

### `supabase/migrations/00010_vote_trigger.sql`
```sql
-- Function to recalculate vote_count on items
CREATE OR REPLACE FUNCTION update_item_vote_count()
RETURNS TRIGGER AS $$
BEGIN
  IF TG_OP = 'DELETE' THEN
    UPDATE items SET vote_count = (
      SELECT COALESCE(SUM(value), 0) FROM votes WHERE item_id = OLD.item_id
    ) WHERE id = OLD.item_id;
    RETURN OLD;
  ELSE
    UPDATE items SET vote_count = (
      SELECT COALESCE(SUM(value), 0) FROM votes WHERE item_id = NEW.item_id
    ) WHERE id = NEW.item_id;
    RETURN NEW;
  END IF;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER trigger_update_vote_count
  AFTER INSERT OR UPDATE OR DELETE ON votes
  FOR EACH ROW EXECUTE FUNCTION update_item_vote_count();
```

## Integration Points
- **Item card** (`src/components/item-card.tsx`): Add `VoteButtons` component (only when user is logged in, otherwise show static count)
- **Item detail page** (`src/app/(main)/item/[slug]/page.tsx`): Add `VoteButtons` to header area
- For browse page: fetch user's votes for all visible items in one query (`getUserVotesForItems`)

## Files Created
- `src/app/api/votes/route.ts`
- `src/components/vote-buttons.tsx`
- `src/lib/supabase/queries/votes.ts`
- `supabase/migrations/00009_rls_votes.sql`
- `supabase/migrations/00010_vote_trigger.sql`

## Files Modified
- `src/components/item-card.tsx` (add vote buttons)
- `src/app/(main)/item/[slug]/page.tsx` (add vote buttons)

## Verification
```bash
npm run type-check
npm run dev
# Sign in → go to item detail → upvote → count increases
# Click again → vote removed → count decreases
# Downvote → count decreases
# Sign out → vote buttons show static count
# Refresh page → vote persists
```
