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
