# Plan 11 — Comments Module

## Goal
Threaded comments on items (one level of nesting). CRUD API. Displayed on item detail page below description.

## Depends On
Plan 07 (item detail page), Plan 09 (auth)

## Files

### `src/app/api/comments/route.ts`
- **GET** `?item_id=...` — Fetch all comments for an item, with author info, ordered by created_at
- **POST** — Create a comment
  - Body: `{ item_id, body, parent_id? }`
  - Auth required
  - Validates with `createCommentSchema`
  - Returns created comment with author

### `src/app/api/comments/[id]/route.ts`
- **PATCH** — Edit comment body
  - Auth required, must be comment author
  - Validates with `updateCommentSchema`
- **DELETE** — Delete comment
  - Auth required, must be comment author
  - Cascades to child comments (via FK)

### `src/lib/supabase/queries/comments.ts`
- `getCommentsByItem(supabase, itemId)` → `CommentWithAuthor[]`
  - Joins with users table for author info
  - Ordered by created_at ASC
  - Returns flat list (client groups by parent_id for threading)
- `createComment(supabase, data)` → `CommentWithAuthor`
- `updateComment(supabase, commentId, body)` → `CommentWithAuthor`
- `deleteComment(supabase, commentId)` → `void`

### `src/components/comment-list.tsx` — Server component
- Props: `itemId: string`
- Fetches comments via `getCommentsByItem`
- Groups by `parent_id` to create thread structure
- Renders top-level comments, each with their replies nested below
- Shows `EmptyState` if no comments
- Includes `CommentForm` at the bottom (for new top-level comment)

### `src/components/comment-item.tsx` — `"use client"`
- Props: `comment: CommentWithAuthor`, `replies: CommentWithAuthor[]`, `currentUserId?: string`
- Shows: avatar, username, relative timestamp ("2 hours ago"), body text
- Actions (if current user is author): Edit, Delete
- Reply button: toggles inline `CommentForm` with `parent_id` set
- Edit mode: replaces body with textarea + save/cancel

### `src/components/comment-form.tsx` — `"use client"`
- Props: `itemId: string`, `parentId?: string`, `onSubmit?: () => void`
- Textarea + Submit button
- If not logged in: show "Sign in to comment" message
- On submit: POST to `/api/comments`, reset form, trigger refresh
- Loading state on submit button

### `supabase/migrations/00011_rls_comments.sql`
```sql
-- Users can insert their own comments
CREATE POLICY "Users can insert own comments"
  ON comments FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

-- Users can update their own comments
CREATE POLICY "Users can update own comments"
  ON comments FOR UPDATE
  TO authenticated
  USING (auth.uid() = user_id);

-- Users can delete their own comments
CREATE POLICY "Users can delete own comments"
  ON comments FOR DELETE
  TO authenticated
  USING (auth.uid() = user_id);
```

## Integration
- Add `CommentList` to item detail page (`src/app/(main)/item/[slug]/page.tsx`) below the description section

## Threading Model
- One level of nesting only: comments can have `parent_id` pointing to a top-level comment
- If someone replies to a reply, the `parent_id` points to the original top-level comment (flattened)
- Display order: top-level by created_at ASC, replies under each parent by created_at ASC

## Files Created
- `src/app/api/comments/route.ts`
- `src/app/api/comments/[id]/route.ts`
- `src/components/comment-list.tsx`
- `src/components/comment-item.tsx`
- `src/components/comment-form.tsx`
- `src/lib/supabase/queries/comments.ts`
- `supabase/migrations/00011_rls_comments.sql`

## Files Modified
- `src/app/(main)/item/[slug]/page.tsx` (add CommentList)

## Verification
```bash
npm run type-check
npm run dev
# Visit item detail → comment section visible (empty or with seed data)
# Sign in → add a comment → appears immediately
# Reply to a comment → nested reply appears
# Edit own comment → text updates
# Delete own comment → removed (with replies)
# Sign out → form shows "Sign in to comment"
```
