# Plan 04 — Database Schema

## Goal
Create all Supabase SQL migrations for the full data model. Enable RLS on every table (policies added per-feature later). Create indexes for common queries. Seed with sample data.

## Depends On
Plan 00

## Setup
```bash
npm install @supabase/supabase-js
npx supabase init   # if not done
```

## Migrations

### `supabase/migrations/00001_create_users.sql`
```sql
CREATE TABLE users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  github_id BIGINT UNIQUE NOT NULL,
  username TEXT UNIQUE NOT NULL,
  display_name TEXT NOT NULL,
  avatar_url TEXT NOT NULL,
  bio TEXT,
  website_url TEXT,
  github_url TEXT NOT NULL,
  created_at TIMESTAMPTZ DEFAULT now() NOT NULL
);

ALTER TABLE users ENABLE ROW LEVEL SECURITY;

-- Public read access (no auth needed to view profiles)
CREATE POLICY "Users are publicly readable"
  ON users FOR SELECT
  USING (true);
```

### `supabase/migrations/00002_create_items.sql`
```sql
CREATE TABLE items (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  slug TEXT UNIQUE NOT NULL,
  name TEXT NOT NULL,
  type TEXT NOT NULL CHECK (type IN ('agent', 'skill', 'plugin', 'pack')),
  description TEXT NOT NULL,
  short_description TEXT NOT NULL,
  repo_url TEXT NOT NULL,
  icon_url TEXT NOT NULL,
  install_command TEXT NOT NULL,
  author_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  tags TEXT[] NOT NULL DEFAULT '{}',
  created_at TIMESTAMPTZ DEFAULT now() NOT NULL,
  updated_at TIMESTAMPTZ DEFAULT now() NOT NULL,
  vote_count INTEGER DEFAULT 0 NOT NULL,
  install_count INTEGER DEFAULT 0 NOT NULL
);

ALTER TABLE items ENABLE ROW LEVEL SECURITY;

-- Public read access
CREATE POLICY "Items are publicly readable"
  ON items FOR SELECT
  USING (true);
```

### `supabase/migrations/00003_create_votes.sql`
```sql
CREATE TABLE votes (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  item_id UUID NOT NULL REFERENCES items(id) ON DELETE CASCADE,
  value SMALLINT NOT NULL CHECK (value IN (1, -1)),
  created_at TIMESTAMPTZ DEFAULT now() NOT NULL,
  UNIQUE(user_id, item_id)
);

ALTER TABLE votes ENABLE ROW LEVEL SECURITY;
```

### `supabase/migrations/00004_create_comments.sql`
```sql
CREATE TABLE comments (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  item_id UUID NOT NULL REFERENCES items(id) ON DELETE CASCADE,
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  parent_id UUID REFERENCES comments(id) ON DELETE CASCADE,
  body TEXT NOT NULL,
  created_at TIMESTAMPTZ DEFAULT now() NOT NULL,
  updated_at TIMESTAMPTZ DEFAULT now() NOT NULL
);

ALTER TABLE comments ENABLE ROW LEVEL SECURITY;

-- Public read access
CREATE POLICY "Comments are publicly readable"
  ON comments FOR SELECT
  USING (true);
```

### `supabase/migrations/00005_create_bundles.sql`
```sql
CREATE TABLE bundles (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  slug TEXT UNIQUE NOT NULL,
  name TEXT NOT NULL,
  description TEXT NOT NULL,
  author_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  created_at TIMESTAMPTZ DEFAULT now() NOT NULL,
  updated_at TIMESTAMPTZ DEFAULT now() NOT NULL
);

CREATE TABLE bundle_items (
  bundle_id UUID NOT NULL REFERENCES bundles(id) ON DELETE CASCADE,
  item_id UUID NOT NULL REFERENCES items(id) ON DELETE CASCADE,
  added_at TIMESTAMPTZ DEFAULT now() NOT NULL,
  PRIMARY KEY (bundle_id, item_id)
);

ALTER TABLE bundles ENABLE ROW LEVEL SECURITY;
ALTER TABLE bundle_items ENABLE ROW LEVEL SECURITY;

-- Public read access
CREATE POLICY "Bundles are publicly readable"
  ON bundles FOR SELECT USING (true);
CREATE POLICY "Bundle items are publicly readable"
  ON bundle_items FOR SELECT USING (true);
```

### `supabase/migrations/00006_create_installs.sql`
```sql
CREATE TABLE installs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  item_id UUID NOT NULL REFERENCES items(id) ON DELETE CASCADE,
  created_at TIMESTAMPTZ DEFAULT now() NOT NULL
);

ALTER TABLE installs ENABLE ROW LEVEL SECURITY;

-- Anyone can insert (anonymous tracking)
CREATE POLICY "Anyone can record installs"
  ON installs FOR INSERT
  WITH CHECK (true);
```

### `supabase/migrations/00007_create_indexes.sql`
```sql
-- Items: browse queries
CREATE INDEX idx_items_type ON items(type);
CREATE INDEX idx_items_tags ON items USING GIN(tags);
CREATE INDEX idx_items_vote_count ON items(vote_count DESC);
CREATE INDEX idx_items_install_count ON items(install_count DESC);
CREATE INDEX idx_items_created_at ON items(created_at DESC);
CREATE INDEX idx_items_author_id ON items(author_id);
CREATE INDEX idx_items_slug ON items(slug);

-- Full-text search on items
CREATE INDEX idx_items_search ON items USING GIN(
  to_tsvector('english', name || ' ' || short_description || ' ' || description)
);

-- Votes: lookup by user+item
CREATE INDEX idx_votes_user_item ON votes(user_id, item_id);
CREATE INDEX idx_votes_item ON votes(item_id);

-- Comments: by item, threaded
CREATE INDEX idx_comments_item ON comments(item_id, created_at);
CREATE INDEX idx_comments_parent ON comments(parent_id);

-- Bundles
CREATE INDEX idx_bundles_author ON bundles(author_id);
CREATE INDEX idx_bundle_items_bundle ON bundle_items(bundle_id);

-- Installs
CREATE INDEX idx_installs_item ON installs(item_id);
CREATE INDEX idx_installs_created ON installs(created_at DESC);
```

### `supabase/seed.sql`
Insert 3 sample users and ~15 sample items (mix of agents, skills, plugins, packs) with realistic names, descriptions, tags. A few votes to give non-zero vote_counts.

## Files Created
- `supabase/migrations/00001_create_users.sql`
- `supabase/migrations/00002_create_items.sql`
- `supabase/migrations/00003_create_votes.sql`
- `supabase/migrations/00004_create_comments.sql`
- `supabase/migrations/00005_create_bundles.sql`
- `supabase/migrations/00006_create_installs.sql`
- `supabase/migrations/00007_create_indexes.sql`
- `supabase/seed.sql`

## Verification
```bash
npx supabase db push    # Migrations apply without errors
# Check tables in Supabase Studio
# Verify seed data appears
```
